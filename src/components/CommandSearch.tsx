import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  ClipboardCheck,
  FlaskConical,
  Search,
  ShieldAlert,
  ShieldCheck,
  Ship,
  X,
} from 'lucide-react';
import { GUIDES } from '../data/guides';
import { PUBLIC_SUPPLIERS } from '../data/suppliers';
import {
  CERT_REGISTRY_META,
  detectIdentifier,
  getRegistrySlugForRecord,
  searchCertRegistry,
  searchCpscRecalls,
} from '../data/certRegistry';
import { searchTestingLabs, TESTING_LABS } from '../data/cnasLabs';
import { SITE_METRICS } from '../config/metrics';
import type { RoutePath } from './Navbar';

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string) => void;
}

const DUE_DILIGENCE_GUIDE_SLUGS = new Set([
  'verify-chinese-supplier-before-wiring-deposit',
  'alibaba-verified-supplier-limits-due-diligence',
  'five-china-supplier-red-flags-before-deposit',
  'verify-hong-kong-bank-account-china-proforma-invoice',
  'china-trading-company-vs-factory-how-to-tell',
  'verify-shenzhen-electronics-medical-oem-factory',
  'china-checkup-importyeti-vs-sinodossier',
  'spot-fake-chinese-ce-fda-fcc-test-report',
  'verify-eu-ce-nando-gpsr-china-supplier',
  'verify-australia-rcm-eess-china-electrical-supplier',
  'verify-uk-ukca-opss-china-supplier',
  'verify-brazil-anvisa-anatel-china-oem-factory',
  'verify-chinese-cnas-lab-report-iso-17025-scope',
]);

