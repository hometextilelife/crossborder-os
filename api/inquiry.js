import crypto from 'node:crypto';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 16 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateLimiterStore = new Map();

function getClientIp(req) {
  // 优先信任 Vercel 边缘节点注入的不可伪造真实客户端 IP，防止攻击者伪造 X-Forwarded-For 首位绕过限流
  const vercelIp = req.headers['x-vercel-forwarded-for'];
  if (typeof vercelIp === 'string' && vercelIp.trim()) {
    return vercelIp.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim();
  }
  const xff = req.headers['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    const parts = xff.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  // 防内存无限增长：定期清理过期条目
  if (rateLimiterStore.size > 2000) {
    for (const [k, v] of rateLimiterStore.entries()) {
      if (v.resetAt <= now) rateLimiterStore.delete(k);
    }
  }
  let entry = rateLimiterStore.get(ip);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + RATE_WINDOW_MS };
    rateLimiterStore.set(ip, entry);
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function isOriginAllowed(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    const parsedOrigin = new URL(origin);
    const reqHost = String(req.headers.host || '').split(':')[0].toLowerCase();
    const originHost = parsedOrigin.hostname.toLowerCase();
    return (
      originHost === reqHost ||
      originHost === 'sinodossier.com' ||
      originHost.endsWith('.sinodossier.com') ||
      originHost === 'crossborder-os.vercel.app' ||
      originHost === 'localhost' ||
      originHost === '127.0.0.1'
    );
  } catch {
    return false;
  }
}

function sanitize(value, maxLen = 1200, allowNewlines = false) {
  if (typeof value !== 'string') return '';
  let cleaned = value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  if (!allowNewlines) {
    cleaned = cleaned.replace(/[\r\n]+/g, ' ');
  }
  return cleaned.trim().slice(0, maxLen);
}

function sanitizeSafeUrl(value, maxLen = 500) {
  const raw = sanitize(value, maxLen, false);
  if (!raw) return '';
  try {
    const parsed = new URL(raw.startsWith('http://') || raw.startsWith('https://') ? raw : `https://${raw}`);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
    return parsed.href.slice(0, maxLen);
  } catch {
    return '';
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function makeReferenceId() {
  const now = new Date();
  const ymd = now.toISOString().slice(0, 10).replaceAll('-', '');
  const rand = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `SD-${ymd}-${rand}`;
}

function getConfiguredChannels() {
  const channels = ['vercel_logs'];
  if (process.env.RESEND_API_KEY) channels.push('resend_email');
  if (process.env.FEISHU_WEBHOOK_URL) channels.push('feishu');
  if (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) channels.push('telegram');
  if (process.env.INQUIRY_WEBHOOK_URL) channels.push('webhook');
  return channels;
}

async function parseJsonBody(req) {
  const contentLength = Number(req.headers['content-length'] || 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    const err = new Error('PAYLOAD_TOO_LARGE');
    err.statusCode = 413;
    throw err;
  }
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.trim()) {
    if (Buffer.byteLength(req.body, 'utf8') > MAX_BODY_BYTES) {
      const err = new Error('PAYLOAD_TOO_LARGE');
      err.statusCode = 413;
      throw err;
    }
    return JSON.parse(req.body);
  }
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = typeof chunk === 'string' ? Buffer.from(chunk) : chunk;
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) {
      const err = new Error('PAYLOAD_TOO_LARGE');
      err.statusCode = 413;
      throw err;
    }
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString('utf8').trim();
  return raw ? JSON.parse(raw) : {};
}

async function notifyResend(record) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;

  const isCorrection = record.type === 'correction';
  const defaultNotifyTo =
    process.env.NOTIFY_TO_EMAIL || process.env.INQUIRY_TO_EMAIL || 'support@sinodossier.com';
  const toEmail =
    (isCorrection ? process.env.CORRECTION_TO_EMAIL : defaultNotifyTo) || defaultNotifyTo;
  const fromEmail =
    process.env.RESEND_FROM_EMAIL ||
    process.env.INQUIRY_FROM_EMAIL ||
    'SinoDossier Desk <onboarding@resend.dev>';

  const rows = [
    ['Reference ID', record.referenceId],
    ['Waffo Order ID', record.creemOrderId],
    ['Inquiry Type', record.type],
    ['Plan / Scope', record.plan],
    ['Buyer Email', record.email],
    ['Supplier / Entity', record.supplierName || record.entityName],
    ['URL / Link', record.supplierUrl || record.referenceUrl],
    ['Order Exposure', record.orderRange],
    ['Primary Concern', record.primaryConcern],
    ['Certificate / Lab Reference', record.certReference],
    ['Source', record.source],
    ['Notes', record.notes],
    ['Timestamp (UTC)', record.receivedAt],
  ].filter(([, v]) => Boolean(v));

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111; max-width: 640px;">
      <h2 style="margin: 0 0 12px;">New SinoDossier Inquiry (${escapeHtml(record.referenceId)})</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        ${rows
          .map(
            ([k, v]) => `
          <tr>
            <td style="padding: 8px 10px; border: 1px solid #e5e7eb; background: #f9fafb; font-weight: 600; width: 170px;">${escapeHtml(k)}</td>
            <td style="padding: 8px 10px; border: 1px solid #e5e7eb; white-space: pre-wrap;">${escapeHtml(v)}</td>
          </tr>`
          )
          .join('')}
      </table>
    </div>
  `;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: record.email,
      subject: `[SinoDossier ${record.referenceId}] ${record.supplierName || record.entityName || record.type}`,
      html,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Resend HTTP ${res.status}: ${errText.slice(0, 200)}`);
  }
  return 'resend_email';
}

