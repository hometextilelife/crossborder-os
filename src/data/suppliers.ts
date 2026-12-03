import rawData from './suppliers-live.json';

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

export function getSupplierBySlug(slug: string): PublicSupplier | undefined {
  return SUPPLIER_BY_SLUG.get((slug || '').toLowerCase());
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

/** 全量预渲染所有已发布实体页，确保每个直达 URL 零 404 且完整输出静态 SEO HTML 与 JSON-LD */
export const TOP_PRERENDER_SUPPLIER_SLUGS: string[] = PUBLIC_SUPPLIERS.map((s) => s.slug);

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
