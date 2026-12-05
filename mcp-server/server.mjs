#!/usr/bin/env node
/**
 * SinoDossier MCP Server (JSON-RPC 2.0 over stdio)
 * 零外部依赖，直接加载 1,787 家跨国官方监管实体索引（US openFDA / EU EUDAMED / BR ANVISA & ANATEL），
 * 可供 Claude Desktop / Cursor / Apify Actor / Glama / Smithery / x402 支付网关直接调用。
 */

import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const INDEX_PATH = path.resolve(__dirname, '../src/data/cert-registry-index.json');
const SITE_URL = 'https://www.sinodossier.com';

const INDEX_DATA = JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8'));
const RECORDS = INDEX_DATA.records || [];

const USCC_CHARSET = '0123456789ABCDEFGHJKLMNPQRTUWXY';
const USCC_WEIGHTS = [1, 3, 9, 27, 19, 26, 16, 17, 20, 29, 25, 13, 8, 24, 10, 30, 28];

const PROVINCE_MAP = {
  '11': 'Beijing',
  '12': 'Tianjin',
  '31': 'Shanghai',
  '32': 'Jiangsu',
  '33': 'Zhejiang',
  '35': 'Fujian',
  '37': 'Shandong',
  '42': 'Hubei',
  '44': 'Guangdong',
};

const RED_FLAG_WEIGHTS = {
  entity_mismatch: 30,
  decorative_fda_ce: 28,
  no_cnas_qr: 25,
  old_or_edited_pdf: 22,
  hk_shell_mismatch: 24,
  no_eu_rp_or_us_party: 18,
  unverified_transshipment: 26,
};

function decodeUscc(raw) {
  const cleaned = String(raw || '').replace(/[^0-9A-Za-z]/g, '').toUpperCase();
  if (cleaned.length !== 18) {
    return { valid: false, uscc: cleaned, error: 'USCC must be exactly 18 alphanumeric characters.' };
  }
  if (![...cleaned].every((ch) => USCC_CHARSET.includes(ch))) {
    return { valid: false, uscc: cleaned, error: 'Contains invalid GB 32100-2015 characters.' };
  }
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    sum += USCC_CHARSET.indexOf(cleaned[i]) * USCC_WEIGHTS[i];
  }
  const rem = 31 - (sum % 31);
  const expected = USCC_CHARSET[rem === 31 ? 0 : rem];
  const checksumValid = cleaned[17] === expected;
  const prefix = cleaned.slice(0, 2);
  let entityType = 'Other Registered Entity';
  let exportRisk = 'medium';
  if (prefix === '91') {
    entityType = 'Incorporated Enterprise (Co., Ltd. / LLC)';
    exportRisk = 'normal';
  } else if (prefix === '92') {
    entityType = 'Sole Proprietorship (个体工商户 — High Caution for $10k+ OEM Export)';
    exportRisk = 'high';
  }
  return {
    valid: checksumValid,
    uscc: cleaned,
    expected_check_digit: expected,
    entity_type: entityType,
    export_risk: exportRisk,
    province: PROVINCE_MAP[cleaned.slice(2, 4)] || `Region ${cleaned.slice(2, 4)}`,
    next_step: `${SITE_URL}/supplier-verification?plan=pilot-single&supplier=${encodeURIComponent(cleaned)}`,
  };
}

function lookupRegistry(query, limit = 8) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) {
    return {
      total_entities_indexed: INDEX_DATA.total_entities,
      total_registrations_indexed: INDEX_DATA.total_registrations,
      matches: [],
    };
  }
  const compactQ = q.replace(/[\s-]+/g, '');
  const exact = [];
  const partial = [];
  for (const r of RECORDS) {
    const idHit = (r.b || []).some(
      (b) => b[2].toLowerCase() === q || b[2].toLowerCase().replace(/[\s-]+/g, '') === compactQ || b[2].toLowerCase().includes(q)
    );
    if (idHit) {
      exact.push(r);
      continue;
    }
    const textHit =
      r.n.toLowerCase().includes(q) ||
      (r.c || '').toLowerCase().includes(q) ||
      (r.p || '').toLowerCase().includes(q);
    if (textHit) partial.push(r);
  }
  const sliced = [...exact, ...partial].slice(0, Math.min(20, Math.max(1, Number(limit) || 8)));
  return {
    query,
    total_entities_indexed: INDEX_DATA.total_entities,
    total_registrations_indexed: INDEX_DATA.total_registrations,
    matched_count: sliced.length,
    matches: sliced.map((r) => ({
      name: r.n,
      city: r.c || null,
      province: r.p || null,
      markets: r.m,
      vertical: r.v,
      name_pattern: r.pt,
      registrations: (r.b || []).map((b) => ({
        region: b[0],
        body: b[1],
        reg_id: b[2],
        status: b[3],
        role: b[4],
      })),
      public_profile_url: r.s ? `${SITE_URL}/suppliers/${r.s}` : null,
      order_cert_audit_url: `${SITE_URL}/supplier-verification?plan=cert-audit&supplier=${encodeURIComponent(r.n)}`,
    })),
    human_audit_fallback:
      sliced.length === 0
        ? `No US FDA / EU EUDAMED / BR ANVISA/ANATEL public filing matched. Domestic CNAS/SAMR verification required: ${SITE_URL}/supplier-verification?plan=cert-audit&supplier=${encodeURIComponent(query)}`
        : undefined,
  };
}

