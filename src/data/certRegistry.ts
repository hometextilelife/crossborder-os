import rawIndex from './cert-registry-index.json';
import rawCpscRecalls from './cpsc-recalls-cn.json';
import rawEuSafetyGate from './eu-safety-gate-cn.json';

export interface EuSafetyGateRecord {
  /** Official EU Safety Gate Alert Number (e.g. SR/03549/26) */
  id: string;
  /** Publication Date YYYY-MM-DD */
  d: string;
  /** Notifying EU Member State */
  c: string;
  /** Product Category */
  cat: string;
  /** Product Name / Type */
  p: string;
  /** Brand */
  b: string;
  /** Risk Type (e.g. Electric shock, Chemical, Fire, Choking) */
  r: string;
  /** Violated EU Directive / Standard / Technical Defect */
  law: string;
  /** Official ec.europa.eu Safety Gate URL */
  u: string;
}

export const EU_SAFETY_GATE_META = {
  source: rawEuSafetyGate.source,
  generatedAt: rawEuSafetyGate.generated_at,
  totalChinaAlertsAvailable: rawEuSafetyGate.total_china_alerts_available,
  indexedCount: rawEuSafetyGate.indexed_count,
};

export const EU_SAFETY_GATE_RECORDS: EuSafetyGateRecord[] =
  rawEuSafetyGate.records as EuSafetyGateRecord[];

export function searchEuSafetyGate(query: string, limit = 50): EuSafetyGateRecord[] {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return EU_SAFETY_GATE_RECORDS.slice(0, limit);
  const tokens = q.split(/\s+/).filter((tok) => tok.length >= 2);
  if (!tokens.length) return EU_SAFETY_GATE_RECORDS.slice(0, limit);

  const scored: Array<{ score: number; rec: EuSafetyGateRecord }> = [];
  for (const rec of EU_SAFETY_GATE_RECORDS) {
    if (rec.id.toLowerCase() === q) {
      scored.push({ score: 100, rec });
      continue;
    }
    const hay = `${rec.id} ${rec.c} ${rec.cat} ${rec.p} ${rec.b} ${rec.r} ${rec.law}`.toLowerCase();
    let matched = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) matched += 1;
    }
    if (matched === tokens.length) {
      scored.push({ score: 10 + matched, rec });
    }
  }
  scored.sort((a, b) => b.score - a.score || b.rec.d.localeCompare(a.rec.d));
  return scored.slice(0, limit).map((s) => s.rec);
}

export interface CpscRecallRecord {
  /** Official CPSC Recall Number */
  id: string;
  /** Recall Date YYYY-MM-DD */
  d: string;
  /** Official CPSC Recall Title */
  t: string;
  /** Recalled Product Name */
  p: string;
  /** Manufacturer / Importer / Distributor */
  f: string;
  /** Hazard Description */
  h: string;
  /** Official cpsc.gov URL */
  u: string;
}

export const CPSC_RECALLS_META = {
  source: rawCpscRecalls.source,
  generatedAt: rawCpscRecalls.generated_at,
  totalCnRecalls2024Plus: rawCpscRecalls.total_cn_recalls_2024_plus,
  indexedCount: rawCpscRecalls.indexed_count,
};

export const CPSC_RECALL_RECORDS: CpscRecallRecord[] =
  rawCpscRecalls.records as CpscRecallRecord[];

/** 在美国消费品安全委员会（CPSC）2024–2026 中国原产官方召回库中实时检索 */
export function searchCpscRecalls(query: string, limit = 5): CpscRecallRecord[] {
  const q = query.trim().toLowerCase();
  if (q.length < 3) return [];
  const tokens = q.split(/\s+/).filter((tok) => tok.length >= 2);
  if (!tokens.length) return [];

  const scored: Array<{ score: number; rec: CpscRecallRecord }> = [];
  for (const rec of CPSC_RECALL_RECORDS) {
    if (rec.id.toLowerCase() === q) {
      scored.push({ score: 100, rec });
      continue;
    }
    const hay = `${rec.t} ${rec.p} ${rec.f} ${rec.h}`.toLowerCase();
    let matched = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) matched += 1;
    }
    if (matched === tokens.length) {
      scored.push({ score: 10 + matched, rec });
    }
  }
  scored.sort((a, b) => b.score - a.score || b.rec.d.localeCompare(a.rec.d));
  return scored.slice(0, limit).map((s) => s.rec);
}

export type BadgeTuple = [string, string, string, string, string];

export interface CertRegistryRecord {
  /** Canonical English entity name */
  n: string;
  /** City */
  c: string;
  /** Province */
  p: string;
  /** Markets e.g. ['US','EU','BR'] */
  m: string[];
  /** Core vertical */
  v: string;
  /** Name pattern */
  pt: 'manufacturing_indicative' | 'trading_indicative' | 'mixed' | string;
  /** Compact official badges: [region, body, reg_id, status, role] */
  b: BadgeTuple[];
  /** Published supplier detail slug if available */
  s?: string;
}

export interface CertRegistryMeta {
  generatedAt: string;
  totalEntities: number;
  totalRegistrations: number;
  publishedProfiles: number;
  markets: Record<string, number>;
  bodies: Record<string, number>;
}

export const CERT_REGISTRY_META: CertRegistryMeta = {
  generatedAt: rawIndex.generated_at,
  totalEntities: rawIndex.total_entities,
  totalRegistrations: rawIndex.total_registrations,
  publishedProfiles: rawIndex.published_profiles,
  markets: rawIndex.markets as Record<string, number>,
  bodies: rawIndex.bodies as Record<string, number>,
};

