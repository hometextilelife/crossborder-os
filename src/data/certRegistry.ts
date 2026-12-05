import rawIndex from './cert-registry-index.json';
import rawCpscRecalls from './cpsc-recalls-cn.json';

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

/** 在全部跨国监管实体与官方注册号索引中实时检索 */
export function searchCertRegistry(query: string, limit = 12): CertRegistryRecord[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const compactQ = q.replace(/[\s-]+/g, '');

  const exactIdMatches: CertRegistryRecord[] = [];
  const otherMatches: CertRegistryRecord[] = [];

  for (const rec of CERT_REGISTRY_RECORDS) {
    const idHit = rec.b.some((b) => {
      const reg = b[2].toLowerCase();
      return reg === q || reg.replace(/[\s-]+/g, '') === compactQ || reg.includes(q);
    });
    if (idHit) {
      exactIdMatches.push(rec);
      continue;
    }

    const textHit =
      rec.n.toLowerCase().includes(q) ||
      rec.c.toLowerCase().includes(q) ||
      rec.p.toLowerCase().includes(q) ||
      rec.b.some((b) => b[1].toLowerCase().includes(q));
    if (textHit) {
      otherMatches.push(rec);
    }
  }

  return [...exactIdMatches, ...otherMatches].slice(0, limit);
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