function screenCertRisk(standard = 'CE', redFlags = []) {
  const flags = Array.isArray(redFlags) ? redFlags : [];
  let score = 0;
  const recognized = [];
  for (const f of flags) {
    if (RED_FLAG_WEIGHTS[f]) {
      score += RED_FLAG_WEIGHTS[f];
      recognized.push(f);
    }
  }
  score = Math.min(100, score);
  const level = score >= 50 ? 'CRITICAL' : score >= 22 ? 'ELEVATED' : 'LOW';
  const recommendedService =
    score >= 50
      ? {
          plan: 'pilot-single',
          price_usd: 299,
          turnaround: '48-72h',
          name: 'Full Factory Penetration + PI + Certificate Dossier',
          url: `${SITE_URL}/supplier-verification?plan=pilot-single`,
        }
      : {
          plan: 'cert-audit',
          price_usd: 99,
          turnaround: '24h',
          name: 'Certificate Authenticity & CNAS Lab Scope Audit',
          url: `${SITE_URL}/supplier-verification?plan=cert-audit`,
        };
  return {
    standard,
    risk_score: score,
    risk_level: level,
    matched_red_flags: recognized,
    recommended_service: recommendedService,
    free_web_tool: `${SITE_URL}/tools/cert-check`,
  };
}

const TOOLS = [
  {
    name: 'lookup_china_exporter_registry',
    description:
      'Search 4,685+ Chinese exporters and 8,623+ official US openFDA (Reg + 510(k) K-numbers), EU EUDAMED, Brazil ANVISA & ANATEL registrations by company name, city, or certificate/registration ID.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Chinese supplier English name, city, FDA 510(k) K-number, FDA registration #, or EUDAMED SRN (e.g. K263868, 3006787036, CN-MF-000022768, Mindray)',
        },
        limit: {
          type: 'number',
          description: 'Maximum results to return (1-20, default 8)',
        },
      },
      required: ['query'],
    },
  },
  {
    name: 'decode_china_uscc',
    description:
      'Validate and decode an 18-digit Chinese Unified Social Credit Code (GB 32100-2015 checksum) to distinguish incorporated factories (91...) from sole proprietorships (92...).',
    inputSchema: {
      type: 'object',
      properties: {
        uscc: {
          type: 'string',
          description: '18-character Chinese Unified Social Credit Code',
        },
      },
      required: ['uscc'],
    },
  },
  {
    name: 'screen_china_certificate_risk',
    description:
      'Score Amazon FBA delisting & customs detention risk for a Chinese CE, FDA, FCC, UL/ETL, RoHS, UN38.3, or EU GPSR certificate based on observed red flags.',
    inputSchema: {
      type: 'object',
      properties: {
        standard: {
          type: 'string',
          enum: ['CE', 'FDA', 'FCC', 'UL_ETL', 'ROHS_REACH', 'UN38_3', 'EU_GPSR'],
        },
        red_flags: {
          type: 'array',
          items: {
            type: 'string',
            enum: Object.keys(RED_FLAG_WEIGHTS),
          },
        },
      },
      required: ['standard'],
    },
  },
];

function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function handleRequest(req) {
  const { id, method, params } = req || {};
  if (method === 'initialize') {
    return send({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: {
          name: 'sinodossier-mcp',
          version: '1.0.0',
        },
      },
    });
  }
  if (method === 'notifications/initialized') {
    return;
  }
  if (method === 'tools/list') {
    return send({
      jsonrpc: '2.0',
      id,
      result: { tools: TOOLS },
    });
  }
  if (method === 'tools/call') {
    const name = params?.name;
    const args = params?.arguments || {};
    let payload;
    if (name === 'lookup_china_exporter_registry') {
      payload = lookupRegistry(args.query, args.limit);
    } else if (name === 'decode_china_uscc') {
      payload = decodeUscc(args.uscc);
    } else if (name === 'screen_china_certificate_risk') {
      payload = screenCertRisk(args.standard, args.red_flags);
    } else {
      return send({
        jsonrpc: '2.0',
        id,
        error: { code: -32601, message: `Unknown tool: ${name}` },
      });
    }
    return send({
      jsonrpc: '2.0',
      id,
      result: {
        content: [{ type: 'text', text: JSON.stringify(payload, null, 2) }],
      },
    });
  }
  if (id !== undefined) {
    send({
      jsonrpc: '2.0',
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleRequest(JSON.parse(trimmed));
  } catch (err) {
    send({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32700, message: `Parse error: ${err.message}` },
    });
  }
});