export const CERT_REGISTRY_RECORDS: CertRegistryRecord[] =
  rawIndex.records as CertRegistryRecord[];

const USCC_CHARSET = '0123456789ABCDEFGHJKLMNPQRTUWXY';
const USCC_WEIGHTS = [1, 3, 9, 27, 19, 26, 16, 17, 20, 29, 25, 13, 8, 24, 10, 30, 28];

export type DetectedIdentifierKind =
  | 'uscc'
  | 'eudamed_srn'
  | 'fda_510k'
  | 'fda_reg'
  | 'cnas_lab'
  | 'fcc_id'
  | 'eu_nb'
  | 'email_or_domain'
  | 'keyword';

export interface IdentifierDetection {
  kind: DetectedIdentifierKind;
  normalized: string;
  label: string;
  validFormat: boolean;
  summary: string;
  officialCheckTip: string;
  officialPortalUrl?: string;
  officialPortalLabel?: string;
}

/** 校验中国 18 位统一社会信用代码（GB 32100-2015） */
export function verifyUsccChecksum(raw: string): {
  valid: boolean;
  entityKind: string;
  isSoleProp: boolean;
} {
  const cleaned = raw.replace(/[^0-9A-Za-z]/g, '').toUpperCase();
  if (cleaned.length !== 18) {
    return { valid: false, entityKind: 'Invalid length', isSoleProp: false };
  }
  if (![...cleaned].every((ch) => USCC_CHARSET.includes(ch))) {
    return { valid: false, entityKind: 'Invalid GB 32100 characters', isSoleProp: false };
  }
  let sum = 0;
  for (let i = 0; i < 17; i++) {
    sum += USCC_CHARSET.indexOf(cleaned[i]) * USCC_WEIGHTS[i];
  }
  const rem = 31 - (sum % 31);
  const expected = USCC_CHARSET[rem === 31 ? 0 : rem];
  const valid = cleaned[17] === expected;
  const prefix = cleaned.slice(0, 2);
  let entityKind = 'Registered Chinese Legal Entity';
  let isSoleProp = false;
  if (prefix === '91') entityKind = 'Incorporated Enterprise (Co., Ltd. / LLC)';
  else if (prefix === '92') {
    entityKind = 'Individual Sole Proprietorship (High Caution for Export OEM)';
    isSoleProp = true;
  } else if (prefix === '93') {
    entityKind = 'Agricultural Cooperative';
  }
  return { valid, entityKind, isSoleProp };
}

