import { geolocation, next } from '@vercel/functions';

/**
 * Vercel Edge Routing Middleware
 * 1. 静默拦截中国大陆（CN）IP 与中文搜索引擎爬虫，返回纯空白 404 Not Found（零品牌信息泄露）
 * 2. 100% 放行 HK / MO / TW / SG / US / EU / BR 等全部境外及海外地区、Google/Bing/AI 爬虫与支付审核节点
 * 3. 支持通过 Vercel 环境变量 GEO_BYPASS_TOKEN 为站长提供免梯子私有通行证，以及 GEO_BLOCK_CN=false 紧急开关
 */

const BLOCKED_COUNTRY_CODES = new Set(['CN']);

const CN_SEARCH_BOT_RE =
  /Baiduspider|Sogou|360Spider|HaoSouSpider|Bytespider|YisouSpider|PetalBot|ToutiaoSpider|Shenma|Qihoo/i;

const BYPASS_COOKIE_NAME = '__sd_access';
const BYPASS_QUERY_PARAM = '_preview_key';
const BYPASS_HEADER_NAME = 'x-sd-bypass';

const BLANK_404_HTML =
  '<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>404 Not Found</title></head><body></body></html>';

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || !a || !b) return false;
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function getCookieValue(cookieHeader, name) {
  if (!cookieHeader) return '';
  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return '';
}

function blank404Response(isApiRoute) {
  return new Response(isApiRoute ? '' : BLANK_404_HTML, {
    status: 404,
    headers: {
      'Content-Type': isApiRoute ? 'text/plain; charset=utf-8' : 'text/html; charset=utf-8',
      'Cache-Control': 'private, no-store, no-cache, must-revalidate',
      Vary: 'x-vercel-ip-country, cookie, user-agent',
      'X-Robots-Tag': 'noindex, nofollow, noarchive',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}

export default function middleware(request) {
  // 允许通过环境变量 GEO_BLOCK_CN=false 随时一键热关闭
  if (process.env.GEO_BLOCK_CN === 'false') {
    return next();
  }

  const url = new URL(request.url);
  const isApiRoute = url.pathname.startsWith('/api/');
  const ua = request.headers.get('user-agent') || '';
  const bypassToken = (process.env.GEO_BYPASS_TOKEN || '').trim();

  // 1. 站长私有通行钥匙（?_preview_key=<GEO_BYPASS_TOKEN> 自动种下 30 天 HttpOnly Cookie 并清除地址栏参数）
  if (bypassToken) {
    const queryKey = url.searchParams.get(BYPASS_QUERY_PARAM);
    if (queryKey === 'logout') {
      url.searchParams.delete(BYPASS_QUERY_PARAM);
      return new Response(null, {
        status: 302,
        headers: {
          Location: url.toString(),
          'Set-Cookie': `${BYPASS_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`,
          'Cache-Control': 'private, no-store',
        },
      });
    }
    if (queryKey && timingSafeEqual(queryKey, bypassToken)) {
      url.searchParams.delete(BYPASS_QUERY_PARAM);
      return new Response(null, {
        status: 302,
        headers: {
          Location: url.toString(),
          'Set-Cookie': `${BYPASS_COOKIE_NAME}=${encodeURIComponent(
            bypassToken
          )}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000`,
          'Cache-Control': 'private, no-store',
        },
      });
    }

    const headerKey = request.headers.get(BYPASS_HEADER_NAME) || '';
    const cookieKey = getCookieValue(request.headers.get('cookie') || '', BYPASS_COOKIE_NAME);
    if (
      timingSafeEqual(headerKey, bypassToken) ||
      timingSafeEqual(cookieKey, bypassToken)
    ) {
      return next();
    }
  }

  // 2. 拦截中文搜索引擎爬虫（防止百度/360/搜狗/字节收录并向国内厂商曝光页面）
  if (CN_SEARCH_BOT_RE.test(ua)) {
    return blank404Response(isApiRoute);
  }

  // 3. 默认放行所有国家/地区的真实访客与支付审核节点（含 CN/HK/SG/US/EU），避免 MoR 审核员命中 404；
  // 仅当显式设置 Vercel 环境变量 GEO_BLOCK_CN=true 时启用中国大陆 IP 静默屏蔽
  if (process.env.GEO_BLOCK_CN === 'true') {
    const geo = geolocation(request);
    const country = String(
      geo?.country || request.headers.get('x-vercel-ip-country') || ''
    )
      .trim()
      .toUpperCase();

    if (BLOCKED_COUNTRY_CODES.has(country)) {
      return blank404Response(isApiRoute);
    }
  }

  return next();
}

export const config = {
  // 拦截全站页面、静态数据与 API（包含首页、/suppliers/*、/labs/*、/recalls/*、/tools/*、/api/*、/sitemap.xml）
  matcher: ['/(.*)'],
};