async function notifyFeishu(record) {
  const url = process.env.FEISHU_WEBHOOK_URL;
  if (!url) return null;

  const lines = [
    `📌 新询盘单号：${record.referenceId}`,
    record.creemOrderId ? `🧾 Waffo 订单号：${record.creemOrderId}` : '',
    `📋 类型：${record.type}${record.plan ? ` (${record.plan})` : ''}`,
    `📧 客户邮箱：${record.email}`,
    record.supplierName || record.entityName
      ? `🏭 目标企业：${record.supplierName || record.entityName}`
      : '',
    record.supplierUrl || record.referenceUrl
      ? `🔗 链接：${record.supplierUrl || record.referenceUrl}`
      : '',
    record.orderRange ? `💰 订单金额：${record.orderRange}` : '',
    record.primaryConcern ? `⚠️ 核心关切：${record.primaryConcern}` : '',
    record.certReference ? `📜 证书/实验室编号：${record.certReference}` : '',
    record.notes ? `📝 备注：${record.notes}` : '',
  ].filter(Boolean);

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      msg_type: 'text',
      content: { text: `【SinoDossier 官网新询盘】\n${lines.join('\n')}` },
    }),
  });

  if (!res.ok) throw new Error(`Feishu HTTP ${res.status}`);
  return 'feishu';
}

async function notifyTelegram(record) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return null;

  const text = [
    `🔔 *SinoDossier Inquiry* \`${record.referenceId}\``,
    record.creemOrderId ? `• Waffo Order ID: ${record.creemOrderId}` : '',
    `• Type: ${record.type}${record.plan ? ` (${record.plan})` : ''}`,
    `• Email: ${record.email}`,
    record.supplierName || record.entityName
      ? `• Supplier/Entity: ${record.supplierName || record.entityName}`
      : '',
    record.orderRange ? `• Order Exposure: ${record.orderRange}` : '',
    record.primaryConcern ? `• Concern: ${record.primaryConcern}` : '',
    record.certReference ? `• Cert/Lab Ref: ${record.certReference}` : '',
    record.supplierUrl || record.referenceUrl
      ? `• URL: ${record.supplierUrl || record.referenceUrl}`
      : '',
    record.notes ? `• Notes: ${record.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      disable_web_page_preview: true,
    }),
  });

  if (!res.ok) throw new Error(`Telegram HTTP ${res.status}`);
  return 'telegram';
}

async function notifyGenericWebhook(record) {
  const url = process.env.INQUIRY_WEBHOOK_URL;
  if (!url) return null;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(record),
  });

  if (!res.ok) throw new Error(`Webhook HTTP ${res.status}`);
  return 'webhook';
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      service: 'sinodossier-inquiry-api',
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  const contentType = String(req.headers['content-type'] || '').toLowerCase();
  if (contentType && !contentType.includes('application/json')) {
    return res.status(415).json({ ok: false, error: 'Unsupported Media Type. Use application/json.' });
  }

  if (!isOriginAllowed(req)) {
    return res.status(403).json({ ok: false, error: 'Forbidden origin.' });
  }

  if (!checkRateLimit(getClientIp(req))) {
    return res.status(429).json({ ok: false, error: 'Too many inquiries. Please wait a few minutes.' });
  }

  try {
    const body = await parseJsonBody(req);

    // 蜜罐防机器人：如果隐藏字段有值则静默返回成功但不落库不推送
    if (body && typeof body._hp === 'string' && body._hp.trim().length > 0) {
      return res.status(200).json({
        ok: true,
        referenceId: makeReferenceId(),
        deliveredChannels: [],
      });
    }

    const email = sanitize(body.email, 200).toLowerCase();
    if (!email || !EMAIL_RE.test(email)) {
      return res.status(400).json({ ok: false, error: 'A valid work email is required.' });
    }

    const record = {
      referenceId: makeReferenceId(),
      receivedAt: new Date().toISOString(),
      type: sanitize(body.type || 'general_inquiry', 64),
      plan: sanitize(body.plan, 64),
      creemOrderId: sanitize(body.creemOrderId, 120),
      email,
      supplierName: sanitize(body.supplierName, 240),
      entityName: sanitize(body.entityName, 240),
      supplierUrl: sanitizeSafeUrl(body.supplierUrl, 500),
      referenceUrl: sanitizeSafeUrl(body.referenceUrl, 500),
      orderRange: sanitize(body.orderRange, 80),
      primaryConcern: sanitize(body.primaryConcern, 160),
      certReference: sanitize(body.certReference, 200),
      source: sanitize(body.source, 120),
      notes: sanitize(body.notes, 2000, true),
      userAgent: sanitize(req.headers['user-agent'] || '', 240),
    };

    // 持久化输出到 Vercel Runtime Logs，确保即便未配置外部通知通道也不会丢单
    console.info('[SINODOSSIER_INQUIRY]', JSON.stringify(record));

    const results = await Promise.allSettled([
      notifyResend(record),
      notifyFeishu(record),
      notifyTelegram(record),
      notifyGenericWebhook(record),
    ]);

    const deliveredChannels = ['vercel_logs'];
    for (const r of results) {
      if (r.status === 'fulfilled' && r.value) {
        deliveredChannels.push(r.value);
      } else if (r.status === 'rejected') {
        console.error('[SINODOSSIER_NOTIFY_ERROR]', r.reason?.message || r.reason);
      }
    }

    return res.status(200).json({
      ok: true,
      referenceId: record.referenceId,
      receivedAt: record.receivedAt,
      deliveredChannels,
    });
  } catch (err) {
    if (err && err.statusCode === 413) {
      return res.status(413).json({ ok: false, error: 'Payload too large.' });
    }
    console.error('[SINODOSSIER_INQUIRY_ERROR]', err);
    return res.status(400).json({ ok: false, error: 'Invalid request payload.' });
  }
}
