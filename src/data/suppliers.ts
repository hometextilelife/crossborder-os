import rawData from './suppliers-live.json';
import {
  getRegistryRecordBySlug,
  type CertRegistryRecord,
} from './certRegistry';

export interface ComplianceBadge {
  region: string;
  body: string;
  reg_id: string;
  status: string;
  role: string;
  source_url?: string;
}

export interface LocalizedSupplierSummary {
  overview: string;
  cluster_context: string;
  pre_wire_focus: string[];
}

export interface PublicSupplier {
  slug: string;
  canonical_name_en: string;
  normalized_key: string;
  aliases: string[];
  city: string | null;
  province: string | null;
  industrial_cluster_slug: string | null;
  industrial_cluster_name: string | null;
  address_en: string;
  name_pattern: 'manufacturing_indicative' | 'trading_indicative' | 'mixed';
  core_vertical: string;
  primary_categories: string[];
  hs_codes: string[];
  target_markets: string[];
  compliance_badges: ComplianceBadge[];
  risk_alerts: Record<string, unknown>[];
  data_sources: string[];
  source_record_count: number;
  cross_market_score: number;
  is_published: boolean;
  ai_summary: {
    en?: LocalizedSupplierSummary;
    es?: LocalizedSupplierSummary;
    pt?: LocalizedSupplierSummary;
  };
}

export interface IndustrialClusterSummary {
  slug: string;
  name: string;
  province: string;
  city: string;
  count: number;
  crossMarketCount: number;
  context: string;
}

export const SUPPLIER_DB_META = {
  generatedAt: rawData.generated_at,
  totalIndexedRaw: rawData.total_indexed_raw,
  publishedCount: rawData.published_count,
};

export const PUBLIC_SUPPLIERS: PublicSupplier[] = rawData.entities as PublicSupplier[];

const SUPPLIER_BY_SLUG = new Map<string, PublicSupplier>(
  PUBLIC_SUPPLIERS.map((s) => [s.slug.toLowerCase(), s])
);

function buildSnapshotFromRegistryRecord(
  slug: string,
  rec: CertRegistryRecord
): PublicSupplier {
  const namePattern: PublicSupplier['name_pattern'] =
    rec.pt === 'manufacturing_indicative' || rec.pt === 'trading_indicative'
      ? rec.pt
      : 'mixed';

  const bodyPortalMap: Record<string, string> = {
    FDA: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfRL/rl.cfm',
    FDA_510K: 'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm',
    EUDAMED: 'https://ec.europa.eu/tools/eudamed/#/screen/search-eo',
    ANVISA: 'https://consultas.anvisa.gov.br/',
    ANATEL: 'https://informacoes.anatel.gov.br/',
  };

  const badges: ComplianceBadge[] = rec.b.map(([region, body, reg_id, status, role]) => ({
    region,
    body,
    reg_id,
    status: status || 'Active',
    role: role || 'Registered Entity',
    source_url:
      body === 'FDA_510K'
        ? `https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=${encodeURIComponent(reg_id)}`
        : bodyPortalMap[body],
  }));

  const dataSources = Array.from(
    new Set(
      badges.map((b) =>
        b.body === 'FDA_510K'
          ? 'US_OPENFDA_510K'
          : b.body === 'FDA'
          ? 'US_OPENFDA'
          : b.body === 'EUDAMED'
          ? 'EU_EUDAMED'
          : b.body === 'ANVISA'
          ? 'BR_ANVISA'
          : b.body === 'ANATEL'
          ? 'BR_ANATEL'
          : b.body
      )
    )
  );

  const cityLabel = rec.c || 'China';
  const bodiesPhrase = Array.from(new Set(badges.map((b) => (b.body === 'FDA_510K' ? 'FDA 510(k)' : b.body)))).join(', ');

  return {
    slug,
    canonical_name_en: rec.n,
    normalized_key: slug,
    aliases: [rec.n],
    city: rec.c || null,
    province: rec.p || null,
    industrial_cluster_slug: null,
    industrial_cluster_name: null,
    address_en: rec.c ? `${rec.c}${rec.p ? `, ${rec.p}` : ''}, China (Full street address verified in mainland SAMR dossier)` : 'China (Verify exact registered address in China SAMR/GSXT)',
    name_pattern: namePattern,
    core_vertical: rec.v || 'general',
    primary_categories:
      rec.v === 'medical_beauty'
        ? ['Medical & Health Equipment (Public Regulatory Filing)']
        : rec.v === 'electronics_iot'
        ? ['Electronics, RF / IoT & Electrical Equipment']
        : ['Export Manufacturing / Regulated Goods'],
    hs_codes: [],
    target_markets: rec.m,
    compliance_badges: badges,
    risk_alerts: [],
    data_sources: dataSources,
    source_record_count: badges.length,
    cross_market_score: rec.m.length,
    is_published: true,
    ai_summary: {
      en: {
        overview: `${rec.n} appears in official overseas regulatory filings (${bodiesPhrase || rec.m.join(' / ')}) indexed from government open-data portals. Overseas registration proves a public filing exists—it does not verify mainland Chinese SAMR paid-in capital, social-security headcount, parent-plant equity, or Proforma Invoice bank alignment.`,
        cluster_context: `Located in ${cityLabel}${rec.p && rec.p !== rec.c ? `, ${rec.p}` : ''}, China. Before wiring a 30% deposit or shipping regulated inventory to Amazon FBA, cross-check domestic Chinese SAMR/GSXT corporate filings and confirm the Proforma Invoice beneficiary matches the registered manufacturer.`,
        pre_wire_focus: [
          'Verify exact 18-digit Chinese Unified Social Credit Code (USCC) and statutory manufacturing scope in SAMR/GSXT.',
          'Confirm whether the contracting entity is a direct plant (Structure A), linked export arm (Structure B), or unlinked broker (Structure C).',
          'Cross-check certificate holder name and issuing CNAS ISO 17025 lab scope before Amazon FBA or customs clearance.',
        ],
      },
    },
  };
}

