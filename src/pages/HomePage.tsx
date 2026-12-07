import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  Download,
  FileBadge2,
  FileSearch,
  FileText,
  FolderArchive,
  GitBranch,
  Landmark,
  Languages,
  Lock,
  Receipt,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { DAILY_GUIDES, GUIDES } from '../data/guides';
import {
  CERT_REGISTRY_META,
  getRegistrySlugForRecord,
  searchCertRegistry,
} from '../data/certRegistry';
import { CREEM_CONFIG, DIGITAL_REPORT_CATALOG, getCreemCheckoutUrl } from '../config/checkout';
import { SITE_SLA } from '../config/metrics';
import { EvidenceShowcase } from '../components/EvidenceShowcase';
import { VerificationMatrix } from '../components/VerificationMatrix';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';
import type { VerificationPlanId } from './SupplierVerificationPage';

interface HomePageProps {
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string, plan?: VerificationPlanId) => void;
}

const SAMPLE_SEARCH_CHIPS = ['K263868', '3006787036', 'CN-MF-000022768', 'Mindray', 'Shenzhen'];

export const HomePage: React.FC<HomePageProps> = ({ navigate, onVerifySupplier }) => {
  const [lookupQuery, setLookupQuery] = useState('');

  const coreGuideSlugs = new Set([
    'spot-fake-chinese-ce-fda-fcc-test-report',
    'verify-chinese-supplier-before-wiring-deposit',
    'alibaba-verified-supplier-limits-due-diligence',
    'five-china-supplier-red-flags-before-deposit',
    'verify-hong-kong-bank-account-china-proforma-invoice',
    'china-trading-company-vs-factory-how-to-tell',
    'verify-shenzhen-electronics-medical-oem-factory',
    'china-checkup-importyeti-vs-sinodossier',
    'verify-eu-ce-nando-gpsr-china-supplier',
    'verify-australia-rcm-eess-china-electrical-supplier',
    'verify-uk-ukca-opss-china-supplier',
    'verify-brazil-anvisa-anatel-china-oem-factory',
    'verify-chinese-cnas-lab-report-iso-17025-scope',
  ]);
  const dailySlugSet = new Set(DAILY_GUIDES.map((g) => g.slug));
  const allDueDiligenceGuides = GUIDES.filter(
    (g) => dailySlugSet.has(g.slug) || coreGuideSlugs.has(g.slug)
  );
  // 始终将最新每日数据简报置顶露出在首页（1 跳直达，大幅加速 Googlebot 自动发现与抓取）
  const pinnedCoreGuides = allDueDiligenceGuides.filter((g) =>
    [
      'spot-fake-chinese-ce-fda-fcc-test-report',
      'verify-hong-kong-bank-account-china-proforma-invoice',
      'china-trading-company-vs-factory-how-to-tell',
    ].includes(g.slug)
  );
  const featuredGuides = [...DAILY_GUIDES.slice(0, 2), ...pinnedCoreGuides].slice(0, 3);

  const trimmedQuery = lookupQuery.trim();

  const lookupMatches = useMemo(() => {
    if (!trimmedQuery) return [];
    return searchCertRegistry(trimmedQuery, 5);
  }, [trimmedQuery]);

  useEffect(() => {
    if (trimmedQuery.length < 3) return;
    const timer = window.setTimeout(() => {
      trackEvent('cert_check_search', {
        placement: 'home-hero-lookup',
        hit_count: lookupMatches.length,
        has_result: lookupMatches.length > 0,
      });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [trimmedQuery, lookupMatches.length]);

  const handleLinkClick = (path: RoutePath) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  const handleVerifyWithName = (
    name: string,
    placement: string,
    plan?: VerificationPlanId
  ) => {
    trackEvent('verification_cta_click', { placement, plan: plan || 'default' });
    if (onVerifySupplier) {
      onVerifySupplier(name, plan);
    } else {
      navigate('/supplier-verification');
    }
  };

  return (
    <div className="bg-background text-foreground">
      {/* Institutional Desk Status Bar */}
      <div className="border-b border-border bg-card/70">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[11px] text-secondary-foreground">
          <span className="inline-flex items-center gap-2 font-mono tracking-tight">
            <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
            <strong className="text-foreground font-semibold">COMPLIANCE DESK ACTIVE</strong>
            <span className="text-muted-foreground hidden sm:inline">·</span>
            <span className="hidden sm:inline">
              24 Business-Hour Cert Report ($99) · 48–72 Business-Hour Registry Dossier ($299) ·
              100% Refund Guarantee if Untraceable
            </span>
          </span>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-muted-foreground">
              Mutual NDA · 30-Day Document Purge
            </span>
            <a
              href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
              download
              className="text-foreground hover:text-primary font-medium inline-flex items-center gap-1 transition-colors"
            >
              Sample Dossier (PDF)
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Institutional Left-Aligned 2-Column Hero (Audit-Firm Editorial Layout) */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 7 cols: Value Prop + Live Lookup + Primary CTA */}
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-sm bg-secondary border border-border text-secondary-foreground text-[11px] font-mono uppercase tracking-wider mb-5">
                <ShieldCheck className="w-3.5 h-3.5 text-trend-green" />
                <span className="text-foreground font-semibold">100% Buyer-Funded</span>
                <span className="text-muted-foreground">·</span>
                <span>Zero Factory Commissions</span>
                <span className="text-muted-foreground">·</span>
                <span>Standardized B2B PDF Reports</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-foreground tracking-[-0.025em] leading-[1.1]">
                Verify the Real Factory{' '}
                <span className="text-primary">Before You Wire Your Deposit.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-secondary-foreground leading-relaxed max-w-2xl">
                Fixed-scope, standardized B2B PDF verification reports for Chinese suppliers.
                Verify CNAS, CE, FDA &amp; UL test reports in{' '}
                <strong>{SITE_SLA.certReport} ($99)</strong>, or order a complete parent-plant
                registry, 3-year court &amp; Hong Kong PI dossier in{' '}
                <strong>{SITE_SLA.fullDossier} ($299)</strong>.
              </p>

              {/* INSTANT CROSS-REGISTRY LOOKUP HOOK */}
              <div className="mt-6 max-w-2xl text-left">
                <div className="rounded-lg border border-ring/80 bg-card p-1.5 shadow-sm">
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1 flex items-center">
                      <Search className="w-4 h-4 text-primary ml-3 shrink-0" />
                      <input
                        type="text"
                        value={lookupQuery}
                        onChange={(e) => setLookupQuery(e.target.value)}
                        placeholder="Supplier name, FDA 510(k) #, EUDAMED SRN, or city — e.g. K263868, Mindray..."
                        aria-label="Search Chinese supplier and certificate public records"
                        className="w-full h-10 px-3 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                      />
                      {lookupQuery && (
                        <button
                          type="button"
                          onClick={() => setLookupQuery('')}
                          aria-label="Clear search"
                          className="p-1.5 mr-1 text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (trimmedQuery) {
                          handleVerifyWithName(trimmedQuery, 'hero-lookup-primary-btn', 'cert-audit');
                        } else {
                          navigate('/tools/cert-check');
                        }
                      }}
                      className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-opacity cursor-pointer shrink-0 btn-primary-peach"
                    >
                      {trimmedQuery ? 'Audit Cert ($99)' : 'Free Lookup'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

              {/* Instant Live Results Panel */}
              {trimmedQuery && (
                <div className="mt-2 pt-2 border-t border-border px-1 pb-1">
                  {lookupMatches.length > 0 ? (
                    <div className="space-y-1.5">
                      <div className="px-2 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>
                          Matched across {CERT_REGISTRY_META.totalEntities.toLocaleString()} entities
                          ({CERT_REGISTRY_META.totalRegistrations.toLocaleString()} US/EU/BR filings):
                        </span>
                        <button
                          type="button"
                          onClick={() => navigate('/tools/cert-check')}
                          className="text-primary hover:underline cursor-pointer"
                        >
                          Open Cert Reality Check →
                        </button>
                      </div>
                      {lookupMatches.map((s, idx) => (
                        <div
                          key={`${s.n}-${idx}`}
                          className="p-2.5 rounded-lg bg-background/80 border border-border hover:border-ring flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors"
                        >
                          <div className="text-left min-w-0 flex-1">
                            <div className="text-xs font-semibold text-foreground truncate">
                              {s.n}
                            </div>
                            <div className="text-[11px] text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span>{s.c ? `${s.c}, China` : 'China'}</span>
                              <span>·</span>
                              <span className="text-trend-green font-mono text-[10.5px]">
                                {s.b
                                  .map((b) => `${b[1]} ${b[2]}`)
                                  .slice(0, 2)
                                  .join(' · ')}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {(() => {
                              const entitySlug = getRegistrySlugForRecord(s);
                              return (
                                <a
                                  href={`/suppliers/${entitySlug}`}
                                  onClick={(e) => {
                                    trackEvent('cert_check_profile_click', {
                                      supplier_slug: entitySlug,
                                      placement: 'home-hero-lookup',
                                    });
                                    handleLinkClick(`/suppliers/${entitySlug}` as RoutePath)(e);
                                  }}
                                  className="h-7 px-2.5 rounded border border-border bg-card hover:border-ring text-[11px] text-foreground inline-flex items-center cursor-pointer"
                                >
                                  Public File
                                </a>
                              );
                            })()}
                            <button
                              type="button"
                              onClick={() =>
                                handleVerifyWithName(s.n, 'hero-lookup-match-cert99', 'cert-audit')
                              }
                              className="h-7 px-2.5 rounded bg-primary text-primary-foreground text-[11px] font-medium cursor-pointer btn-primary-peach"
                            >
                              Cert Audit ($99)
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleVerifyWithName(
                                  s.n,
                                  'hero-lookup-match-verify299',
                                  'pilot-single'
                                )
                              }
                              className="h-7 px-2.5 rounded border border-emerald-500/40 bg-emerald-500/10 text-foreground text-[11px] font-medium cursor-pointer"
                            >
                              Full ($299)
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3.5 rounded-lg bg-background/90 border border-ring/60 space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-semibold text-foreground">
                            No US/EU/BR public registry filing found for &ldquo;
                            <span className="text-primary">{trimmedQuery}</span>&rdquo;
                          </div>
                          <p className="text-[11px] text-secondary-foreground mt-1 leading-relaxed">
                            Most CE, FCC, UL, RoHS, and UN38.3 certificates—and Chinese OEM
                            factories—only appear in China’s domestic CNAS/CNCA lab portals and
                            SAMR/GSXT registries. Order a fixed-fee{' '}
                            <strong className="text-foreground">
                              $99 Certificate Verification Report
                            </strong>{' '}
                            or{' '}
                            <strong className="text-foreground">
                              $299 Supplier Registry Dossier
                            </strong>{' '}
                            (100% full refund if untraceable), or request an optional free pre-order
                            traceability check.
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleVerifyWithName(
                              trimmedQuery,
                              'hero-lookup-unmatched-cert99',
                              'cert-audit'
                            )
                          }
                          className="h-8 px-3.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
                        >
                          <FileBadge2 className="w-3.5 h-3.5" />
                          Cert &amp; CNAS Report ($99)
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleVerifyWithName(
                              trimmedQuery,
                              'hero-lookup-unmatched-verify299',
                              'pilot-single'
                            )
                          }
                          className="h-8 px-3.5 rounded-md border border-border bg-card hover:border-ring text-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          <ShieldCheck className="w-3.5 h-3.5 text-trend-green" />
                          Registry &amp; PI Dossier ($299)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quick Example Chips + Scope Transparency */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] text-muted-foreground">
              <div className="flex flex-wrap items-center gap-1.5">
                <span>Try instant lookup:</span>
                {SAMPLE_SEARCH_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setLookupQuery(chip)}
                    className="px-2 py-0.5 rounded bg-card border border-border hover:border-ring hover:text-foreground text-[11px] transition-colors cursor-pointer font-mono"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <span>
                {CERT_REGISTRY_META.totalEntities.toLocaleString()} public exporter records indexed ·{' '}
                {CERT_REGISTRY_META.totalRegistrations.toLocaleString()} US/EU/BR filings
              </span>
            </div>
          </div>

              {/* Focused Primary Action Row */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={getCreemCheckoutUrl('cert-audit')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('verification_cta_click', {
                      placement: 'hero-primary-cert-report-99',
                      plan: 'cert-audit',
                    })
                  }
                  className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center gap-2 transition-opacity cursor-pointer btn-primary-peach"
                >
                  <FileBadge2 className="w-4 h-4" />
                  Buy $99 Cert Verification Report
                </a>
                <a
                  href={getCreemCheckoutUrl('pilot-single')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('verification_cta_click', {
                      placement: 'hero-secondary-full-299',
                      plan: 'pilot-single',
                    })
                  }
                  className="h-10 px-5 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-foreground text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-trend-green" />
                  Buy $299 Registry &amp; PI Dossier
                </a>
              </div>
              <p className="mt-2.5 text-xs text-muted-foreground">
                One-time digital PDF reports via Waffo Pancake. After checkout, submit your supplier, PI, or
                certificate ID at{' '}
                <a
                  href="/order-intake"
                  onClick={handleLinkClick('/order-intake')}
                  className="text-foreground underline hover:text-primary"
                >
                  Order Intake
                </a>
                . 100% full refund if untraceable.
              </p>

              {/* High-Intent Free Companion Links (ImportYeti Blind-Spot + CNAS Lab Directory) */}
              <div className="mt-3.5 pt-3 border-t border-border/70 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                <a
                  href="/tools/importyeti-check"
                  onClick={handleLinkClick('/tools/importyeti-check')}
                  className="text-secondary-foreground hover:text-primary inline-flex items-center gap-1 transition-colors"
                >
                  <span>Found a supplier on ImportYeti or Alibaba?</span>
                  <strong className="text-primary">Run Free Blind-Spot Check →</strong>
                </a>
                <span className="text-border hidden sm:inline">|</span>
                <a
                  href="/labs"
                  onClick={handleLinkClick('/labs')}
                  className="text-secondary-foreground hover:text-primary inline-flex items-center gap-1 transition-colors"
                >
                  <span>Check SGS / TÜV / LCS / CNAS Lab PDFs →</span>
                </a>
              </div>
            </div>

            {/* Right 5 cols: 4-Row Institutional Audit Spec Card (Answer-First) */}
            <aside
              aria-label="Verification scope and fee specification"
              className="lg:col-span-5 rounded-lg border border-border bg-card p-5 text-left"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-foreground">
                  Digital Report Specification
                </span>
                <span className="text-[11px] font-mono text-trend-green font-medium">
                  Fixed-Scope · B2B PDF
                </span>
              </div>

              <dl className="mt-3 divide-y divide-border text-xs">
                <div className="py-2.5 grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    Deliverables
                  </dt>
                  <dd className="col-span-8 text-foreground leading-relaxed">
                    Standardized digital report package: PDF report, timestamped official portal
                    captures (SHA-256 hashed), and bilingual EN/CN verification templates.
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    Turnaround
                  </dt>
                  <dd className="col-span-8 text-foreground leading-relaxed">
                    <strong>{SITE_SLA.certReport}</strong> ($99 Cert Report) ·{' '}
                    <strong>{SITE_SLA.fullDossier}</strong> ($299 Registry Dossier), measured from
                    complete Order Intake.
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    Fixed Price
                  </dt>
                  <dd className="col-span-8 text-foreground leading-relaxed">
                    <strong>$99</strong> {DIGITAL_REPORT_CATALOG['cert-audit'].name} ·{' '}
                    <strong>$299</strong> {DIGITAL_REPORT_CATALOG['pilot-single'].name} (one-time
                    USD, no subscription).
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    Guarantee
                  </dt>
                  <dd className="col-span-8 text-foreground leading-relaxed">
                    100% full refund if untraceable, unstarted within 14 days, or SLA is missed ·
                    Mutual NDA · 30-day automatic client file purge.
                  </dd>
                </div>
              </dl>

              <div className="mt-3.5 pt-3.5 border-t border-border flex flex-wrap items-center gap-2">
                <a
                  href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                  download
                  data-placement="home-hero-sample-download"
                  className="h-8 px-3 rounded-md border border-border bg-background hover:bg-accent text-foreground text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  5-Page Sample Dossier (PDF)
                </a>
                <a
                  href="/downloads/SinoDossier-Scope-and-Fee-Sheet.pdf"
                  download
                  data-placement="home-hero-scope-sheet-download"
                  className="h-8 px-3 rounded-md border border-border bg-background hover:bg-accent text-foreground text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-primary" />
                  1-Page Scope &amp; Fee Sheet (PDF)
                </a>
              </div>
            </aside>
          </div>

          {/* 4-Pillar Trust Bar */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-foreground">
                  24h Cert · 48–72h Dossier
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Business-hour SLA from Order Intake
                </div>
              </div>
            </div>
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <Scale className="w-4 h-4 text-info shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-foreground">
                  Strict Fact / Inference Split
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Confidence levels &amp; right-of-correction channel
                </div>
              </div>
            </div>
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-foreground">100% Refund Guarantee</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Full refund if untraceable or business-hour SLA is missed
                </div>
              </div>
            </div>
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <Receipt className="w-4 h-4 text-warning shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-foreground">
                  Mutual NDA &amp; Tax Invoice
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  30-day file auto-purge · expense-ready receipt
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICIAL PRIMARY SOURCES REFERENCED BAR (Institutional Authority Strip) */}
      <section className="border-b border-border bg-card/50">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="text-[10.5px] font-mono uppercase tracking-wider text-muted-foreground shrink-0">
              Primary Official Registries Referenced
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] font-mono text-secondary-foreground">
              <span className="px-2 py-0.5 rounded-sm border border-border bg-background/70">
                CHINA SAMR / GSXT
              </span>
              <span className="px-2 py-0.5 rounded-sm border border-border bg-background/70">
                CNAS (ISO 17025)
              </span>
              <span className="px-2 py-0.5 rounded-sm border border-border bg-background/70">
                ZXGKW COURTS
              </span>
              <span className="px-2 py-0.5 rounded-sm border border-border bg-background/70">
                HK ICRIS
              </span>
              <span className="px-2 py-0.5 rounded-sm border border-border bg-background/70">
                US FDA &amp; 510(k)
              </span>
              <span className="px-2 py-0.5 rounded-sm border border-border bg-background/70">
                EU EUDAMED &amp; NANDO
              </span>
              <span className="px-2 py-0.5 rounded-sm border border-border bg-background/70">
                BR ANVISA &amp; ANATEL
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* SECTION 1: VISUAL EVIDENCE SHOWCASE (GSXT Red-Box + Equity Penetration SVG) */}
        <EvidenceShowcase navigate={navigate} />

        {/* SECTION 1.5: FAKE CERTIFICATE & AMAZON ANTI-SUSPENSION RADAR SPOTLIGHT */}
        <section className="dir-card p-6 sm:p-8 border-border">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-secondary border border-border text-primary text-[11px] font-mono font-semibold uppercase tracking-wide">
                <FileBadge2 className="w-3.5 h-3.5" />
                Certificate Authenticity &amp; CNAS Lab Audit · 24h Turnaround
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Stop Amazon Delistings &amp; Customs Holds Caused by Fake Chinese CE, FDA, FCC &amp;
                UL Certificates.
              </h2>
              <p className="text-sm text-secondary-foreground leading-relaxed">
                Before shipping $50k of inventory, we cross-verify the PDF your factory sent against{' '}
                <strong className="text-foreground">
                  China’s CNAS / CMA lab accreditation registry, CNCA portals, SAMR ownership,
                  OpenFDA, FCC EAS, and EU EUDAMED
                </strong>
                —catching Photoshopped reports, unaccredited Shenzhen lab mills, borrowed OEM FDA
                numbers, and illegal transshipment origin mismatches.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/tools/cert-check')}
                  className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
                >
                  Run Free CE / FDA / FCC Reality Check
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleVerifyWithName('', 'home-cert-spotlight-99', 'cert-audit')}
                  className="h-9 px-4 rounded-md border border-border bg-background hover:border-ring text-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Order 24h Cert &amp; Lab Audit ($99)
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-lg border border-border bg-background/85 p-4 space-y-2.5 text-xs">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-mono font-semibold text-foreground">
                  CERTIFICATE AUDIT · RED FLAGS CAUGHT
                </span>
                <span className="px-2 py-0.5 rounded bg-primary/20 text-primary font-mono text-[10px]">
                  24H TURNAROUND
                </span>
              </div>
              <ul className="space-y-2 text-[11.5px] text-secondary-foreground">
                <li className="flex items-start gap-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">CNAS Lab Scope Mismatch:</strong> Lab exists
                    but lacks active ISO 17025 accreditation for UL 62368 / EN 71 / UN38.3.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Borrowed FDA / EUDAMED ID:</strong> Trading
                    broker forwards an unrelated Dongguan OEM’s registration number.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">EU GPSR &amp; Origin Laundering:</strong>{' '}
                    “Made in Vietnam” claim contradicted by mainland Chinese test report entities.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: PRE-WIRE PI & BENEFICIARY BANK ALIGNMENT SPOTLIGHT */}
        <section className="dir-card p-6 sm:p-8 border-border">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-secondary border border-border text-rose-400 text-[11px] font-mono font-semibold uppercase tracking-wide">
                <Landmark className="w-3.5 h-3.5" />
                Pre-Wire PI &amp; Offshore Beneficiary Alignment Check
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Stop the #1 Wire Fraud Trap: Mainland Factory on the Quote, Unrelated Offshore
                Account on the PI.
              </h2>
              <p className="text-sm text-secondary-foreground leading-relaxed">
                Before releasing a $10k–$200k deposit, we cross-check whether the beneficiary entity
                and jurisdiction on your Proforma Invoice align with the contracting Chinese
                factory—flagging unrelated Hong Kong shell companies, personal accounts, and BEC
                bank-switch patterns.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                <div className="p-3 rounded-md bg-background/70 border border-border space-y-1">
                  <div className="font-semibold text-trend-green flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5" /> What We Verify
                  </div>
                  <p className="text-secondary-foreground leading-relaxed">
                    PI beneficiary legal-name match against Chinese mainland &amp; Hong Kong CR
                    records, SWIFT jurisdiction alignment, and red-chop authorization wording.
                  </p>
                </div>
                <div className="p-3 rounded-md bg-background/70 border border-border space-y-1">
                  <div className="font-semibold text-rose-400 flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5" /> Red Flags Caught Early
                  </div>
                  <p className="text-secondary-foreground leading-relaxed">
                    Last-minute bank changes via email, unrelated HK trading beneficiaries with zero
                    shared directors, or personal bank accounts for corporate orders.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-lg border border-border bg-background/85 p-4 space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="font-mono font-semibold text-foreground">
                  PI BENEFICIARY CHECK · EXAMPLE
                </span>
                <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px]">
                  MISMATCH ALERT
                </span>
              </div>
              <div className="space-y-2 font-mono text-[11px]">
                <div className="p-2.5 rounded bg-card border border-border">
                  <div className="text-muted-foreground text-[10px]">QUOTED CONTRACT ENTITY</div>
                  <div className="text-foreground font-semibold mt-0.5">
                    Shenzhen [X] Precision Mfg. Co., Ltd.
                  </div>
                </div>
                <div className="p-2.5 rounded bg-rose-500/10 border border-dashed border-rose-500/70">
                  <div className="text-rose-300 text-[10px]">PI BENEFICIARY (FLAGGED)</div>
                  <div className="text-foreground font-semibold mt-0.5">
                    Kowloon Global Trading Ltd. (Hong Kong)
                  </div>
                  <div className="text-rose-300 text-[10px] mt-1">
                    ✗ Zero shared shareholders/directors in HK CR · Require verified mainland
                    authorization before wiring
                  </div>
                </div>
              </div>
              <p className="text-[10.5px] text-muted-foreground leading-relaxed">
                Note: We verify public legal-entity and registry alignment (not private bank
                balances) and provide a live callback verification protocol.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: 3 REAL CHINESE ENTITY PATTERNS BUYERS MISS */}
        <section>
          <div className="mb-6 max-w-2xl">
            <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
              Why Marketplace Badges Aren’t Enough
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              Three Real Supplier Structures Behind Identical English Profiles
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              English trade names and paid marketplace badges hide critical differences in factory
              ownership, asset backing, and contract recourse.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="dir-card p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-md bg-secondary border border-border flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-trend-green" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-trend-green">
                  Structure A
                </span>
              </div>
              <h3 className="text-base font-semibold text-foreground">Direct Operating Factory</h3>
              <p className="text-sm text-secondary-foreground leading-relaxed">
                Registered inside an industrial park with explicit manufacturing/processing scope,
                production permits, disclosed staff scale, and matching onshore corporate bank
                account.
              </p>
            </div>

            <div className="dir-card p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-md bg-secondary border border-border flex items-center justify-center">
                  <GitBranch className="w-4 h-4 text-primary" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-primary">
                  Structure B · Most Misread
                </span>
              </div>
              <h3 className="text-base font-semibold text-foreground">
                Export Subsidiary + Linked Plant
              </h3>
              <p className="text-sm text-secondary-foreground leading-relaxed">
                A 3–5 person export office invoices overseas buyers while common controlling
                shareholders own the real manufacturing plant. Naive checks mislabel this as a fake
                factory; shareholder linkage proves the truth.
              </p>
            </div>

            <div className="dir-card p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-md bg-secondary border border-border flex items-center justify-center">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-warning">
                  Structure C · Caution
                </span>
              </div>
              <h3 className="text-base font-semibold text-foreground">
                Unlinked Trading Intermediary
              </h3>
              <p className="text-sm text-secondary-foreground leading-relaxed">
                Office-suite registration, zero manufacturing scope, low/zero paid-in capital, and
                no equity link to any plant—even when the name includes “Industry &amp; Trade”.
                Requires extra contract &amp; bank safeguards.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4: 3-FILE EVIDENCE PACK */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
                Primary Evidence · Built to Beat AI Guesswork
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Every Verification Delivers a 3-File Evidence Pack
              </h2>
            </div>
            <button
              onClick={() => navigate('/supplier-verification')}
              className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <FileSearch className="w-3.5 h-3.5" />
              Inspect interactive sample online
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="dir-card p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-md bg-secondary border border-border flex items-center justify-center">
                  <FileText className="w-4 h-4 text-primary" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">01_Report.pdf</span>
              </div>
              <h3 className="text-sm font-semibold text-foreground">
                3-Layer Verification Dossier
              </h3>
              <p className="text-xs text-secondary-foreground leading-relaxed">
                Strictly separates Verified Facts, Analytical Inference (with confidence ratings),
                PI Beneficiary Alignment, Pre-Wire Checklist, and 2–3 verified cluster backup
                factories.
              </p>
            </div>

            <div className="dir-card p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-md bg-secondary border border-border flex items-center justify-center">
                  <FolderArchive className="w-4 h-4 text-trend-green" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">
                  02_Screenshots/
                </span>
              </div>
              <h3 className="text-sm font-semibold text-foreground">Timestamped Official Proof</h3>
              <p className="text-xs text-secondary-foreground leading-relaxed">
                Original Chinese corporate registry captures, shareholder linkage graphs, and 3-year
                judicial/enforcement search screenshots stamped with the exact query date.
              </p>
            </div>

            <div className="dir-card p-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-md bg-secondary border border-border flex items-center justify-center">
                  <Languages className="w-4 h-4 text-info" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">03_Bilingual.md</span>
              </div>
              <h3 className="text-sm font-semibold text-foreground">
                EN / CN Supplier Outreach Scripts
              </h3>
              <p className="text-xs text-secondary-foreground leading-relaxed">
                Copy-paste bilingual email &amp; WeChat scripts to request business licenses,
                parent-plant confirmation chops, PI bank alignment letters, and a 10-minute uncut
                live factory video tour.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 4.5: INSTITUTIONAL 4-STEP CHAIN OF CUSTODY WORKFLOW */}
        <section className="dir-card p-6 sm:p-8">
          <div className="max-w-2xl mb-6">
            <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
              Standardized Chain of Custody
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              How Order Fulfillment &amp; Report Delivery Work
            </h2>
            <p className="text-sm text-secondary-foreground mt-1">
              Every digital report follows a fixed-input, fixed-output 4-step workflow with
              automated Waffo Pancake tax invoicing, optional Mutual NDA, and automatic 30-day file purge.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                step: '01',
                sla: 'Waffo Pancake Checkout · USD',
                title: 'Select & Purchase Report',
                desc: 'Purchase the $99 Certificate Report or $299 Registry Dossier via Waffo Pancake (Merchant of Record) and receive your automated tax receipt.',
              },
              {
                step: '02',
                sla: 'Order Intake Portal',
                title: 'Submit Target Details',
                desc: 'Submit your Waffo Order ID and supplier name, 18-digit USCC, PI, or certificate number at /order-intake (or email support@sinodossier.com).',
              },
              {
                step: '03',
                sla: 'Primary Portals Only',
                title: 'Official Extraction & QA',
                desc: 'Standardized extraction from CNAS, SAMR/GSXT, ZXGKW, HK ICRIS, FDA, and EU portals—strictly separating hard facts from risk inference.',
              },
              {
                step: '04',
                sla: '24/7 Instant Automated Bus. Hrs',
                title: 'PDF Package Delivered',
                desc: 'Receive your PDF report, SHA-256 portal captures archive, and EN/CN templates by email—or 100% full refund if untraceable or SLA is missed.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-4 rounded-lg border border-border bg-background/70 space-y-2"
              >
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-primary font-bold">STEP {item.step}</span>
                  <span className="text-muted-foreground">{item.sla}</span>
                </div>
                <div className="text-sm font-semibold text-foreground">{item.title}</div>
                <p className="text-xs text-secondary-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 5: STANDARDIZED ONE-TIME DIGITAL REPORT PACKAGES ($99 / $299) */}
        <section>
          <div className="mb-6">
            <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
              Standardized Digital Report Pricing
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              Fixed-Scope One-Time PDF Reports — Zero Factory Commissions
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Two fixed-input, fixed-output B2B digital PDF reports processed by Waffo Pancake (Merchant of
              Record). Every report delivers a clear <strong>Go / Conditional / Walk Away</strong>{' '}
              verdict and a <strong>100% full refund guarantee</strong> if your target is
              untraceable in official Chinese registries or delivery misses our business-hour SLA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* SKU 1: $99 China Certificate & CNAS Lab Verification Report */}
            <div className="dir-card p-6 border-ring flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-sm bg-secondary border border-border text-primary text-[11px] font-mono font-semibold">
                    {DIGITAL_REPORT_CATALOG['cert-audit'].code}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {DIGITAL_REPORT_CATALOG['cert-audit'].slaLabel}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {DIGITAL_REPORT_CATALOG['cert-audit'].name}
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold font-mono text-foreground">$99</span>
                  <span className="text-xs text-muted-foreground">
                    {DIGITAL_REPORT_CATALOG['cert-audit'].unitLabel}
                  </span>
                </div>
                <div className="mb-4 p-3 rounded-md bg-background/70 border border-border text-xs space-y-1">
                  <div>
                    <strong className="text-foreground">Fixed Input:</strong>{' '}
                    <span className="text-secondary-foreground">
                      {DIGITAL_REPORT_CATALOG['cert-audit'].fixedInput}
                    </span>
                  </div>
                  <div>
                    <strong className="text-foreground">Fixed Output:</strong>{' '}
                    <span className="text-secondary-foreground">
                      {DIGITAL_REPORT_CATALOG['cert-audit'].fixedOutput}
                    </span>
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-secondary-foreground mb-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>CNAS / CMA Lab Scope:</strong> Verify lab{' '}
                      <code className="font-mono">Lxxxx</code> &amp; exact standard annex (EN 71 /
                      UL / UN38.3 / RoHS)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>Report Serial &amp; Tamper Screening:</strong> Official Chinese portal
                      lookup + PDF metadata &amp; issuing-lab verification
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>US/EU &amp; SAMR Holder Match:</strong> Cross-check FDA/510(k)/FCC/NANDO
                      &amp; confirm holder matches your Proforma Invoice entity
                    </span>
                  </li>
                </ul>
                <div className="mb-4 px-2.5 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-trend-green font-medium">
                  ✓ 100% full refund if untraceable, unstarted within 14 days, or &gt;24 business hrs
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={getCreemCheckoutUrl('cert-audit')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('verification_cta_click', {
                      placement: 'home-pricing-cert99-creem',
                      plan: 'cert-audit',
                    })
                  }
                  className="w-full h-10 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-opacity btn-primary-peach"
                >
                  Buy $99 Verification Report
                  <ArrowRight className="w-4 h-4" />
                </a>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-0.5">
                  <a
                    href="/order-intake"
                    onClick={handleLinkClick('/order-intake')}
                    className="hover:text-foreground underline"
                  >
                    Already purchased? Submit Order Intake →
                  </a>
                  <button
                    type="button"
                    onClick={() => handleVerifyWithName('', 'home-pricing-cert99-free', 'cert-audit')}
                    className="hover:text-foreground transition-colors cursor-pointer"
                  >
                    Optional pre-order check
                  </button>
                </div>
              </div>
            </div>

            {/* SKU 2: $299 China Supplier Registry & PI Verification Dossier */}
            <div className="dir-card p-6 border-border flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-sm bg-secondary border border-border text-foreground text-[11px] font-mono font-semibold">
                    {DIGITAL_REPORT_CATALOG['pilot-single'].code}
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {DIGITAL_REPORT_CATALOG['pilot-single'].slaLabel}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {DIGITAL_REPORT_CATALOG['pilot-single'].name}
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold font-mono text-foreground">$299</span>
                  <span className="text-xs text-muted-foreground">
                    {DIGITAL_REPORT_CATALOG['pilot-single'].unitLabel}
                  </span>
                </div>
                <div className="mb-4 p-3 rounded-md bg-background/70 border border-border text-xs space-y-1">
                  <div>
                    <strong className="text-foreground">Fixed Input:</strong>{' '}
                    <span className="text-secondary-foreground">
                      {DIGITAL_REPORT_CATALOG['pilot-single'].fixedInput}
                    </span>
                  </div>
                  <div>
                    <strong className="text-foreground">Fixed Output:</strong>{' '}
                    <span className="text-secondary-foreground">
                      {DIGITAL_REPORT_CATALOG['pilot-single'].fixedOutput}
                    </span>
                  </div>
                </div>
                <ul className="space-y-2 text-xs text-secondary-foreground mb-4">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>SAMR Equity Penetration:</strong> Paid-in capital, staff, mfg scope
                      &amp; Structure A/B/C parent-plant linkage
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>Court, Plant Auctions, Tax &amp; HK PI:</strong> ZXGKW debtors,
                      machinery/plant judicial auctions, tax arrears &amp; HK ICRIS beneficiary match
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>Cert Screen + Templates:</strong> Red-flag summary, 2–3 cluster backup
                      plant records &amp; bilingual EN/CN verification templates
                    </span>
                  </li>
                </ul>
                <div className="mb-4 px-2.5 py-1.5 rounded bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-trend-green font-medium">
                  ✓ 100% full refund if untraceable, unstarted within 14 days, or &gt;72 business hrs
                </div>
              </div>

              <div className="space-y-2">
                <a
                  href={getCreemCheckoutUrl('pilot-single')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('verification_cta_click', {
                      placement: 'home-pricing-dossier299-creem',
                      plan: 'pilot-single',
                    })
                  }
                  className="w-full h-10 rounded-md border border-ring bg-accent hover:bg-primary hover:text-primary-foreground text-foreground text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  Buy $299 Verification Dossier
                  <ArrowRight className="w-4 h-4" />
                </a>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-0.5">
                  <a
                    href="/order-intake"
                    onClick={handleLinkClick('/order-intake')}
                    className="hover:text-foreground underline"
                  >
                    Already purchased? Submit Order Intake →
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleVerifyWithName('', 'home-pricing-pilot299-free', 'pilot-single')
                    }
                    className="hover:text-foreground transition-colors cursor-pointer"
                  >
                    Optional pre-order check
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Pre-Checkout B2B Usage Boundary Notice */}
          <div className="mt-4 rounded-lg border border-border bg-card/60 px-5 py-3.5 text-xs text-secondary-foreground leading-relaxed">
            <strong className="text-foreground">B2B Compliance Use Only:</strong>{' '}
            {CREEM_CONFIG.b2bBoundaryNotice}
          </div>

          {/* Primary-Source Verification Matrix (DIY/ChatGPT vs $99 vs $299) */}
          <div className="mt-6">
            <VerificationMatrix
              onSelectPlan={(selectedPlan, placement) =>
                handleVerifyWithName('', placement, selectedPlan)
              }
            />
          </div>

          {/* Institutional Scope Boundaries: What Can Be Verified Remotely vs. What Cannot */}
          <div className="mt-6 rounded-lg border border-border bg-card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                  Scope Transparency · Zero Overclaiming
                </div>
                <h3 className="mt-1 text-base font-semibold text-foreground">
                  What Can Be Verified Remotely — And What Requires On-Site Inspection
                </h3>
              </div>
              <a
                href="/downloads/SinoDossier-Scope-and-Fee-Sheet.pdf"
                download
                data-placement="home-scope-boundaries-pdf"
                className="h-8 px-3 rounded-md border border-border bg-background hover:bg-accent text-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-primary" />
                Download 1-Page Scope &amp; Fee Sheet (PDF)
              </a>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="rounded-md border border-border bg-background p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-trend-green mb-2.5">
                  Verified From Primary Official Records (Included)
                </div>
                <ul className="space-y-2 text-secondary-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      Mainland Chinese SAMR / GSXT entity registration, 18-digit USCC, paid-in
                      capital, business scope, and equity link between trading subsidiary &amp;
                      parent factory (Structure A/B/C).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      CNAS / CMA lab accreditation scope, certificate serial authenticity, US FDA
                      510(k) / EU EUDAMED / ANVISA / ANATEL filing match, and Hong Kong ICRIS PI
                      beneficiary alignment.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      3-year mainland civil judgments, active court enforcement orders, judicial
                      plant auctions, and public tax-arrears notices.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="rounded-md border border-border bg-background p-4">
                <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-warning mb-2.5">
                  Outside Remote Desk Scope (Explicitly Excluded)
                </div>
                <ul className="space-y-2 text-secondary-foreground leading-relaxed">
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
                    <span>
                      Physical production-line walkthroughs, inline QC sampling (AQL), or pre-shipment
                      carton inspection (requires an on-site QC inspector).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
                    <span>
                      Non-public bank balances, confidential tax returns, or personal background
                      checks on individuals (strictly B2B commercial entities only).
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
                    <span>
                      Legal representation or product-liability underwriting—SinoDossier issues
                      evidence-backed commercial due-diligence records for buyer risk decisions.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Merchant of Record Billing, Buyer Terms & Refund Guarantee */}
          <div className="mt-4 rounded-lg border border-border bg-card/80 px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-secondary-foreground">
            <div className="flex items-start sm:items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong className="text-foreground">Merchant of Record:</strong>{' '}
                {CREEM_CONFIG.billingBadge}.{' '}
                <a
                  href={CREEM_CONFIG.buyerTermsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline hover:text-primary"
                >
                  {CREEM_CONFIG.buyerTermsLabel}
                </a>{' '}
                &amp;{' '}
                <a
                  href={CREEM_CONFIG.privacyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline hover:text-primary"
                >
                  Privacy Policy
                </a>{' '}
                apply. Manage receipts via{' '}
                <a
                  href={CREEM_CONFIG.customerPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline hover:opacity-90"
                >
                  {CREEM_CONFIG.customerPortalLabel}
                </a>{' '}
                or submit target details at{' '}
                <a
                  href="/order-intake"
                  onClick={handleLinkClick('/order-intake')}
                  className="text-foreground underline hover:text-primary"
                >
                  Order Intake
                </a>
                .
              </span>
            </div>
            <a
              href="/refund"
              onClick={handleLinkClick('/refund')}
              className="inline-flex items-center gap-1.5 text-trend-green hover:underline font-medium shrink-0 cursor-pointer text-left"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>14-Day Refund &amp; Delivery SLA →</span>
            </a>
          </div>
        </section>

        {/* SECTION 6: PRE-WIRE DUE-DILIGENCE GUIDES (8 HIGH-INTENT PLAYBOOKS) */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                Pre-Wire China Sourcing Due-Diligence Guides
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                Practical playbooks written for DTC founders and Amazon FBA buyers vetting new
                factories.
              </p>
            </div>
            <a
              href="/guides"
              onClick={handleLinkClick('/guides')}
              className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1 transition-colors cursor-pointer self-start sm:self-auto"
            >
              All Due-Diligence Guides ({allDueDiligenceGuides.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {featuredGuides.map((g) => (
              <a
                key={g.slug}
                href={g.route}
                onClick={handleLinkClick(g.route)}
                className="dir-card p-5 text-left flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span className="px-2 py-0.5 rounded-sm bg-border/60 text-secondary-foreground text-[10px] font-medium">
                      {g.badge}
                    </span>
                    <BookOpen className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <h3 className="text-sm font-semibold text-foreground leading-snug group-hover:text-primary transition-colors mb-2">
                    {g.headline}
                  </h3>
                  <p className="text-xs text-secondary-foreground leading-relaxed line-clamp-3 mb-4">
                    {g.subheadline}
                  </p>
                </div>
                <span className="text-xs font-medium text-primary inline-flex items-center gap-1">
                  Read Guide <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