/** 自动识别用户输入的证书/注册号类型并给出格式诊断 */
export function detectIdentifier(rawInput: string): IdentifierDetection | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;
  const upper = trimmed.toUpperCase();
  const compact = upper.replace(/[\s-]+/g, '');

  // 1. 18-digit Chinese USCC
  if (/^[159Y][1239][0-9A-Z]{16}$/.test(compact)) {
    const res = verifyUsccChecksum(compact);
    return {
      kind: 'uscc',
      normalized: compact,
      label: 'China 18-Digit USCC (Business License)',
      validFormat: res.valid,
      summary: res.valid
        ? `Valid GB 32100-2015 checksum · ${res.entityKind}`
        : 'Checksum mismatch — possible typo or doctored Chinese business license.',
      officialCheckTip:
        'Cross-verify legal name, paid-in capital, manufacturing scope & linked parent factory in China SAMR/GSXT.',
      officialPortalUrl: 'https://www.gsxt.gov.cn/',
      officialPortalLabel: 'China SAMR / GSXT Portal',
    };
  }

  // 2. EU EUDAMED SRN (e.g. CN-MF-000022768)
  if (/^[A-Z]{2}-(MF|AR|IM|PR)-\d{9}$/.test(upper)) {
    return {
      kind: 'eudamed_srn',
      normalized: upper,
      label: 'EU EUDAMED Single Registration Number (SRN)',
      validFormat: true,
      summary: upper.startsWith('CN-MF-')
        ? 'Valid format for a China-based Non-EU Medical Device Manufacturer (CN-MF).'
        : 'Valid EU EUDAMED SRN pattern. Confirm actor role (MF = Manufacturer, AR = Authorized Rep).',
      officialCheckTip:
        'Verify exact legal manufacturer name & active status in EU SANTE EUDAMED and match against your Proforma Invoice issuer.',
      officialPortalUrl: 'https://ec.europa.eu/tools/eudamed/#/screen/search-eo',
      officialPortalLabel: 'EU Commission EUDAMED Search',
    };
  }

  // 2.5 US FDA 510(k) / De Novo Clearance Number (e.g. K211354, DEN200045)
  if (/^(K\d{6}|DEN\d{6})$/.test(compact)) {
    return {
      kind: 'fda_510k',
      normalized: compact,
      label: 'US FDA 510(k) Premarket Notification Number',
      validFormat: true,
      summary:
        'Valid US FDA 510(k) clearance format. Common Amazon FBA trap: trading brokers forward another Chinese factory’s genuine K-number without OEM authorization.',
      officialCheckTip:
        'Cross-check exact 510(k) holder, cleared device name & decision date against openFDA and your contracting factory’s Chinese SAMR entity.',
      officialPortalUrl: `https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=${compact}`,
      officialPortalLabel: `Open Official FDA 510(k) Record (${compact})`,
    };
  }

  // 3. China CNAS Lab Accreditation ID (e.g. L1234 or CNAS L12345)
  const cnasMatch = upper.match(/^(?:CNAS\s*)?(L\d{4,5})$/);
  if (cnasMatch) {
    return {
      kind: 'cnas_lab',
      normalized: cnasMatch[1],
      label: 'China CNAS Laboratory Accreditation ID',
      validFormat: true,
      summary: `Recognized CNAS Lab code format (${cnasMatch[1]}). Note: A valid lab code alone does NOT prove the test report is genuine or covers your specific EN/IEC/UL standard.`,
      officialCheckTip:
        'Must verify on las.cnas.org.cn that this lab’s active accreditation scope covers the exact standard cited on your test report, and authenticate the report serial number directly with the lab.',
      officialPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
      officialPortalLabel: 'CNAS Official Lab Directory (las.cnas.org.cn)',
    };
  }

  // 4. US FDA Establishment Registration / FEI (7–10 digits, commonly 30xxxxxxxx)
  if (/^\d{7,10}$/.test(compact)) {
    return {
      kind: 'fda_reg',
      normalized: compact,
      label: 'US FDA Establishment / Registration Number (or ANVISA/ANATEL ID)',
      validFormat: true,
      summary:
        'Numeric regulatory ID detected. Remember: FDA does NOT issue decorative “FDA Certificates” — only public establishment registrations, 510(k) clearances, or listing records.',
      officialCheckTip:
        'Confirm that the registered owner/operator matches your contracting Chinese factory — not an unrelated upstream OEM whose FDA number was borrowed.',
      officialPortalUrl: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfRL/rl.cfm',
      officialPortalLabel: 'US FDA Establishment Registration Search',
    };
  }

  // 5. EU Notified Body 4-digit code (e.g. NB 0123, CE 2797)
  const nbMatch = upper.match(/^(?:NB|CE)\s*(\d{4})$/);
  if (nbMatch) {
    return {
      kind: 'eu_nb',
      normalized: `NB ${nbMatch[1]}`,
      label: 'EU Notified Body (NB) 4-Digit Identifier',
      validFormat: true,
      summary: `4-digit EU Notified Body pattern (${nbMatch[1]}). Many fake Chinese CE certificates are issued by non-NB agencies or agencies not designated for MDR/LVD/EMC/Toy directives.`,
      officialCheckTip:
        'Check the European Commission NANDO database to confirm this 4-digit NB is legally authorized for your exact EU directive/regulation.',
      officialPortalUrl:
        'https://webgate.ec.europa.eu/single-market-compliance-space/#/notified-bodies',
      officialPortalLabel: 'EU Commission NANDO Database',
    };
  }

  // 6. FCC ID (3- or 5-char Grantee Code + Product Code)
  if (/^(?:FCC\s*ID[:\s]*)?[A-Z0-9]{3,5}-[A-Z0-9-]{1,14}$/.test(upper)) {
    return {
      kind: 'fcc_id',
      normalized: upper.replace(/^FCC\s*ID[:\s]*/, ''),
      label: 'US FCC ID Pattern',
      validFormat: true,
      summary:
        'Matches FCC Grantee + Product Code structure. Common Amazon FBA trap: factory sends an FCC ID registered to a different model or another brand’s Bluetooth/Wi-Fi module.',
      officialCheckTip:
        'Cross-check grantee company, internal photos, and grant date in the FCC OET EAS database against the exact PCB/model you are ordering.',
      officialPortalUrl: 'https://apps.fcc.gov/oetcf/eas/reports/GenericSearch.cfm',
      officialPortalLabel: 'US FCC OET EAS Official Search',
    };
  }

  // 7. Email address or corporate website domain reverse-lookup
  const domainInfo = extractDomainOrEmailSignal(trimmed);
  if (domainInfo) {
    return {
      kind: 'email_or_domain',
      normalized: domainInfo.domain,
      label: domainInfo.isFreeMail
        ? 'Free / Personal Email Domain Warning (High BEC Wire-Fraud Caution)'
        : `Corporate Domain / Email Reverse Lookup (${domainInfo.brandKeywords.join(' ')})`,
      validFormat: !domainInfo.isFreeMail,
      summary: domainInfo.isFreeMail
        ? `Detected free email host (${domainInfo.domain}). While some real Chinese reps still use QQ/163/Gmail, free webmail accounts cannot prove corporate identity and are the #1 vector for BEC bank-switch scams.`
        : `Extracted corporate domain root "${domainInfo.brandKeywords.join(' ')}" from ${domainInfo.domain} to cross-match against ${CERT_REGISTRY_META.totalEntities.toLocaleString()} indexed public exporters & testing labs.`,
      officialCheckTip: domainInfo.isFreeMail
        ? 'Never wire a deposit based solely on a Gmail/QQ/163 quote. Request the 18-digit Chinese USCC license and verify corporate bank beneficiary alignment first.'
        : 'Confirm the website owner’s Chinese ICP filing / SAMR legal entity matches the contracting name on your Proforma Invoice.',
    };
  }

  return {
    kind: 'keyword',
    normalized: trimmed,
    label: 'Supplier Name / City / Registry Keyword',
    validFormat: true,
    summary: `Searching ${CERT_REGISTRY_META.totalEntities.toLocaleString()} public Chinese exporters and ${CERT_REGISTRY_META.totalRegistrations.toLocaleString()} official US/EU/BR registration records.`,
    officialCheckTip:
      'If your supplier is not in US FDA / EU EUDAMED / BR ANATEL registries, domestic Chinese SAMR/CNAS/CNCA verification is required before wiring or shipping.',
  };
}

const LEGAL_STOP_TOKENS = new Set([
  'co',
  'ltd',
  'limited',
  'inc',
  'incorporated',
  'corp',
  'corporation',
  'company',
  'llc',
  'llp',
  'gmbh',
  'plc',
  'pte',
  'srl',
  'bv',
  'sa',
  'the',
  'of',
  'and',
]);

