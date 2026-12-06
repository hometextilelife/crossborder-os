import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Cpu,
  Database,
  Download,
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
  VERTICAL_LABELS,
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
  const [marketFilter, setMarketFilter] = useState<'ALL' | 'MULTI' | 'US' | 'EU' | 'BR'>('ALL');
  const [verticalFilter, setVerticalFilter] = useState<'ALL' | 'medical_beauty' | 'electronics_iot'>('ALL');
  const [patternFilter, setPatternFilter] = useState<
    'ALL' | 'trading_indicative' | 'manufacturing_indicative' | 'mixed'
  >('ALL');
  const [clusterFilter, setClusterFilter] = useState<string>('ALL');
  const [visibleCount, setVisibleCount] = useState(36);

  const crossMarketTotal = useMemo(
    () => PUBLIC_SUPPLIERS.filter((s) => s.cross_market_score >= 2).length,
    []
  );
  const euTotal = useMemo(
    () => PUBLIC_SUPPLIERS.filter((s) => s.target_markets.includes('EU')).length,
    []
  );
  const electronicsTotal = useMemo(
    () => PUBLIC_SUPPLIERS.filter((s) => s.core_vertical === 'electronics_iot').length,
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLIC_SUPPLIERS.filter((s) => {
      if (marketFilter === 'MULTI' && s.cross_market_score < 2) return false;
      if (marketFilter === 'US' && !s.target_markets.includes('US')) return false;
      if (marketFilter === 'EU' && !s.target_markets.includes('EU')) return false;
      if (marketFilter === 'BR' && !s.target_markets.includes('BR')) return false;
      if (verticalFilter !== 'ALL' && s.core_vertical !== verticalFilter) return false;
      if (patternFilter !== 'ALL' && s.name_pattern !== patternFilter) return false;
      if (clusterFilter !== 'ALL' && s.industrial_cluster_slug !== clusterFilter) return false;
      if (!q) return true;
      return (
        s.canonical_name_en.toLowerCase().includes(q) ||
        s.aliases.some((a) => a.toLowerCase().includes(q)) ||
        (s.city || '').toLowerCase().includes(q) ||
        (s.industrial_cluster_name || '').toLowerCase().includes(q) ||
        s.primary_categories.some((c) => c.toLowerCase().includes(q)) ||
        s.data_sources.some((src) => src.toLowerCase().includes(q))
      );
    });
  }, [query, marketFilter, verticalFilter, patternFilter, clusterFilter]);

  const shown = filtered.slice(0, visibleCount);
  const isEs = locale === 'es';

  return (
    <div className="bg-background text-foreground">
      {/* HERO — Balanced 12-Col Layout */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] font-mono text-secondary-foreground mb-4">
                <Database className="w-3.5 h-3.5 text-primary" />
                <span>
                  {SUPPLIER_DB_META.publishedCount} Exporter Records (from{' '}
                  {SUPPLIER_DB_META.totalIndexedRaw.toLocaleString()}-Company Index)
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-trend-green">Synced {SUPPLIER_DB_META.generatedAt}</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-foreground">
                {isEs
                  ? 'Directorio Público de Fabricantes de China (EE. UU. · Unión Europea · Brasil)'
                  : 'Public China Exporter & Manufacturer Directory (US · EU · South America)'}
              </h1>

              <p className="mt-4 text-sm sm:text-base text-secondary-foreground leading-relaxed max-w-2xl">
                {isEs
                  ? 'Explora fabricantes chinos en registros oficiales de EE. UU. (openFDA), Unión Europea (EUDAMED) y Brasil (ANVISA + ANATEL electrónica y solar). Verifica el registro empresarial chino real antes de transferir tu depósito.'
                  : 'Search Chinese medical, beauty-tech, smart electronics, IoT, and solar inverter manufacturers registered across US openFDA, European Commission EUDAMED, and Brazil ANVISA/ANATEL public databases—then order a standardized $299 China Supplier Registry & PI Verification Dossier before wiring a deposit.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/supplier-verification')}
                  className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-opacity cursor-pointer btn-primary-peach"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Order Registry Dossier ($299)
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="/downloads/SinoDossier-Sample-Medical-Device-OEM-Redacted.pdf"
                  download
                  className="h-10 px-4 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-xs sm:text-sm font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-4 h-4 text-primary" />
                  Medical OEM Sample (3p PDF)
                </a>
              </div>
            </div>

            {/* Right 5 cols: 2x2 KPI Summary Card */}
            <aside className="lg:col-span-5 rounded-xl border border-border bg-card/95 p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-border pb-2.5 text-[11px] font-mono">
                <span className="uppercase tracking-wider font-semibold text-foreground">
                  Official Open-Data Index
                </span>
                <span className="text-trend-green">B2B ENTITIES ONLY</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-lg border border-border bg-background/80 p-3">
                  <div className="text-[11px] text-muted-foreground">Exporter Records</div>
                  <div className="mt-0.5 text-xl font-semibold font-mono text-foreground">
                    {SUPPLIER_DB_META.publishedCount}
                  </div>
                  <div className="text-[10.5px] text-muted-foreground">
                    {SUPPLIER_DB_META.totalIndexedRaw.toLocaleString()} companies indexed
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-background/80 p-3">
                  <div className="text-[11px] text-muted-foreground">Cross-Source Match</div>
                  <div className="mt-0.5 text-xl font-semibold font-mono text-trend-green">
                    {crossMarketTotal}
                  </div>
                  <div className="text-[10.5px] text-muted-foreground">2–3 overseas registries</div>
                </div>
                <div className="rounded-lg border border-border bg-background/80 p-3">
                  <div className="text-[11px] text-muted-foreground">EU EUDAMED</div>
                  <div className="mt-0.5 text-xl font-semibold font-mono text-info">{euTotal}</div>
                  <div className="text-[10.5px] text-muted-foreground">EU SRN actors</div>
                </div>
                <div className="rounded-lg border border-border bg-background/80 p-3">
                  <div className="text-[11px] text-muted-foreground">Electronics &amp; Solar</div>
                  <div className="mt-0.5 text-xl font-semibold font-mono text-primary">
                    {electronicsTotal}
                  </div>
                  <div className="text-[10.5px] text-muted-foreground">ANATEL certified</div>
                </div>
              </div>
            </aside>
          </div>

          {/* Explicit Verification Tier Scale (Registration != Due Diligence) */}
          <div className="mt-8 rounded-lg border border-border bg-card/70 px-4 py-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
            <span className="font-semibold text-foreground">Verification Levels:</span>
            <span className="px-2 py-0.5 rounded-sm bg-card border border-border text-foreground font-mono text-[11px]">
              1. Registered (Directory)
            </span>
            <span>→</span>
            <span className="px-2 py-0.5 rounded-sm bg-card border border-border text-foreground font-mono text-[11px]">
              2. Cross-Source Match
            </span>
            <span>→</span>
            <span className="px-2 py-0.5 rounded-sm bg-card border border-border text-secondary-foreground font-mono text-[11px]">
              3. China Registry Reviewed
            </span>
            <span>→</span>
            <span className="px-2 py-0.5 rounded-sm bg-card border border-border text-secondary-foreground font-mono text-[11px]">
              4. Ownership Reviewed
            </span>
            <span>→</span>
            <span className="px-2 py-0.5 rounded-sm bg-primary/15 border border-ring text-primary font-mono text-[11px]">
              5. Dossier Verified ($299)
            </span>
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
          {INDUSTRIAL_CLUSTERS.slice(0, 9).map((c) => (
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
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(36);
              }}
              placeholder="Search supplier, city, or product (e.g. Sungrow, Mindray, Solar)..."
              className="w-full h-10 pl-9 pr-3 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring"
            />
          </div>

          <div className="md:col-span-2">
            <select
              value={marketFilter}
              onChange={(e) => {
                setMarketFilter(e.target.value as 'ALL' | 'MULTI' | 'US' | 'EU' | 'BR');
                setVisibleCount(36);
              }}
              aria-label="Filter by target market"
              className="w-full h-10 px-3 rounded-md border border-border bg-background text-xs text-foreground focus:outline-none focus:border-ring"
            >
              <option value="ALL">All Markets (US/EU/BR)</option>
              <option value="MULTI">Cross-Source Match ({crossMarketTotal})</option>
              <option value="US">US · openFDA</option>
              <option value="EU">EU · EUDAMED</option>
              <option value="BR">BR · ANVISA / ANATEL</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <select
              value={verticalFilter}
              onChange={(e) => {
                setVerticalFilter(e.target.value as 'ALL' | 'medical_beauty' | 'electronics_iot');
                setVisibleCount(36);
              }}
              aria-label="Filter by core vertical"
              className="w-full h-10 px-3 rounded-md border border-border bg-background text-xs text-foreground focus:outline-none focus:border-ring"
            >
              <option value="ALL">All Core Verticals</option>
              <option value="medical_beauty">Medical &amp; Beauty Devices</option>
              <option value="electronics_iot">Electronics, IoT &amp; Solar</option>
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

          <div className="md:col-span-2">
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

        {/* B2B Public Registry Boundary Notice (Not a Lead List) */}
        <div className="mt-5 rounded-lg border border-border bg-card/60 px-4 py-3 text-xs text-secondary-foreground leading-relaxed flex items-start gap-2.5">
          <Lock className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
          <p>
            <strong className="text-foreground">B2B Public Registry Index Only (Not a Lead List):</strong>{' '}
            This directory contains publicly disclosed overseas regulatory registrations for corporate
            entities only. It contains <strong className="text-foreground">zero personal contact
            details, phone numbers, email addresses, or individual profiles</strong>, is not a
            data-enrichment or bulk CSV export product, and may not be used for sales prospecting or
            personal background checks.
          </p>
        </div>

        {/* TOOLBAR */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-muted-foreground">
            Showing <strong className="text-foreground">{shown.length}</strong> of{' '}
            <strong className="text-foreground">{filtered.length}</strong> matched public corporate
            records
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/tools/importyeti-check"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  navigate('/tools/importyeti-check');
                }
              }}
              className="h-8 px-3 rounded-md border border-border bg-card hover:border-ring text-foreground text-xs font-medium inline-flex items-center gap-1.5"
            >
              ImportYeti / Alibaba Blind-Spot Check
            </a>
            <button
              onClick={() => onVerifySupplier(query.trim())}
              className="h-8 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 btn-primary-peach cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Order $299 Registry Dossier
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
              Many Chinese trading companies and export subsidiaries do not appear directly in US
              FDA, EU EUDAMED, or Brazil ANATEL/ANVISA records. Submit the company name for a free
              Chinese domestic registry traceability check first.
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
              const authorities = Array.from(
                new Set(s.compliance_badges.map((b) => b.body).filter(Boolean))
              );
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
                        {s.cross_market_score >= 3 ? (
                          <span className="px-2 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/35 text-[11px] font-semibold text-trend-green">
                            3-Region Cross-Source Match
                          </span>
                        ) : s.cross_market_score === 2 ? (
                          <span className="px-2 py-0.5 rounded-sm bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-medium text-trend-green">
                            2-Region Match
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-sm bg-secondary border border-border text-[11px] font-medium text-secondary-foreground">
                            Registered
                          </span>
                        )}
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-sm border text-[10px] font-medium ${badge.className}`}
                      >
                        {badge.label}
                      </span>
                    </div>

                    <h2 className="mt-3 text-base font-semibold text-foreground group-hover:text-primary transition-colors leading-snug">
                      {s.canonical_name_en}
                    </h2>

                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1 text-secondary-foreground font-medium">
                        {s.core_vertical === 'electronics_iot' ? (
                          <Cpu className="w-3 h-3 text-primary" />
                        ) : null}
                        {VERTICAL_LABELS[s.core_vertical] || 'Export Manufacturing'}
                      </span>
                      <span>·</span>
                      <span className="font-mono text-[11px]">{authorities.join(' + ')}</span>
                    </div>

                    <div className="mt-2.5 text-xs text-amber-300/90 bg-amber-500/10 border border-amber-500/25 rounded px-2.5 py-1.5">
                      Registered in {s.target_markets.join('/')} public database ·{' '}
                      <strong className="font-medium text-foreground">
                        Mainland China registry not yet reviewed
                      </strong>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5 truncate">
                      <Building2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        {s.city ? `${s.city}, ${s.province || 'China'}` : 'China (Public Filing)'} ·
                        Sync {SUPPLIER_DB_META.generatedAt}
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
              Compiled strictly from official open-data registries: US openFDA Device Registrations,
              European Commission EUDAMED SANTE DataLake, Brazil ANVISA Health Registry, and Brazil
              ANATEL Certified Electronics &amp; Solar Registry. Domestic Chinese corporate credit
              and court checks are performed on-demand per $299 client verification order.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