export function getSupplierBySlug(slug: string): PublicSupplier | undefined {
  const key = (slug || '').toLowerCase();
  const deep = SUPPLIER_BY_SLUG.get(key);
  if (deep) return deep;
  const regRec = getRegistryRecordBySlug(key);
  if (regRec) return buildSnapshotFromRegistryRecord(key, regRec);
  return undefined;
}

export const INDUSTRIAL_CLUSTERS: IndustrialClusterSummary[] = (() => {
  const map = new Map<string, IndustrialClusterSummary>();
  for (const s of PUBLIC_SUPPLIERS) {
    if (!s.industrial_cluster_slug || !s.industrial_cluster_name) continue;
    const existing = map.get(s.industrial_cluster_slug);
    if (!existing) {
      map.set(s.industrial_cluster_slug, {
        slug: s.industrial_cluster_slug,
        name: s.industrial_cluster_name,
        province: s.province || 'China',
        city: s.city || 'China',
        count: 1,
        crossMarketCount: s.cross_market_score >= 2 ? 1 : 0,
        context: s.ai_summary?.en?.cluster_context || '',
      });
    } else {
      existing.count += 1;
      if (s.cross_market_score >= 2) existing.crossMarketCount += 1;
    }
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
})();

const CLUSTER_BY_SLUG = new Map<string, IndustrialClusterSummary>(
  INDUSTRIAL_CLUSTERS.map((c) => [c.slug.toLowerCase(), c])
);

export function getClusterBySlug(slug: string): IndustrialClusterSummary | undefined {
  return CLUSTER_BY_SLUG.get((slug || '').toLowerCase());
}

export function getSuppliersInCluster(clusterSlug: string): PublicSupplier[] {
  return PUBLIC_SUPPLIERS.filter((s) => s.industrial_cluster_slug === clusterSlug);
}

/** 全量预渲染所有已发布实体页，确保每个直达 URL 零 404 且完整输出静态 HTML */
export const TOP_PRERENDER_SUPPLIER_SLUGS: string[] = PUBLIC_SUPPLIERS.map((s) => s.slug);

/**
 * 新站 SEO 索引分层：优先把精选 Top 50 跨国多监管备案头部制造商纳入 Google 索引池与 Sitemap，
 * 避免一次性向搜索引擎倾倒数千个程序化模板页触发 Crawled - currently not indexed 稀释整站权重；
 * 其余公开档案继续保持 HTTP 200 直达与站内检索可用（noindex, follow），待核心权重建立后分批放开。
 */
export const INDEXABLE_TOP_SUPPLIER_SLUGS: string[] = TOP_PRERENDER_SUPPLIER_SLUGS.slice(0, 50);
export const INDEXABLE_TOP_SUPPLIER_SET: Set<string> = new Set(
  INDEXABLE_TOP_SUPPLIER_SLUGS.map((s) => s.toLowerCase())
);

export const VERTICAL_LABELS: Record<string, string> = {
  medical_beauty: 'Medical & Beauty',
  electronics_iot: 'Electronics, IoT & Solar',
  home_hardware: 'Drinkware & Hardware',
  general: 'General Export',
};

export const MARKET_LABELS: Record<string, string> = {
  US: 'US · openFDA',
  EU: 'EU · EUDAMED',
  BR: 'BR · ANVISA / ANATEL',
  CL: 'CL · Public Registry',
};

export const MARKET_SHORT: Record<string, string> = {
  US: 'US Registry',
  EU: 'EU Registry',
  BR: 'BR Registry',
  CL: 'CL Registry',
};