const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'live.com',
  'icloud.com',
  'aol.com',
  'qq.com',
  'foxmail.com',
  '163.com',
  '126.com',
  'vip.163.com',
  'yeah.net',
  'sina.com',
  'sohu.com',
  'aliyun.com',
  '139.com',
  'proton.me',
  'protonmail.com',
]);

const ABBREVIATION_MAP: Record<string, string> = {
  sz: 'shenzhen',
  dg: 'dongguan',
  gz: 'guangzhou',
  nb: 'ningbo',
  sh: 'shanghai',
  hz: 'hangzhou',
  bj: 'beijing',
  hk: 'hong kong',
  gd: 'guangdong',
  zj: 'zhejiang',
  js: 'jiangsu',
  med: 'medical',
  tech: 'technology',
  elec: 'electronics',
  mfg: 'manufacturing',
  equip: 'equipment',
  inst: 'instruments',
  bio: 'biotech',
  pharma: 'pharmaceutical',
  int: 'international',
  intl: 'international',
};

export interface DomainOrEmailSignal {
  isEmail: boolean;
  domain: string;
  isFreeMail: boolean;
  brandKeywords: string[];
}

/** 识别邮箱或网站域名并提取企业品牌核心词（用于域名/邮箱后缀反推中国制造商） */
export function extractDomainOrEmailSignal(raw: string): DomainOrEmailSignal | null {
  const s = raw.trim().toLowerCase();
  if (!s || /\s/.test(s)) return null;

  let domain = '';
  let isEmail = false;

  const emailMatch = s.match(/^[^\s@]+@([a-z0-9.-]+\.[a-z]{2,})$/);
  if (emailMatch) {
    isEmail = true;
    domain = emailMatch[1].replace(/^www\./, '');
  } else {
    const urlClean = s.replace(/^https?:\/\//, '').split('/')[0].split('?')[0];
    if (/^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}$/.test(urlClean)) {
      domain = urlClean.replace(/^www\./, '');
    }
  }

  if (!domain) return null;
  const isFreeMail = FREE_EMAIL_DOMAINS.has(domain);

  // 剥离常见多级顶级域名（.com.cn / .co.uk / .com.hk / .com / .cn 等）
  const hostRoot = domain
    .replace(/\.(com|net|org|co|gov|edu)\.(cn|hk|uk|au|jp|br|de)$/i, '')
    .replace(/\.(com|cn|hk|net|org|io|co|biz|info|vip|cc|tv|me|tech|med|shop)$/i, '');

  const parts = hostRoot
    .split(/[.-]+/)
    .filter((p) => p.length >= 2 && !['www', 'mail', 'smtp', 'shop', 'store', 'global', 'china', 'cn'].includes(p));

  const expanded = parts.map((p) => ABBREVIATION_MAP[p] || p);
  return {
    isEmail,
    domain,
    isFreeMail,
    brandKeywords: expanded.length > 0 ? expanded : [hostRoot],
  };
}

/** 实体名称归一化：去除标点与冗余英文公司后缀，展开常见城市/行业缩写，并支持邮箱/域名反推 */
export function normalizeEntityTokens(raw: string): string[] {
  const domainInfo = extractDomainOrEmailSignal(raw);
  if (domainInfo && !domainInfo.isFreeMail) {
    return domainInfo.brandKeywords.flatMap((kw) => kw.split(/\s+/)).filter((t) => t.length >= 2);
  }
  const cleaned = raw
    .toLowerCase()
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, ' ')
    .trim();
  if (!cleaned) return [];
  const allTokens = cleaned.split(/\s+/).filter(Boolean);
  const meaningful = allTokens
    .filter((tok) => tok.length >= 2 && !LEGAL_STOP_TOKENS.has(tok))
    .map((tok) => ABBREVIATION_MAP[tok] || tok)
    .flatMap((tok) => tok.split(/\s+/));
  return meaningful.length > 0 ? meaningful : allTokens;
}

/** 为全量 4,874 家公开实体生成确定性 URL Slug（优先沿用已发布的 601 深度档案 slug） */
export function toRegistryEntitySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
}

export interface ExtendedRegistryEntry {
  slug: string;
  record: CertRegistryRecord;
}

const EXTENDED_REGISTRY_INDEX: {
  bySlug: Map<string, CertRegistryRecord>;
  slugByName: Map<string, string>;
  allEntries: ExtendedRegistryEntry[];
} = (() => {
  const bySlug = new Map<string, CertRegistryRecord>();
  const slugByName = new Map<string, string>();
  const allEntries: ExtendedRegistryEntry[] = [];

  for (const rec of CERT_REGISTRY_RECORDS) {
    const base = (rec.s || toRegistryEntitySlug(rec.n)).toLowerCase();
    if (!base) continue;
    let slug = base;
    let suffix = 2;
    while (bySlug.has(slug)) {
      slug = `${base}-${suffix}`;
      suffix += 1;
    }
    bySlug.set(slug, rec);
    slugByName.set(rec.n, slug);
    allEntries.push({ slug, record: rec });
  }
  return { bySlug, slugByName, allEntries };
})();

export function getRegistrySlugForRecord(rec: CertRegistryRecord): string {
  return rec.s || EXTENDED_REGISTRY_INDEX.slugByName.get(rec.n) || toRegistryEntitySlug(rec.n);
}

export function getRegistryRecordBySlug(slug: string): CertRegistryRecord | undefined {
  return EXTENDED_REGISTRY_INDEX.bySlug.get((slug || '').toLowerCase());
}

