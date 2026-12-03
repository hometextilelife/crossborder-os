import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Database,
  Globe2,
  Lock,
  MapPin,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  INDUSTRIAL_CLUSTERS,
  MARKET_SHORT,
  PUBLIC_SUPPLIERS,
  SUPPLIER_DB_META,
  type PublicSupplier,
} from '../data/suppliers';
import { useI18n } from '../i18n/I18nContext';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface SuppliersDirectoryPageProps {
  navigate: (path: RoutePath) => void;
  onVerifySupplier: (supplierName: string) => void;
}

const PATTERN_BADGE: Record<
  PublicSupplier['name_pattern'],
  { label: string; className: string }
> = {
  manufacturing_indicative: {
    label: 'Mfg Terminology',
    className: 'bg-emerald-500/10 text-trend-green border-emerald-500/30',
  },
  trading_indicative: {
    label: 'Trading / Export Arm',
    className: 'bg-amber-500/10 text-warning border-amber-500/30',
  },
  mixed: {
    label: 'Verify Scope',
    className: 'bg-accent text-muted-foreground border-border',
  },
};

export const SuppliersDirectoryPage: React.FC<SuppliersDirectoryPageProps> = ({
  navigate,
  onVerifySupplier,
}) => {
  const { locale } = useI18n();
  const [query, setQuery] = useState('');
  const [marketFilter, setMarketFilter] = useState<'ALL' | 'MULTI' | 'US' | 'BR'>('ALL');
  const [patternFilter, setPatternFilter] = useState<
    'ALL' | 'trading_indicative' | 'manufacturing_indicative' | 'mixed'
  >('ALL');
  const [clusterFilter, setClusterFilter] = useState<string>('ALL');
  const [visibleCount, setVisibleCount] = useState(36);

  const crossMarketTotal = useMemo(
    () => PUBLIC_SUPPLIERS.filter((s) => s.cross_market_score >= 2).length,
    []
  );
  const tradingTotal = useMemo(
    () => PUBLIC_SUPPLIERS.filter((s) => s.name_pattern === 'trading_indicative').length,
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLIC_SUPPLIERS.filter((s) => {
      if (marketFilter === 'MULTI' && s.cross_market_score < 2) return false;
      if (marketFilter === 'US' && !s.target_markets.includes('US')) return false;
      if (marketFilter === 'BR' && !s.target_markets.includes('BR')) return false;
      if (patternFilter !== 'ALL' && s.name_pattern !== patternFilter) return false;
      if (clusterFilter !== 'ALL' && s.industrial_cluster_slug !== clusterFilter) return false;
      if (!q) return true;
      return (
        s.canonical_name_en.toLowerCase().includes(q) ||
        s.aliases.some((a) => a.toLowerCase().includes(q)) ||
        (s.city || '').toLowerCase().includes(q) ||
        (s.industrial_cluster_name || '').toLowerCase().includes(q) ||
        s.primary_categories.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [query, marketFilter, patternFilter, clusterFilter]);

  const shown = filtered.slice(0, visibleCount);
  const isEs = locale === 'es';

  return (
    <div className="bg-background text-foreground">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-sm bg-card border border-border text-xs text-secondary-foreground mb-4">
              <Database className="w-3.5 h-3.5 text-primary" />
              <span>US · EU · South America Public Compliance Directory</span>
              <span className="text-muted-foreground">·</span>
              <span className="text-trend-green">Updated {SUPPLIER_DB_META.generatedAt}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.1] text-foreground">
              {isEs
                ? 'Directorio Público de Fabricantes y Exportadores de China (EE. UU. · Brasil · UE)'
                : 'Public China Exporter & Manufacturer Directory (US · Brazil · EU)'}
            </h1>

            <p className="mt-4 text-sm sm:text-base text-secondary-foreground leading-relaxed">
              {isEs
                ? 'Consulta registros públicos oficiales (US openFDA y ANVISA de Brasil), detecta estructuras de trading y solicita verificación profunda del registro empresarial chino antes de enviar tu depósito.'
                : 'Search Chinese manufacturers registered in official US openFDA and Brazil ANVISA public databases. Inspect cross-market footprints for free, then run a $299 human-verified domestic Chinese registry & parent-plant check before wiring your deposit.'}
            </p>
          </div>

          {/* KPI STRIP */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-lg border border-border bg-card/80 p-4">
              <div className="text-xs text-muted-foreground">Published Public Profiles</div>
              <div className="mt-1 text-2xl font-semibold font-mono text-foreground">
                {SUPPLIER_DB_META.publishedCount}
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                From {SUPPLIER_DB_META.totalIndexedRaw} merged official records
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card/80 p-4">
              <div className="text-xs text-muted-foreground">Cross-Market (US + Brazil)</div>
              <div className="mt-1 text-2xl font-semibold font-mono text-trend-green">
                {crossMarketTotal}
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                Dual-registered active factories
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card/80 p-4">
              <div className="text-xs text-muted-foreground">Trading-Pattern Entities</div>
              <div className="mt-1 text-2xl font-semibold font-mono text-warning">
                {tradingTotal}
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                Structure B/C check recommended
              </div>
            </div>
            <div className="rounded-lg border border-border bg-card/80 p-4">
              <div className="text-xs text-muted-foreground">Mapped China Clusters</div>
              <div className="mt-1 text-2xl font-semibold font-mono text-foreground">
                {INDUSTRIAL_CLUSTERS.length}
              </div>
              <div className="mt-0.5 text-[11px] text-muted-foreground">
                Shenzhen · Suzhou · Hangzhou · Ningbo
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLUSTERS QUICK CHIPS */}
      <section className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-8">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Browse by China Industrial Cluster
          </h2>
          <span className="text-xs text-muted-foreground">
            Click a cluster to inspect local Structure A/B/C notes
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {INDUSTRIAL_CLUSTERS.slice(0, 8).map((c) => (
            <a
              key={c.slug}
              href={`/clusters/${c.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/clusters/${c.slug}` as RoutePath);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-card hover:border-ring hover:bg-accent text-xs text-foreground transition-colors"
            >
              <MapPin className="w-3 h-3 text-primary" />
              <span>{c.city}</span>
              <span className="font-mono text-[11px] text-muted-foreground">({c.count})</span>
            </a>
          ))}
        </div>
      </section>

      {/* SEARCH & FILTERS */}
      <section className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8">
        <div className="rounded-xl border border-border bg-card p-4 grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(36);
              }}
              placeholder="Search supplier name, city, or product (e.g. Mindray, Shenzhen, Monitor)..."
              className="w-full h-10 pl-9 pr-3 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={marketFilter}
              onChange={(e) => {
                setMarketFilter(e.target.value as 'ALL' | 'MULTI' | 'US' | 'BR');
                setVisibleCount(36);
              }}
              aria-label="Filter by target market"
              className="w-full h-10 px-3 rounded-md border border-border bg-background text-xs text-foreground focus:outline-none focus:border-ring"
            >
              <option value="ALL">All Markets (US + BR)</option>
              <option value="MULTI">US + Brazil Dual (13)</option>
              <option value="US">🇺🇸 US FDA Only/All</option>
              <option value="BR">🇧🇷 Brazil ANVISA</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={patternFilter}
              onChange={(e) => {
                setPatternFilter(
                  e.target.value as
                    | 'ALL'
                    | 'trading_indicative'
                    | 'manufacturing_indicative'
                    | 'mixed'
                );
                setVisibleCount(36);
              }}
              aria-label="Filter by entity naming pattern"
              className="w-full h-10 px-3 rounded-md border border-border bg-background text-xs text-foreground focus:outline-none focus:border-ring"
            >
              <option value="ALL">All Entity Signals</option>
              <option value="manufacturing_indicative">Manufacturing Terms</option>
              <option value="trading_indicative">Trading / Export Arm</option>
              <option value="mixed">Mixed / Unverified</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={clusterFilter}
              onChange={(e) => {
                setClusterFilter(e.target.value);
                setVisibleCount(36);
              }}
              aria-label="Filter by China industrial cluster"
              className="w-full h-10 px-3 rounded-md border border-border bg-background text-xs text-foreground focus:outline-none focus:border-ring"
            >
              <option value="ALL">All China Clusters</option>
              {INDUSTRIAL_CLUSTERS.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.city} ({c.count})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* TOOLBAR */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-muted-foreground">
            Showing <strong className="text-foreground">{shown.length}</strong> of{' '}
            <strong className="text-foreground">{filtered.length}</strong> matched public records
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                trackEvent('directory_export_cta_click', { matched_count: filtered.length });
                navigate('/supplier-verification');
              }}
              className="h-8 px-3 rounded-md border border-border bg-card hover:border-ring text-xs font-medium text-foreground inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5 text-warning" />
              Export Filtered CSV + Risk Alerts ($199/mo)
            </button>
            <button
              onClick={() => onVerifySupplier(query.trim())}
              className="h-8 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 btn-primary-peach cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Supplier Not Listed? Verify Any China Entity ($299)
            </button>
          </div>
        </div>

        {/* RESULTS GRID */}
        {shown.length === 0 ? (
          <div className="mt-6 rounded-xl border border-border bg-card p-10 text-center">
            <ShieldAlert className="w-8 h-8 text-warning mx-auto mb-3" />
            <h3 className="text-base font-semibold text-foreground">
              No public overseas registration matched “{query}”
            </h3>
            <p className="mt-1.5 text-sm text-secondary-foreground max-w-lg mx-auto">
              Many Chinese trading companies and newly formed export subsidiaries do not appear in
              US FDA or Brazil ANVISA records. Submit the company name for a free Chinese domestic
              registry traceability check first.
            </p>
            <button
              onClick={() => onVerifySupplier(query.trim())}
              className="mt-5 h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-medium inline-flex items-center gap-2 btn-primary-peach cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Request Free Chinese Registry Traceability Check
            </button>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {shown.map((s) => {
              const badge = PATTERN_BADGE[s.name_pattern] || PATTERN_BADGE.mixed;
              return (
                <a
                  key={s.slug}
                  href={`/suppliers/${s.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/suppliers/${s.slug}` as RoutePath);
                  }}
                  className="group rounded-xl border border-border bg-card hover:border-ring p-5 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {s.target_markets.map((m) => (
                          <span
                            key={m}
                            className="px-2 py-0.5 rounded-sm bg-accent border border-border text-[11px] font-medium text-foreground"
                          >
                            {MARKET_SHORT[m] || m}
                          </span>
                        ))}
                        {s.cross_market_score >= 2 && (
                          <span className="px-2 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-semibold text-trend-green">
                            Multi-Region
                          </span>
                        )}
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-sm border text-[10px] font-medium ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <h2 className="mt-3 text-sm sm:text-base font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                      {s.canonical_name_en}
                    </h2>

                    <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">
                      {s.primary_categories.slice(0, 3).join(' · ')}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {s.city ? `${s.city}, ${s.province || 'China'}` : 'China (Public Filing)'}
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-foreground font-medium shrink-0 group-hover:text-primary">
                      Inspect Record
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        )}

        {visibleCount < filtered.length && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 36)}
              className="h-10 px-6 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-sm font-medium text-foreground cursor-pointer transition-colors"
            >
              Load More Public Records ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}

        {/* METHODOLOGY FOOTER NOTE */}
        <div className="mt-12 rounded-xl border border-border bg-card/50 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Globe2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div className="text-xs text-secondary-foreground leading-relaxed">
              <strong className="text-foreground">100% Legal Public Government Sources:</strong>{' '}
              Compiled strictly from official open-data registries (US FDA Device Registrations &amp;
              Brazil ANVISA Health Products Registry). EU EUDAMED &amp; Brazil ANATEL datasets are
              merged continuously. Domestic Chinese corporate credit and court checks are performed
              on-demand per client verification order.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
