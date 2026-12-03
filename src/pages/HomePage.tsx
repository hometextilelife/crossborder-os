import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  CreditCard,
  Download,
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
import { GUIDES } from '../data/guides';
import { PUBLIC_SUPPLIERS, SUPPLIER_DB_META } from '../data/suppliers';
import { EvidenceShowcase } from '../components/EvidenceShowcase';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface HomePageProps {
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string) => void;
}

const SAMPLE_SEARCH_CHIPS = ['Huawei', 'Shenzhen', 'Ningbo', 'Solar', 'Medical'];

export const HomePage: React.FC<HomePageProps> = ({ navigate, onVerifySupplier }) => {
  const [lookupQuery, setLookupQuery] = useState('');

  const dueDiligenceGuides = GUIDES.filter((g) =>
    [
      'verify-chinese-supplier-before-wiring-deposit',
      'alibaba-verified-supplier-limits-due-diligence',
      'five-china-supplier-red-flags-before-deposit',
    ].includes(g.slug)
  );

  const trimmedQuery = lookupQuery.trim();

  const lookupMatches = useMemo(() => {
    if (!trimmedQuery) return [];
    const q = trimmedQuery.toLowerCase();
    return PUBLIC_SUPPLIERS.filter(
      (s) =>
        s.canonical_name_en.toLowerCase().includes(q) ||
        (s.city && s.city.toLowerCase().includes(q)) ||
        (s.province && s.province.toLowerCase().includes(q)) ||
        s.core_vertical.toLowerCase().includes(q) ||
        s.primary_categories.some((c) => c.toLowerCase().includes(q)) ||
        s.aliases.some((a) => a.toLowerCase().includes(q))
    ).slice(0, 5);
  }, [trimmedQuery]);

  const handleVerifyWithName = (name: string, placement: string) => {
    trackEvent('verification_cta_click', { placement });
    if (onVerifySupplier) {
      onVerifySupplier(name);
    } else {
      navigate('/supplier-verification');
    }
  };

  return (
    <div className="bg-background text-foreground">
      {/* Subtle Top Pilot Status Strip */}
      <div className="border-b border-border bg-card/60">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-secondary-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
            <span>
              <strong className="text-foreground font-medium">Pilot Cohort Open:</strong> Manual QA
              cap of 5 China supplier dossiers/week · Verify-first billing.
            </span>
          </span>
          <a
            href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
            download
            className="h-6 px-2 rounded-sm border border-border bg-background hover:border-ring text-foreground text-[11px] font-medium inline-flex items-center gap-1 transition-colors"
          >
            Download 4-Page Sample PDF
            <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Focused Due-Diligence Editorial Hero + Instant 550+ Supplier Lookup Hook */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-18 sm:pb-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3 py-1 rounded-sm bg-card border border-border text-secondary-foreground text-xs font-medium mb-5">
            <ShieldCheck className="w-3.5 h-3.5 text-trend-green" />
            <span>Independent China Supplier Due Diligence</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-primary">100% Buyer-Funded · Zero Factory Commissions</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground tracking-[-0.025em] leading-[1.08] max-w-3xl mx-auto">
            Verify Your Chinese Supplier{' '}
            <span className="text-primary">Before You Wire Your Deposit.</span>
          </h1>

          <p className="mt-4 text-base md:text-lg text-secondary-foreground leading-relaxed max-w-2xl mx-auto font-normal">
            <strong className="text-foreground font-semibold">
              We don’t just flag trading companies—we trace parent factories.
            </strong>{' '}
            SinoDossier verifies Chinese corporate registries, linked manufacturing plants, PI bank
            beneficiaries, and 3-year judicial records before you wire $10k–$200k+.
          </p>

          {/* INSTANT SUPPLIER LOOKUP HOOK (550+ Public Exporters + Unmatched Verify-First Fallback) */}
          <div className="mt-7 max-w-2xl mx-auto text-left">
            <div className="rounded-xl border border-ring/80 bg-card/95 p-2 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="relative flex-1 flex items-center">
                  <Search className="w-4 h-4 text-primary ml-3 shrink-0" />
                  <input
                    type="text"
                    value={lookupQuery}
                    onChange={(e) => setLookupQuery(e.target.value)}
                    placeholder="Type a Chinese supplier name (EN/Pinyin) or city — e.g. Huawei, Shenzhen, Ningbo..."
                    aria-label="Search Chinese supplier public records"
                    className="w-full h-11 px-3 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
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
                      handleVerifyWithName(trimmedQuery, 'hero-lookup-primary-btn');
                    } else {
                      navigate('/suppliers');
                    }
                  }}
                  className="h-10 px-4 rounded-lg bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-opacity cursor-pointer shrink-0 btn-primary-peach"
                >
                  {trimmedQuery ? 'Verify This Entity' : `Browse ${SUPPLIER_DB_META.publishedCount}+`}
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
                          Instant matches in public US FDA / EU EUDAMED / Brazil ANVISA &amp; ANATEL
                          filings:
                        </span>
                        <button
                          type="button"
                          onClick={() => navigate('/suppliers')}
                          className="text-primary hover:underline cursor-pointer"
                        >
                          Open full directory →
                        </button>
                      </div>
                      {lookupMatches.map((s) => (
                        <div
                          key={s.slug}
                          className="p-2.5 rounded-lg bg-background/80 border border-border hover:border-ring flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors"
                        >
                          <button
                            type="button"
                            onClick={() => navigate(`/suppliers/${s.slug}` as RoutePath)}
                            className="text-left min-w-0 flex-1 cursor-pointer group"
                          >
                            <div className="text-xs font-semibold text-foreground group-hover:text-primary truncate">
                              {s.canonical_name_en}
                            </div>
                            <div className="text-[11px] text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span>{s.city ? `${s.city}, China` : 'China'}</span>
                              <span>·</span>
                              <span className="text-trend-green">
                                {s.compliance_badges
                                  .map((b) => b.body)
                                  .slice(0, 2)
                                  .join(' + ')}
                              </span>
                              <span>·</span>
                              <span className="capitalize">
                                {s.name_pattern.replace('_', ' ')}
                              </span>
                            </div>
                          </button>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => navigate(`/suppliers/${s.slug}` as RoutePath)}
                              className="h-7 px-2.5 rounded border border-border bg-card hover:border-ring text-[11px] text-foreground cursor-pointer"
                            >
                              Public File
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleVerifyWithName(
                                  s.canonical_name_en,
                                  'hero-lookup-match-verify'
                                )
                              }
                              className="h-7 px-2.5 rounded bg-primary text-primary-foreground text-[11px] font-medium cursor-pointer btn-primary-peach"
                            >
                              Deep-Verify ($299)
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
                            No US/EU/BR medical or electronics filing found for &ldquo;
                            <span className="text-primary">{trimmedQuery}</span>&rdquo;
                          </div>
                          <p className="text-[11px] text-secondary-foreground mt-1 leading-relaxed">
                            Most Chinese OEM factories (apparel, drinkware, home goods, hardware,
                            packaging) only register in China’s domestic SAMR/GSXT corporate
                            registries—not overseas FDA/ANATEL lists. Submit this name for a{' '}
                            <strong className="text-foreground">
                              free 2–4 hr Chinese registry traceability check ($0 upfront)
                            </strong>
                            .
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleVerifyWithName(trimmedQuery, 'hero-lookup-unmatched-verify')
                        }
                        className="h-8 px-3.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Run Free Traceability Check for &ldquo;{trimmedQuery}&rdquo;
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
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
                    className="px-2 py-0.5 rounded bg-card border border-border hover:border-ring hover:text-foreground text-[11px] transition-colors cursor-pointer"
                  >
                    {chip}
                  </button>
                ))}
              </div>
              <span>550+ US/EU/BR open filings · Any CN factory vetted via SAMR</span>
            </div>
          </div>

          {/* Focused Secondary Action Row */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                trackEvent('verification_cta_click', { placement: 'hero-primary' });
                navigate('/supplier-verification');
              }}
              className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center gap-2 transition-opacity cursor-pointer btn-primary-peach"
            >
              <ShieldCheck className="w-4 h-4" />
              Request Pilot Verification ($299)
            </button>
            <button
              onClick={() => navigate('/tools/supplier-risk-check')}
              className="h-10 px-5 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-foreground text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4 text-trend-green" />
              Run Free 60s Risk Check
            </button>
            <a
              href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
              download
              data-placement="home-hero-sample-download"
              className="h-10 px-4 rounded-md border border-border bg-background hover:bg-card hover:border-ring text-secondary-foreground hover:text-foreground text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-primary" />
              Download 4-Page Sample PDF
            </a>
          </div>

          {/* 4-Pillar Trust Bar */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-foreground">48–72 Hour Delivery</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Human-checked with timestamped registry proof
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
                <div className="text-xs font-semibold text-foreground">Verify-First Billing</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Pay only after we confirm registry traceability
                </div>
              </div>
            </div>
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <Receipt className="w-4 h-4 text-warning shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-foreground">
                  Expense-Ready Invoice
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Corporate card / Stripe / PayPal commercial receipt
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* SECTION 1: VISUAL EVIDENCE SHOWCASE (GSXT Red-Box + Equity Penetration SVG) */}
        <EvidenceShowcase navigate={navigate} />

        {/* SECTION 2: PRE-WIRE PI & BENEFICIARY BANK ALIGNMENT SPOTLIGHT */}
        <section className="dir-card p-6 sm:p-8 border-rose-500/30 bg-gradient-to-br from-card via-card to-rose-950/15">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-rose-500/15 border border-rose-500/35 text-rose-300 text-[11px] font-semibold">
                <Landmark className="w-3.5 h-3.5" />
                Highlighted in Every Dossier · Pre-Wire PI &amp; Beneficiary Alignment Check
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
              <h3 className="text-sm font-semibold text-foreground">Direct Operating Factory</h3>
              <p className="text-xs text-secondary-foreground leading-relaxed">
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
              <h3 className="text-sm font-semibold text-foreground">
                Export Subsidiary + Linked Plant
              </h3>
              <p className="text-xs text-secondary-foreground leading-relaxed">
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
              <h3 className="text-sm font-semibold text-foreground">
                Unlinked Trading Intermediary
              </h3>
              <p className="text-xs text-secondary-foreground leading-relaxed">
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

        {/* SECTION 5: THREE-TIER SERVICE PRICING + CORPORATE BILLING / INVOICE STRIP */}
        <section>
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              Start With One Supplier Dossier. Add Lightweight Annual Watch Only After You Order.
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              No long-term lock-in, no hidden sourcing markups. Verify first, pay only when entity
              traceability is confirmed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Tier 1: Single Verification */}
            <div className="dir-card p-6 border-ring flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-sm bg-accent border border-ring text-primary text-[11px] font-semibold">
                    Step 1 · Pilot (Cap 5/wk)
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">48–72h</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Single Verification Dossier
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold font-mono text-foreground">$299</span>
                  <span className="text-sm text-muted-foreground line-through font-mono">$499</span>
                  <span className="text-xs text-muted-foreground">/ one-time</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-[13px] text-secondary-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>Chinese corporate, capital, scope &amp; parent-plant penetration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>Pre-wire PI beneficiary check + 3-year court &amp; enforcement screen</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>3-file Evidence Pack + 2–3 verified cluster backup factories</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => {
                  trackEvent('verification_cta_click', { placement: 'home-pricing-pilot' });
                  navigate('/supplier-verification');
                }}
                className="w-full h-10 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer btn-primary-peach"
              >
                Request Free Traceability Check
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Tier 2: Low-Friction Annual Core-Supplier Watch */}
            <div className="dir-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/35 text-trend-green text-[11px] font-semibold">
                    Best for SMB Importers
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">1–3 Factories</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Annual Core-Supplier Watch
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold font-mono text-foreground">$249</span>
                  <span className="text-xs text-muted-foreground">/ year (up to 3 suppliers)</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-[13px] text-secondary-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>Ideal for brands onboarding 1–3 core Chinese factories per year</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>Alerts on legal-rep changes, equity pledges &amp; new enforcements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>Quarterly health summary before you wire repeat seasonal POs</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => navigate('/supplier-verification')}
                className="w-full h-10 rounded-md border border-border bg-background hover:bg-accent hover:border-ring text-foreground text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Add Annual Watch ($249/yr)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Tier 3: Enterprise Portfolio Monitoring */}
            <div className="dir-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-sm bg-secondary border border-border text-secondary-foreground text-[11px] font-medium">
                    Enterprise · Active Supply Base
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">5–15 Factories</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Enterprise Portfolio Monitor
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold font-mono text-foreground">$199</span>
                  <span className="text-xs text-muted-foreground">– $499 / month</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-[13px] text-secondary-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Monthly portfolio digest + prompt alerts across 5–15 suppliers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Continuous watch for contract lawsuits, tax &amp; abnormal flags</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Backup manufacturer refresh whenever a core factory shows distress</span>
                  </li>
                </ul>
              </div>

              <button
                onClick={() => navigate('/supplier-verification')}
                className="w-full h-10 rounded-md border border-border bg-background hover:bg-accent hover:border-ring text-foreground text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                Request Enterprise Scope
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Corporate Billing & Expense-Ready Commercial Invoice Bar */}
          <div className="mt-4 rounded-lg border border-border bg-card/80 px-5 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-secondary-foreground">
            <div className="flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-primary shrink-0" />
              <span>
                <strong className="text-foreground">Corporate Billing Supported:</strong> Pay via
                Corporate Credit Card, Apple Pay, Stripe Invoice, or PayPal only after traceability
                is confirmed.
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Receipt className="w-4 h-4 text-trend-green shrink-0" />
              <span>
                Includes <strong className="text-foreground">Expense-Ready Commercial Invoice</strong>{' '}
                (company name, PO/ref &amp; due-diligence line item).
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 6: 3 CORE PRE-WIRE DUE-DILIGENCE GUIDES */}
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
            <button
              onClick={() => navigate('/guides')}
              className="text-xs font-medium text-muted-foreground hover:text-primary inline-flex items-center gap-1 transition-colors cursor-pointer self-start sm:self-auto"
            >
              All Due-Diligence Guides ({dueDiligenceGuides.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dueDiligenceGuides.map((g) => (
              <button
                key={g.slug}
                onClick={() => navigate(g.route)}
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
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