/** 获取未在 601 深度档案里的额外高价值实体 slug（按跨市场/多注册号优先，供 SSG 扩充 pSEO 规模） */
export function getExtraPrerenderEntitySlugs(limit = 900): string[] {
  const extra: string[] = [];
  for (const entry of EXTENDED_REGISTRY_INDEX.allEntries) {
    if (entry.record.s) continue; // 601 深度档案已由 suppliers.ts 全量预渲染
    extra.push(entry.slug);
    if (extra.length >= limit) break;
  }
  return extra;
}

export interface CertificateLookupProfile {
  regId: string;
  slug: string;
  region: string;
  body: string;
  status: string;
  role: string;
  holders: Array<{
    name: string;
    slug: string;
    city: string;
    province: string;
    markets: string[];
    namePattern: string;
    isDeepProfile: boolean;
  }>;
}

const CERTIFICATE_INDEX: {
  bySlug: Map<string, CertificateLookupProfile>;
  allProfiles: CertificateLookupProfile[];
} = (() => {
  const bySlug = new Map<string, CertificateLookupProfile>();
  for (const rec of CERT_REGISTRY_RECORDS) {
    const entitySlug = getRegistrySlugForRecord(rec);
    for (const b of rec.b) {
      const [region, body, regId, status, role] = b;
      const cleanId = (regId || '').trim();
      if (!cleanId || cleanId.length < 4) continue;
      const slug = cleanId.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '');
      if (!slug) continue;
      const existing = bySlug.get(slug);
      const holder = {
        name: rec.n,
        slug: entitySlug,
        city: rec.c,
        province: rec.p,
        markets: rec.m,
        namePattern: rec.pt,
        isDeepProfile: Boolean(rec.s),
      };
      if (!existing) {
        bySlug.set(slug, {
          regId: cleanId,
          slug,
          region,
          body,
          status,
          role,
          holders: [holder],
        });
      } else if (!existing.holders.some((h) => h.slug === holder.slug)) {
        existing.holders.push(holder);
      }
    }
  }
  const allProfiles = Array.from(bySlug.values());
  return { bySlug, allProfiles };
})();

export function getCertificateBySlug(slug: string): CertificateLookupProfile | undefined {
  return CERTIFICATE_INDEX.bySlug.get((slug || '').toLowerCase());
}

/** 精选高搜索意图的官方证书/注册号用于 SSG 静态预渲染（优先 FDA 510(k) K-numbers 与 EU EUDAMED SRNs） */
export function getTopPrerenderCertificateSlugs(limit = 320): string[] {
  const prioritized = [...CERTIFICATE_INDEX.allProfiles].sort((a, b) => {
    const score = (p: CertificateLookupProfile) =>
      (p.body === 'FDA_510K' ? 30 : p.body === 'EUDAMED' ? 20 : p.body === 'FDA' ? 15 : 5) +
      (p.holders.some((h) => h.isDeepProfile) ? 10 : 0) +
      p.holders.length;
    return score(b) - score(a) || a.regId.localeCompare(b.regId);
  });
  return prioritized.slice(0, limit).map((p) => p.slug);
}

const CPSC_BY_ID = new Map<string, CpscRecallRecord>(
  CPSC_RECALL_RECORDS.map((r) => [r.id.toLowerCase(), r])
);

export function getCpscRecallById(id: string): CpscRecallRecord | undefined {
  return CPSC_BY_ID.get((id || '').toLowerCase());
}

export interface ShipperNameSignal {
  category:
    | 'freight_forwarder'
    | 'hong_kong_offshore'
    | 'trading_arm'
    | 'manufacturing_indicative'
    | 'tech_mixed';
  badge: string;
  headline: string;
  explanation: string;
  recommendedAction: string;
  recommendedPlan: 'cert-audit' | 'pilot-single';
  matchedKeywords: string[];
  tone: 'danger' | 'warning' | 'success' | 'neutral';
}