export const CommandSearch: React.FC<CommandSearchProps> = ({
  open,
  onClose,
  navigate,
  onVerifySupplier,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const dueDiligenceGuides = useMemo(
    () => GUIDES.filter((g) => DUE_DILIGENCE_GUIDE_SLUGS.has(g.slug)),
    []
  );

  const trimmed = query.trim();

  const results = useMemo(() => {
    const q = trimmed.toLowerCase();
    const detection = trimmed ? detectIdentifier(trimmed) : null;

    // 跨 4,874 实体（含 601 详情页）执行归一化模糊检索，兼容 ImportYeti / Alibaba 复制抬头
    const matchedEntities = q
      ? searchCertRegistry(trimmed, 6)
      : PUBLIC_SUPPLIERS.slice(0, 4).map((s) => ({
          n: s.canonical_name_en,
          c: s.city || '',
          p: s.province || '',
          m: s.target_markets,
          v: s.core_vertical,
          pt: s.name_pattern,
          b: s.compliance_badges
            .slice(0, 2)
            .map((b) => [b.region, b.body, b.reg_id, b.status, b.role] as [string, string, string, string, string]),
          s: s.slug,
        }));

    const matchedLabs = q ? searchTestingLabs(trimmed, 4) : [];
    const matchedRecalls = q.length >= 3 ? searchCpscRecalls(trimmed, 3) : [];
    const matchedGuides = dueDiligenceGuides.filter(
      (g) => !q || g.headline.toLowerCase().includes(q) || g.subheadline.toLowerCase().includes(q)
    );

    return { detection, matchedEntities, matchedLabs, matchedRecalls, matchedGuides };
  }, [trimmed, dueDiligenceGuides]);

  if (!open) return null;

  const goInternal = (path: RoutePath) => {
    navigate(path);
    onClose();
  };

  const triggerVerify = (name: string) => {
    onClose();
    if (onVerifySupplier) {
      onVerifySupplier(name);
    } else {
      navigate('/supplier-verification');
    }
  };

  const openImportYetiWithQuery = (name: string) => {
    onClose();
    const qs = name ? `?${new URLSearchParams({ supplier: name }).toString()}` : '';
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', `/tools/importyeti-check${qs}`);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    navigate('/tools/importyeti-check');
  };

  const hasAnyHit =
    results.matchedEntities.length > 0 ||
    results.matchedLabs.length > 0 ||
    results.matchedRecalls.length > 0 ||
    results.matchedGuides.length > 0;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xs flex items-start justify-center pt-[8vh] px-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-xl bg-popover border border-border overflow-hidden shadow-2xl">
        {/* Search Input Header */}
        <div className="flex items-center gap-2.5 px-4 h-12 border-b border-border">
          <Search className="w-4 h-4 text-primary shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${CERT_REGISTRY_META.totalEntities.toLocaleString()} entities, FDA 510(k) #, CNAS labs (SGS/LCS/NB 1282), CPSC recalls...`}
            className="flex-1 bg-transparent border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-muted-foreground hover:text-foreground cursor-pointer"
            aria-label="Close Search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Results */}
        <div className="max-h-[68vh] overflow-y-auto p-3 space-y-4">
          {!trimmed && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Quick Verification Tools
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                <button
                  onClick={() => goInternal('/tools/importyeti-check')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-ring text-left cursor-pointer"
                >
                  <Ship className="w-3.5 h-3.5 text-primary mb-1" />
                  <div className="text-xs font-medium text-foreground">ImportYeti Blind-Spot</div>
                </button>
                <button
                  onClick={() => goInternal('/labs')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-trend-green mb-1" />
                  <div className="text-xs font-medium text-foreground">
                    CNAS Lab Directory ({TESTING_LABS.length})
                  </div>
                </button>
                <button
                  onClick={() => goInternal('/tools/cert-check')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-primary mb-1" />
                  <div className="text-xs font-medium text-foreground">Free Cert Check</div>
                </button>
                <button
                  onClick={() => goInternal('/suppliers')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5 text-info mb-1" />
                  <div className="text-xs font-medium text-foreground">
                    {SITE_METRICS.publishedProfilesFormatted} Exporter Records
                  </div>
                </button>
                <button
                  onClick={() => goInternal('/tools/supplier-risk-check')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-muted-foreground mb-1" />
                  <div className="text-xs font-medium text-foreground">60s Risk Check</div>
                </button>
                <button
                  onClick={() => goInternal('/supplier-verification')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-trend-green mb-1" />
                  <div className="text-xs font-medium text-foreground">Order Report ($99/$299)</div>
                </button>
              </div>
            </div>
          )}

          {/* Auto-detected Regulatory Identifier Banner */}
          {trimmed && results.detection && results.detection.kind !== 'keyword' && (
            <div className="p-3 rounded-lg bg-card border border-ring/60 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div>
                <div className="font-semibold text-foreground">
                  Detected: {results.detection.label}{' '}
                  <span className="font-mono text-primary">({results.detection.normalized})</span>
                </div>
                <div className="text-[11px] text-secondary-foreground mt-0.5">
                  {results.detection.summary}
                </div>
              </div>
              <button
                onClick={() => goInternal('/tools/cert-check')}
                className="h-7 px-2.5 rounded bg-primary text-primary-foreground text-[11px] font-medium shrink-0 cursor-pointer btn-primary-peach"
              >
                Open Cert Check →
              </button>
            </div>
          )}

          {/* Testing Labs & EU Notified Bodies */}
          {results.matchedLabs.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                CNAS Labs &amp; EU Notified Bodies ({results.matchedLabs.length})
              </div>
              <div className="space-y-0.5">
                {results.matchedLabs.map((lab) => (
                  <button
                    key={lab.slug}
                    onClick={() => goInternal(`/labs/${lab.slug}` as RoutePath)}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-foreground flex items-center gap-1.5 truncate">
                        <FlaskConical className="w-3.5 h-3.5 text-trend-green shrink-0" />
                        <span className="truncate">{lab.name}</span>
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate">
                        {lab.categoryLabel} · {lab.typicalStandards.slice(0, 3).join(' · ')}
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-primary shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Cross-Registry Exporters (4,874 Entities) */}
          {results.matchedEntities.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {trimmed
                  ? `Matching Official Filings (${results.matchedEntities.length} of ${CERT_REGISTRY_META.totalEntities.toLocaleString()} Entities)`
                  : 'Sample Public Exporters (US/EU/BR Registries)'}
              </div>
              <div className="space-y-0.5">
                {results.matchedEntities.map((s, idx) => {
                  const entitySlug = getRegistrySlugForRecord(s);
                  return (
                    <div
                      key={`${s.n}-${idx}`}
                      className="w-full px-2.5 py-2 rounded-md hover:bg-accent flex items-center justify-between gap-2"
                    >
                      <button
                        onClick={() => goInternal(`/suppliers/${entitySlug}` as RoutePath)}
                        className="min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <div className="text-xs font-medium text-foreground truncate">{s.n}</div>
                        <div className="text-[11px] text-muted-foreground truncate">
                          {s.c ? `${s.c}, China` : 'China'} · {s.m.join(' / ')} ·{' '}
                          {s.b
                            .slice(0, 2)
                            .map((b) => `${b[1]} ${b[2]}`)
                            .join(', ')}
                        </div>
                      </button>
                      <button
                        onClick={() => goInternal(`/suppliers/${entitySlug}` as RoutePath)}
                        className="px-2 py-1 rounded border border-border bg-card text-[10.5px] text-foreground hover:border-ring shrink-0 cursor-pointer"
                      >
                        Snapshot
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* U.S. CPSC China-Origin Recall Alerts */}
          {results.matchedRecalls.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-warning">
                U.S. CPSC China-Origin Recall Matches ({results.matchedRecalls.length})
              </div>
              <div className="space-y-1">
                {results.matchedRecalls.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => goInternal(`/recalls/${r.id}` as RoutePath)}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent flex items-center justify-between gap-2 text-left cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-foreground flex items-center gap-1.5 truncate">
                        <ShieldAlert className="w-3.5 h-3.5 text-warning shrink-0" />
                        <span className="truncate">{r.t}</span>
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate">
                        CPSC #{r.id} · {r.d}
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-primary shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Due-Diligence Guides */}
          {results.matchedGuides.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Pre-Wire Due-Diligence Guides
              </div>
              <div className="space-y-0.5">
                {results.matchedGuides.slice(0, 4).map((g) => (
                  <button
                    key={g.slug}
                    onClick={() => goInternal(g.route)}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <BookOpen className="w-3.5 h-3.5 text-info shrink-0" />
                      <span className="text-xs font-medium text-foreground truncate">
                        {g.headline}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Unmatched Supplier -> Instant ImportYeti Blind-Spot Check or Report Order */}
          {trimmed && !hasAnyHit && (
            <div className="p-4 rounded-lg bg-card border border-ring/60 space-y-2.5">
              <div className="text-xs font-semibold text-foreground">
                No public US/EU/BR filing found for &ldquo;{trimmed}&rdquo;
              </div>
              <p className="text-[11px] text-secondary-foreground leading-relaxed">
                Most Chinese OEM factories and trading arms only appear in China’s domestic
                SAMR/GSXT registries. Run our instant ImportYeti/Alibaba shipper blind-spot check
                or order a standardized PDF report (100% refund if untraceable).
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => openImportYetiWithQuery(trimmed)}
                  className="h-8 px-3 rounded-md border border-ring bg-background hover:bg-accent text-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Ship className="w-3.5 h-3.5 text-primary" />
                  Run Blind-Spot Screener (Free)
                </button>
                <button
                  onClick={() => triggerVerify(trimmed)}
                  className="h-8 px-3.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
                >
                  Verify &ldquo;{trimmed}&rdquo; ($99 / $299)
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2 border-t border-border bg-card flex items-center justify-between text-[11px] text-muted-foreground">
          <span>
            Searches {CERT_REGISTRY_META.totalEntities.toLocaleString()} entities ·{' '}
            {TESTING_LABS.length} labs · CPSC recalls (⌘K)
          </span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
