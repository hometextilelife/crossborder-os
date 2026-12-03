import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  FileCode2,
  FileSearch,
  FileText,
  FolderArchive,
  GitBranch,
  Languages,
  Layers,
  Lock,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { GUIDES } from '../data/guides';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface HomePageProps {
  navigate: (path: RoutePath) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const dueDiligenceGuides = GUIDES.filter((g) =>
    [
      'verify-chinese-supplier-before-wiring-deposit',
      'alibaba-verified-supplier-limits-due-diligence',
      'five-china-supplier-red-flags-before-deposit',
    ].includes(g.slug)
  );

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
          <button
            onClick={() => navigate('/supplier-verification')}
            className="h-6 px-2 rounded-sm border border-border bg-background hover:border-ring text-foreground text-[11px] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            Inspect Redacted Sample
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Focused Due-Diligence Editorial Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-14 pb-14 sm:pt-20 sm:pb-18 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3 py-1 rounded-sm bg-card border border-border text-secondary-foreground text-xs font-medium mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-trend-green" />
            <span>Independent China Supplier Due Diligence</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-primary">100% Buyer-Funded · Zero Factory Commissions</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground tracking-[-0.025em] leading-[1.08] max-w-3xl mx-auto">
            Verify Your Chinese Supplier{' '}
            <span className="text-primary">Before You Wire Your Deposit.</span>
          </h1>

          <p className="mt-5 text-base md:text-lg text-secondary-foreground leading-relaxed max-w-2xl mx-auto font-normal">
            SinoDossier helps overseas DTC brands, Amazon FBA sellers, and SMB importers
            independently verify official Chinese corporate registries, linked parent plants, and
            3-year judicial records—then monitor ongoing supplier risk after you order.
          </p>

          {/* Focused 2-CTA Hierarchy */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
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
            <button
              onClick={() => navigate('/suppliers')}
              className="h-10 px-4 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-foreground text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Building2 className="w-4 h-4 text-primary" />
              Search 550+ US/EU/BR Suppliers
            </button>
          </div>

          <div className="mt-4">
            <a
              href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
              download
              data-placement="home-hero-sample-download"
              className="text-xs text-muted-foreground hover:text-primary inline-flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Or download the 4-page redacted sample dossier (PDF)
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
              <ShieldCheck className="w-4 h-4 text-warning shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-foreground">Cap: 5 Dossiers / Week</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Strict manual QA prevents rushed misjudgments
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* SECTION 1: 3 REAL CHINESE ENTITY PATTERNS BUYERS MISS */}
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

        {/* SECTION 2: 3-FILE EVIDENCE PACK */}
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
                Pre-Wire Checklist, and 2–3 publicly verifiable backup factories in the same
                cluster.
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
                3 copy-paste bilingual email &amp; WeChat scripts to request business licenses,
                parent-plant confirmation chops, and a 10-minute uncut live factory video tour.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3: TWO-STAGE SERVICE PRICING */}
        <section>
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              Start With One Supplier Verification. Add Monitoring Only After You Order.
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              No long-term lock-in, no hidden sourcing markups. Verify first, pay only when entity
              traceability is confirmed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="dir-card p-6 border-ring flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-sm bg-accent border border-ring text-primary text-[11px] font-semibold">
                    Step 1 · Pilot Cohort (Cap 5/wk)
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">48–72h delivery</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Single Supplier Verification Dossier
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold font-mono text-foreground">$299</span>
                  <span className="text-sm text-muted-foreground line-through font-mono">$499</span>
                  <span className="text-xs text-muted-foreground">/ one-time per supplier</span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-secondary-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>Official Chinese corporate, capital, scope &amp; parent-plant linkage</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>3-year court, enforcement, abnormal-operations &amp; PI bank checks</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>3-file Evidence Pack + 2–3 publicly verifiable backup factories</span>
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

            <div className="dir-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-sm bg-secondary border border-border text-secondary-foreground text-[11px] font-medium">
                    Step 2 · Post-Order Retention
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">Cancel anytime</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  Ongoing Supply Chain Risk Monitoring
                </h3>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold font-mono text-foreground">$199</span>
                  <span className="text-xs text-muted-foreground">
                    – $499 / month (3 to 10 core suppliers)
                  </span>
                </div>
                <ul className="space-y-2 text-xs sm:text-sm text-secondary-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Monthly digest + prompt alerts on major legal-rep &amp; equity shifts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Continuous watch for new contract lawsuits, enforcements &amp; flags</span>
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
                Learn How Monitoring Works
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 4: 3 CORE PRE-WIRE DUE-DILIGENCE GUIDES */}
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
              All Guides ({GUIDES.length})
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

        {/* SECTION 5: LOW-KEY FREE SELLER RESOURCES BAR (Secondary Layer, Zero Narrative Conflict) */}
        <section className="rounded-lg bg-card border border-border p-5 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-foreground mb-1">
                Free Cross-Border Seller Resources
              </div>
              <p className="text-xs text-muted-foreground max-w-xl">
                Alongside our independent verification service, we maintain free calculators,
                workflow playbooks, and tool comparisons for global ecommerce operators.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                onClick={() => navigate('/tools/calculators')}
                className="h-8 px-3 rounded-md border border-border bg-background hover:border-ring text-xs text-secondary-foreground hover:text-foreground inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Calculator className="w-3.5 h-3.5 text-primary" />
                ROAS &amp; FX Calc
              </button>
              <button
                onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
                className="h-8 px-3 rounded-md border border-border bg-background hover:border-ring text-xs text-secondary-foreground hover:text-foreground inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FileCode2 className="w-3.5 h-3.5 text-info" />
                AI Blueprints
              </button>
              <button
                onClick={() => navigate('/compare')}
                className="h-8 px-3 rounded-md border border-border bg-background hover:border-ring text-xs text-secondary-foreground hover:text-foreground inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 text-trend-green" />
                Comparisons
              </button>
              <button
                onClick={() => navigate('/stack')}
                className="h-8 px-3 rounded-md border border-border bg-background hover:border-ring text-xs text-secondary-foreground hover:text-foreground inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-muted-foreground" />
                Tech Stack
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