/** 针对从 ImportYeti 提单或 Alibaba 报价单复制的英文供应商抬头做客观结构信号初筛 */
export function analyzeShipperNamePattern(rawName: string): ShipperNameSignal {
  const lower = rawName.trim().toLowerCase();
  const findHits = (list: string[]) => list.filter((kw) => lower.includes(kw));

  const forwarderHits = findHits([
    'logistics',
    'freight',
    'forward',
    'shipping',
    'cargo',
    'express',
    'transport',
    'customs',
    'warehouse',
    'marine',
    'airfreight',
    'courier',
    'consolidation',
  ]);
  if (forwarderHits.length > 0) {
    return {
      category: 'freight_forwarder',
      badge: 'FREIGHT / LOGISTICS SHIPPER SIGNAL',
      headline: 'Likely a Freight Forwarder or Logistics Consolidator — Not the Real Factory',
      explanation:
        'On ImportYeti (U.S. sea-freight bills of lading), Chinese NVOCCs and freight forwarders routinely appear as the "Shipper of Record" for consolidated LCL containers. Wiring money or sourcing directly from a logistics entity will not give you factory pricing or OEM warranty.',
      recommendedAction:
        'Ask for the actual mainland Chinese manufacturer’s 18-digit USCC business license and verify parent-plant ownership before paying any deposit.',
      recommendedPlan: 'pilot-single',
      matchedKeywords: forwarderHits,
      tone: 'danger',
    };
  }

  const hkHits = findHits([
    'hong kong',
    'hongkong',
    '(hk)',
    ' hk ',
    'kowloon',
    'wan chai',
    'tsim sha tsui',
    'mongkok',
    'central, hk',
  ]);
  const endsWithHkLimited =
    /\blimited\b/.test(lower) && !/\bco\.?,?\s*ltd\b/.test(lower) && hkHits.length === 0 && lower.includes('international');

  if (hkHits.length > 0 || endsWithHkLimited) {
    return {
      category: 'hong_kong_offshore',
      badge: 'HONG KONG / OFFSHORE ENTITY SIGNAL',
      headline: 'Offshore Hong Kong Contracting Entity Detected — Cross-Check Mainland Plant Link',
      explanation:
        'Many legitimate Chinese factories collect USD via a Hong Kong entity (Structure B), while unrelated middlemen and BEC wire-fraud shells also use Hong Kong Limited accounts (Structure C). U.S. customs manifests cannot verify whether HK ICRIS directors own the mainland factory.',
      recommendedAction:
        'Cross-verify Hong Kong ICRIS / BRN directors against mainland Chinese SAMR shareholders before wiring a deposit to an offshore SWIFT account.',
      recommendedPlan: 'pilot-single',
      matchedKeywords: hkHits.length > 0 ? hkHits : ['offshore international limited'],
      tone: 'warning',
    };
  }

  const tradingHits = findHits([
    'trading',
    'trade',
    'imp & exp',
    'imp.&exp',
    'imp and exp',
    'import',
    'export',
    'supply chain',
    'sourcing',
    'commerce',
    'e-commerce',
    'ecommerce',
    'merchandise',
    'international',
    'global',
    'int\'l',
  ]);
  if (tradingHits.length > 0) {
    return {
      category: 'trading_arm',
      badge: 'TRADING / EXPORT ARM SIGNAL (STRUCTURE B OR C)',
      headline: 'Trading or Export-Office Naming Detected — Equity Penetration Needed',
      explanation:
        'In China, a name containing Trading / Imp & Exp / Supply Chain can be either a real factory’s dedicated export subsidiary (Structure B, typically 2–6 staff sharing controlling shareholders with the parent plant) OR an unlinked middleman with zero factory equity (Structure C).',
      recommendedAction:
        'Run Chinese SAMR/GSXT shareholder tree penetration and check 3-year court enforcement before trusting "we are the factory" claims.',
      recommendedPlan: 'pilot-single',
      matchedKeywords: tradingHits,
      tone: 'warning',
    };
  }

  const mfgHits = findHits([
    'manufacturing',
    'manufacture',
    'mfg',
    'factory',
    'industrial',
    'industry',
    'machinery',
    'equipment',
    'instruments',
    'medical',
    'biotech',
    'pharmaceutical',
    'precision',
    'molding',
    'plastics',
    'metal',
    'hardware',
    'packaging',
    'textile',
    'garment',
    'apparel',
    'furniture',
    'lighting',
    'solar',
    'energy',
    'battery',
    'optoelectronics',
  ]);
  if (mfgHits.length > 0) {
    return {
      category: 'manufacturing_indicative',
      badge: 'MANUFACTURING TERMINOLOGY SIGNAL',
      headline: 'Industrial / Manufacturing Keywords Present — Still Verify Paid-In Capital & Scope',
      explanation:
        'This English name uses manufacturing terminology, which is a positive initial sign—but English trade names on Alibaba and U.S. bills of lading are self-declared and unverified against China’s statutory business scope, paid-in capital, social-security headcount, or active court debtor lists.',
      recommendedAction:
        'Confirm Chinese SAMR manufacturing scope, industrial-park address vs. office suite, and verify CE/FDA/UL test report serials with the issuing CNAS lab.',
      recommendedPlan: 'pilot-single',
      matchedKeywords: mfgHits,
      tone: 'success',
    };
  }

  return {
    category: 'tech_mixed',
    badge: 'TECHNOLOGY / GENERAL ENTITY (SCOPE UNCONFIRMED)',
    headline: 'Ambiguous Commercial / Technology Entity — Cannot Infer Factory Status From Name',
    explanation:
      'In hubs like Shenzhen, Dongguan, and Hangzhou, "Technology Co., Ltd." is used equally by 500-person OEM factories and 2-person Huaqiangbei trading offices. Neither ImportYeti nor Alibaba badges reveal actual Chinese statutory manufacturing scope or active lawsuits.',
    recommendedAction:
      'Check China SAMR/GSXT registration scope, social-security headcount, and certificate holder alignment before wiring funds.',
    recommendedPlan: 'pilot-single',
    matchedKeywords: ['general / technology'],
    tone: 'neutral',
  };
}

/** 在全部跨国监管实体与官方注册号索引中实时检索（支持实体归一化、无序多词匹配与精确注册号优先） */
export function searchCertRegistry(query: string, limit = 12): CertRegistryRecord[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const compactQ = q.replace(/[\s-]+/g, '');
  const normTokens = normalizeEntityTokens(q);

  const scored: Array<{ score: number; rec: CertRegistryRecord }> = [];

  for (const rec of CERT_REGISTRY_RECORDS) {
    let score = 0;

    // 1. 精确注册号 / 证书号命中最高优先级
    for (const b of rec.b) {
      const reg = b[2].toLowerCase();
      const compactReg = reg.replace(/[\s-]+/g, '');
      if (reg === q || compactReg === compactQ) {
        score = Math.max(score, 200);
      } else if (compactQ.length >= 4 && (reg.includes(q) || compactReg.includes(compactQ))) {
        score = Math.max(score, 140);
      }
    }

    const nameLower = rec.n.toLowerCase();
    const cityLower = rec.c.toLowerCase();
    const provLower = rec.p.toLowerCase();
    const bodiesLower = rec.b.map((b) => b[1].toLowerCase()).join(' ');
    const fullHay = `${nameLower} ${cityLower} ${provLower} ${bodiesLower}`;

    // 2. 完整子串命中
    if (nameLower === q) {
      score = Math.max(score, 180);
    } else if (nameLower.startsWith(q)) {
      score = Math.max(score, 120);
    } else if (fullHay.includes(q)) {
      score = Math.max(score, 90);
    }

    // 3. 实体归一化多词无序匹配（兼容 "Mindray Shenzhen" / "Jumper Medical Co., Ltd." 等变体）
    if (score === 0 && normTokens.length > 0) {
      let matchedTokens = 0;
      let nameTokenHits = 0;
      for (const tok of normTokens) {
        if (nameLower.includes(tok)) {
          matchedTokens += 1;
          nameTokenHits += 1;
        } else if (fullHay.includes(tok)) {
          matchedTokens += 1;
        }
      }
      if (matchedTokens === normTokens.length) {
        score = 60 + nameTokenHits * 10;
      } else if (normTokens.length >= 3 && nameTokenHits >= Math.ceil(normTokens.length * 0.67)) {
        // 允许从 ImportYeti 粘贴带额外地区/后缀的长名称时做高重合度模糊匹配
        score = 35 + nameTokenHits * 6;
      }
    }

    if (score > 0) {
      // 优先展示有公开详情页且跨多市场的实体
      const bonus = (rec.s ? 8 : 0) + Math.min(rec.m.length * 2, 6);
      scored.push({ score: score + bonus, rec });
    }
  }

  scored.sort((a, b) => b.score - a.score || b.rec.m.length - a.rec.m.length);
  return scored.slice(0, limit).map((item) => item.rec);
}

export type CertStandardId =
  | 'CE'
  | 'FDA'
  | 'FCC'
  | 'UL_ETL'
  | 'CPC_TOYS'
  | 'FOOD_LFGB'
  | 'ROHS_REACH'
  | 'UN38_3'
  | 'EU_GPSR';

export interface CertRedFlagItem {
  id: string;
  label: string;
  weight: number;
  applicableTo: CertStandardId[] | 'ALL';
  explanation: string;
}

export const CERT_STANDARDS: {
  id: CertStandardId;
  name: string;
  markets: string;
  amazonRisk: string;
  commonScam: string;
}[] = [
  {
    id: 'CE',
    name: 'CE / EU DoC & Test Report',
    markets: 'EU / EEA',
    amazonRisk: 'Amazon EU listing removal & EU Customs detention',
    commonScam:
      'Generic 1-page broker “Certificate of Compliance” with a decorative seal—missing underlying accredited EN test reports, a proper manufacturer DoC, or (for regulated directives/modules requiring one) a valid 4-digit EU Notified Body designation.',
  },
  {
    id: 'FDA',
    name: 'US FDA Registration / 510(k)',
    markets: 'United States',
    amazonRisk: 'US Customs / FDA import hold & Amazon compliance block',
    commonScam:
      'Decorative agent PDF labeled “FDA Certificate of Registration” (FDA does not issue registration certificates—verify public Establishment Registration, Listing, or 510(k)/PMA clearance records instead) or borrowing an unrelated OEM’s registration number.',
  },
  {
    id: 'FCC',
    name: 'FCC ID / SDoC (RF & Electronics)',
    markets: 'United States',
    amazonRisk: 'Instant Amazon RF compliance suspension',
    commonScam:
      'Reusing an old FCC ID from a different housing/antenna, or supplying a generic SDoC signed by a Chinese entity with no US responsible party.',
  },
  {
    id: 'UL_ETL',
    name: 'UL / ETL / ISO 17025 Lab Report',
    markets: 'US / Canada',
    amazonRisk: 'Mandatory Amazon safety audit rejection (chargers, batteries, appliances)',
    commonScam:
      'Report issued by a lab whose CNAS / ISO 17025 accreditation is expired or does NOT cover the specific UL standard required by Amazon.',
  },
  {
    id: 'CPC_TOYS',
    name: 'CPC / ASTM F963 / EN 71 (Kids & Toys)',
    markets: 'US CPSC & EU',
    amazonRisk: 'Strictest Amazon category takedown & CPSC recall penalty',
    commonScam:
      'Recycled ASTM F963 / EN 71 PDF from a non-CPSC-accepted Shenzhen lab, missing tracking-label match, or wrong age-grade testing.',
  },
  {
    id: 'FOOD_LFGB',
    name: 'LFGB / FDA Food Contact (Kitchenware)',
    markets: 'EU (Germany) & US',
    amazonRisk: 'EU customs rejection & Amazon DE / EU compliance block',
    commonScam:
      'Testing only bare stainless steel while omitting silicone seals/coatings, or Photoshopped German LFGB lab headers from an unaccredited lab.',
  },
  {
    id: 'ROHS_REACH',
    name: 'RoHS / REACH / LFGB Chemical Report',
    markets: 'EU / UK',
    amazonRisk: 'EU Safety Gate recall & marketplace fine',
    commonScam:
      'Photoshoped date/applicant name on a 4-year-old material report, or testing only one plastic part while ignoring coatings and solder.',
  },
  {
    id: 'UN38_3',
    name: 'UN38.3 / MSDS (Lithium Batteries)',
    markets: 'Global Air / Sea Freight',
    amazonRisk: 'Hazmat shipment rejection, air-freight seizure & FBA hazmat freeze',
    commonScam:
      'Cell-level report swapped for pack-level report, missing DGM/CNAS verification QR code, or mismatched Wh rating vs. actual battery label.',
  },
  {
    id: 'EU_GPSR',
    name: 'EU GPSR (General Product Safety)',
    markets: 'EU (Mandatory since Dec 2024)',
    amazonRisk: 'Full EU catalog deactivation on Amazon / Temu / eBay',
    commonScam:
      'No traceable mainland manufacturer entity, invalid EU Responsible Person (RP) address, or trading company masquerading as the legal manufacturer.',
  },
];

export const CERT_RED_FLAGS: CertRedFlagItem[] = [
  {
    id: 'entity_mismatch',
    label: 'Applicant / Manufacturer name on the certificate does NOT match the Proforma Invoice or Chinese business license',
    weight: 30,
    applicableTo: 'ALL',
    explanation:
      'Classic “borrowed certificate” trap: a trading broker forwards an upstream OEM’s certificate. Amazon Compliance & Customs flag entity mismatches immediately.',
  },
  {
    id: 'decorative_fda_ce',
    label: 'Factory sent a fancy gold-sealed “FDA Certificate” or generic 1-page “CE Certificate of Compliance” without underlying test report',
    weight: 28,
    applicableTo: ['CE', 'FDA', 'EU_GPSR'],
    explanation:
      'For Establishment Registration, the US FDA does not issue a “Certificate of Registration”—verify official Establishment Registration, Listing, or 510(k)/PMA clearance numbers in openFDA (distinct from separate export CFGs). For EU CE, depending on directive/risk class, a 1-page broker PDF without supporting EN test reports, a valid manufacturer DoC, or a required Notified Body check is frequently rejected in Amazon EU compliance reviews.',
  },
  {
    id: 'no_cnas_qr',
    label: 'Chinese test report lacks a verifiable CNAS (Lxxxx) / ISO 17025 lab code, CMA mark, or scannable lab verification QR / serial number',
    weight: 25,
    applicableTo: ['CE', 'UL_ETL', 'CPC_TOYS', 'FOOD_LFGB', 'ROHS_REACH', 'UN38_3', 'FCC'],
    explanation:
      'Depending on product category, applicable regulatory pathway, and current marketplace policy (e.g., CPSC-accepted ISO 17025 labs for US children’s products or accredited safety labs for electrical/battery SKUs), Amazon frequently requires test reports from ISO 17025 / CNAS-accredited labs whose active scope covers the exact cited standard. Unaccredited mills sell $150 “rubber-stamp” PDFs that fail audit.',
  },
  {
    id: 'old_or_edited_pdf',
    label: 'Report is > 18 months old, missing test photos/model numbers, or shows font/alignment glitches suggesting PDF editing',
    weight: 22,
    applicableTo: 'ALL',
    explanation:
      'Altered dates, swapped model SKUs, and Photoshopped applicant headers are among the most common reasons for sudden Amazon account-health compliance hits.',
  },
  {
    id: 'hk_shell_mismatch',
    label: 'PI asks you to wire to an unrelated Hong Kong offshore account or trading company while certificates name a mainland plant',
    weight: 24,
    applicableTo: 'ALL',
    explanation:
      'Breaks the chain of custody between commercial invoice, bank beneficiary, and certified manufacturer—exposing you to both wire fraud and customs audit failure.',
  },
  {
    id: 'no_eu_rp_or_us_party',
    label: 'Missing verifiable EU Responsible Person (for EU GPSR/CE) or US Responsible Party (for FCC SDoC / FDA US Agent)',
    weight: 18,
    applicableTo: ['CE', 'EU_GPSR', 'FCC', 'FDA'],
    explanation:
      'Under EU GPSR and US FCC/FDA rules, overseas manufacturers without a verified local representative face immediate marketplace delisting.',
  },
  {
    id: 'unverified_transshipment',
    label: 'Supplier claims “Made in Vietnam / Malaysia / Mexico” tariff workaround, but certificates/specs trace back to a Chinese plant',
    weight: 26,
    applicableTo: 'ALL',
    explanation:
      'US CBP and EU customs aggressively audit illegal transshipment / origin laundering. Mismatched factory certificates can trigger severe retroactive duties and seizure.',
  },
];

export function scoreCertificateRisk(selectedFlagIds: string[]) {
  const selected = CERT_RED_FLAGS.filter((f) => selectedFlagIds.includes(f.id));
  if (selected.length === 0) {
    return {
      score: null as number | null,
      level: 'PENDING' as 'PENDING' | 'LOW' | 'ELEVATED' | 'CRITICAL',
      verdict:
        'Awaiting Selection — Check any warning signs observed on your supplier’s certificate PDF or PI',
      selected,
      recommendedPlan: 'cert-audit' as 'cert-audit' | 'pilot-single',
    };
  }

  const rawScore = selected.reduce((sum, f) => sum + f.weight, 0);
  const score = Math.min(100, rawScore);

  let level: 'PENDING' | 'LOW' | 'ELEVATED' | 'CRITICAL' = 'LOW';
  let verdict = 'Low Initial Flags — Still Confirm Lab Authenticity Before Bulk Shipment';
  let recommendedPlan: 'cert-audit' | 'pilot-single' = 'cert-audit';

  if (score >= 50) {
    level = 'CRITICAL';
    verdict = 'CRITICAL: High Risk of Amazon Delisting, Customs Hold, or Fake/Borrowed Certificate';
    recommendedPlan = 'pilot-single';
  } else if (score >= 22) {
    level = 'ELEVATED';
    verdict = 'ELEVATED RISK: Verify Lab CNAS Scope, Report Authenticity & Factory Ownership First';
    recommendedPlan = 'cert-audit';
  }

  return { score, level, verdict, selected, recommendedPlan };
}
