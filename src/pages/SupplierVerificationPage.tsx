import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  CreditCard,
  Download,
  FileBadge2,
  FileSearch,
  FileText,
  FolderArchive,
  Landmark,
  Languages,
  Lock,
  Mail,
  Receipt,
  Scale,
  Send,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SITE_SLA } from '../config/metrics';
import { OPERATOR_IDENTITY } from '../config/identity';
import { CREEM_CONFIG, DIGITAL_REPORT_CATALOG, getCreemCheckoutUrl } from '../config/checkout';
import { VerificationMatrix } from '../components/VerificationMatrix';
import { getAttributionContext, trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

export type VerificationPlanId =
  | 'cert-audit'
  | 'pilot-single'
  | 'shortlist-3'
  | 'annual-watch'
  | 'pilot-plus-monitoring';

interface SupplierVerificationPageProps {
  navigate: (path: RoutePath) => void;
  prefillSupplier?: string;
  prefillPlan?: VerificationPlanId;
}

export const SUPPLIER_VERIFICATION_FAQS: { q: string; a: string }[] = [
  {
    q: 'Why not just rely on Alibaba Verified Supplier badges or ImportYeti?',
    a: 'Marketplace badges and English trade names rarely show whether a contracting entity is a 3-person trading arm, whether it shares equity with a real parent factory, or whether it has active court enforcement or tax anomalies inside China’s domestic registries. We bridge that Chinese-language public registry gap with timestamped primary evidence.',
  },
  {
    q: 'Do you automatically label a company with low headcount as a "fake factory"?',
    a: 'No. In real Chinese manufacturing, legitimate factories frequently invoice overseas buyers through a dedicated export subsidiary that reports only 2–5 direct staff while manufacturing workers sit under an affiliated plant. Our reports strictly separate Verified Facts from Analytical Inference (with confidence ratings) and check shareholder linkages before drawing conclusions.',
  },
  {
    q: 'How do checkout, Order Intake, and the untraceable refund guarantee work?',
    a: 'Purchase either fixed-scope one-time PDF report directly via Waffo Pancake (Merchant of Record), then submit your Waffo Order ID and supplier/certificate details at /order-intake (or email support@sinodossier.com). Delivery takes instant automated delivery for the China Certificate & CNAS Lab Verification Report ($99) and instant automated delivery for the China Supplier Registry & PI Verification Dossier ($299). If the entity or certificate is untraceable in official Chinese registries, you receive a 100% full refund via Waffo Pancake. You may also request an optional free pre-order traceability check below before buying.',
  },
  {
    q: 'Is my supplier list or Proforma Invoice kept confidential?',
    a: 'Yes. Client-submitted quotes, invoices, and product specs are used solely to complete your requested verification, are never shared with third parties, are never reused for other clients, and are never used to train external AI models.',
  },
  {
    q: 'Does this replace a pre-shipment quality inspection (QC) or legal audit?',
    a: 'No. This is an independent pre-wire commercial due-diligence report based on public registries and client-supplied documents. It does not constitute legal advice or on-site physical product QC—in fact, our checklist helps you structure a stronger third-party PSI gate before paying your final balance.',
  },
];

export const SupplierVerificationPage: React.FC<SupplierVerificationPageProps> = ({
  navigate,
  prefillSupplier,
  prefillPlan,
}) => {
  const [sampleTab, setSampleTab] = useState<'facts' | 'inference' | 'checklist'>('facts');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Pilot intake form state
  const [plan, setPlan] = useState<VerificationPlanId>(prefillPlan || 'cert-audit');
  const [workEmail, setWorkEmail] = useState('');
  const [supplierName, setSupplierName] = useState(prefillSupplier || '');
  const [supplierUrl, setSupplierUrl] = useState('');
  const [certReference, setCertReference] = useState('');
  const [orderRange, setOrderRange] = useState('$10k – $30k USD');
  const [primaryConcern, setPrimaryConcern] = useState(
    'CE / FDA / FCC / UL / UN38.3 certificate & CNAS lab authenticity'
  );
  const [notes, setNotes] = useState('');
  const [requestNda, setRequestNda] = useState(false);
  const [showOptionalDetails, setShowOptionalDetails] = useState(false);
  const [formStarted, setFormStarted] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    let incoming = (prefillSupplier || '').trim().slice(0, 160);
    let incomingPlan = prefillPlan;
    if (typeof window !== 'undefined') {
      const sp = new URLSearchParams(window.location.search);
      if (!incoming) incoming = (sp.get('supplier') || '').trim().slice(0, 160);
      const qp = sp.get('plan') as VerificationPlanId | null;
      if (
        !incomingPlan &&
        qp &&
        ['cert-audit', 'pilot-single', 'shortlist-3', 'annual-watch', 'pilot-plus-monitoring'].includes(
          qp
        )
      ) {
        incomingPlan = qp;
      }
    }
    if (incomingPlan) {
      setPlan(incomingPlan);
      if (incomingPlan === 'cert-audit') {
        setPrimaryConcern('CE / FDA / FCC / UL / UN38.3 certificate & CNAS lab authenticity');
      }
    }
    if (incoming || incomingPlan) {
      if (incoming) setSupplierName(incoming);
      if (typeof document !== 'undefined') {
        setTimeout(() => {
          document.getElementById('request-pilot')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      }
    }
  }, [prefillSupplier, prefillPlan]);

  const handleFormStart = () => {
    if (formStarted) return;
    setFormStarted(true);
    trackEvent('inquiry_form_start', { plan });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!workEmail.trim() || !supplierName.trim() || !agreedTerms) return;

    setSubmitting(true);
    setSubmitError('');
    const endpoint = SITE_CONFIG.verificationEndpoint || '/api/inquiry';
    const attribution = getAttributionContext();
    const utmLine =
      attribution.utm_source || attribution.referrer_host
        ? `[ATTRIBUTION: source=${attribution.utm_source || 'direct'} medium=${attribution.utm_medium || '-'} campaign=${attribution.utm_campaign || '-'} ref=${attribution.referrer_host || '-'}]\n`
        : '';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          type: 'supplier_verification_pilot',
          plan,
          email: workEmail.trim(),
          supplierName: supplierName.trim(),
          supplierUrl: supplierUrl.trim(),
          certReference: certReference.trim(),
          orderRange,
          primaryConcern,
          notes: `${utmLine}${requestNda ? '[MUTUAL NDA REQUESTED BEFORE SHARING PI]\n' : ''}${notes.trim()}`,
          source: 'supplier-verification-page',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed. Please retry or email us directly.');
      }
      if (data.referenceId) {
        setReferenceId(String(data.referenceId));
      }
      trackEvent('supplier_verification_request', {
        plan,
        order_range: orderRange,
        primary_concern: primaryConcern,
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not reach our intake server. Please retry or send via direct email below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoFallback = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[SinoDossier Verification Request] ${supplierName || 'Supplier / Certificate Audit'}`
  )}&body=${encodeURIComponent(
    `Plan: ${plan}\nWork Email: ${workEmail}\nTarget Supplier Name (EN/CN): ${supplierName}\nAlibaba / 1688 / Website URL: ${supplierUrl}\nEstimated Order Size: ${orderRange}\nPrimary Concern: ${primaryConcern}\nNotes / PI details: ${notes}`
  )}`;

  return (
    <div className="bg-background text-foreground">
      {/* HERO SECTION — Balanced 12-Col Institutional Layout */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left 7 cols: Value Prop + Clean 2-Button CTA Row */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-sm bg-card border border-border text-secondary-foreground text-[11px] font-mono uppercase tracking-wider mb-5">
                <ShieldCheck className="w-3.5 h-3.5 text-trend-green" />
                <span className="text-foreground font-semibold">SinoDossier Verification</span>
                <span className="text-muted-foreground">·</span>
                <span>100% Buyer-Funded</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-primary">Zero Factory Commissions</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-foreground tracking-[-0.025em] leading-[1.1] mb-4">
                China Certificate Verification &amp; Factory Penetration{' '}
                <span className="text-primary">Before You Wire or Ship.</span>
              </h1>

              <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed max-w-2xl mb-6">
                Order standardized B2B PDF verification reports: confirm CE / FDA / FCC / UL /
                UN38.3 test reports &amp; CNAS lab scope in{' '}
                <strong className="text-foreground">{SITE_SLA.certReport} ($99)</strong>, or get a
                full parent-plant ownership, PI bank alignment &amp; 3-year judicial dossier in{' '}
                <strong className="text-foreground">{SITE_SLA.fullDossier} ($299)</strong>.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={getCreemCheckoutUrl('cert-audit')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('verification_cta_click', { placement: 'hero-primary-cert99' })
                  }
                  className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center gap-2 transition-opacity btn-primary-peach"
                >
                  <FileBadge2 className="w-4 h-4" />
                  Buy $99 Cert Verification Report
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={getCreemCheckoutUrl('pilot-single')}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('verification_cta_click', { placement: 'hero-secondary-pilot299' })
                  }
                  className="h-10 px-5 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-foreground text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-trend-green" />
                  Buy $299 Registry &amp; PI Dossier
                </a>
              </div>

              <p className="mt-3 text-xs text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Already completed checkout?</span>
                <button
                  type="button"
                  onClick={() => navigate('/order-intake')}
                  className="text-foreground underline hover:text-primary font-medium inline-flex items-center gap-1 cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-primary" />
                  Submit Target at Order Intake →
                </button>
              </p>
            </div>

            {/* Right 5 cols: Institutional Fixed-Scope Spec Card (Eliminates Empty Right Half) */}
            <aside
              aria-label="Standardized report comparison summary"
              className="lg:col-span-5 rounded-xl border border-border bg-card/95 p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-foreground">
                  Fixed-Scope Report Tiers
                </span>
                <span className="text-[11px] font-mono text-trend-green font-medium">
                  One-Time USD · No Subscription
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 rounded-lg border border-border bg-background/80 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-foreground">
                      01 · Cert &amp; CNAS Lab Report
                    </span>
                    <span className="font-mono font-bold text-primary">$99 · 24h</span>
                  </div>
                  <p className="text-[11.5px] text-secondary-foreground leading-relaxed">
                    CNAS ISO 17025 lab scope, report serial authenticity, openFDA / EUDAMED / NANDO
                    &amp; holder match.
                  </p>
                </div>

                <div className="p-3 rounded-lg border border-ring/60 bg-background/80 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-foreground">
                      02 · Full Registry &amp; PI Dossier
                    </span>
                    <span className="font-mono font-bold text-trend-green">$299 · 48–72h</span>
                  </div>
                  <p className="text-[11.5px] text-secondary-foreground leading-relaxed">
                    SAMR/GSXT equity tree (Structure A/B/C), 3-year ZXGKW courts, HK ICRIS PI bank
                    check &amp; 2–3 backup plants.
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-border flex flex-wrap items-center gap-2">
                <a
                  href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                  download
                  className="h-8 px-3 rounded-md border border-border bg-background hover:bg-accent text-foreground text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  5-Page Sample PDF
                </a>
                <button
                  type="button"
                  onClick={() => navigate('/order-intake')}
                  className="h-8 px-3 rounded-md border border-border bg-background hover:bg-accent text-foreground text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-trend-green" />
                  Order Intake Portal
                </button>
              </div>
            </aside>
          </div>

          {/* Full-Width 4-Pillar Trust Strip (Balanced 12-Col Alignment) */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-foreground">24h Cert · 48–72h Dossier</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Business-hour SLA from Order Intake
                </div>
              </div>
            </div>
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <Scale className="w-4 h-4 text-info shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-foreground">Strict Fact / Inference Split</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Confidence scores, zero guesswork
                </div>
              </div>
            </div>
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <Lock className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-foreground">100% Refund Guarantee</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Full refund if untraceable or late
                </div>
              </div>
            </div>
            <div className="dir-card p-3.5 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-warning shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-foreground">Mutual NDA &amp; Tax Invoice</div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  30-day automatic document purge
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* SECTION 1: WE VERIFY VS WHAT THIS IS NOT */}
        <section>
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              Clear Scope: What Each Report Covers vs. Explicit Exclusions
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Built for solo DTC brand founders, Amazon FBA sellers, and SMB importers wiring
              $10,000–$200,000+ to new suppliers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="dir-card p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-trend-green mb-3 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> What Every Verification Report Covers
              </div>
              <ul className="space-y-3 text-sm text-secondary-foreground">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Official Chinese Corporate Profile:</strong>{' '}
                    Legal name, credit code, paid-in capital, registered address type (industrial
                    park vs. office suite), and statutory manufacturing vs. trading scope.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Affiliate &amp; Parent Plant Linkage:</strong>{' '}
                    Shareholder cross-checks to determine whether an export subsidiary shares
                    ownership with an active domestic manufacturing plant.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">
                      3-Year Legal, Judicial Auction &amp; Tax Screening:
                    </strong>{' '}
                    Public court disputes, active enforcement orders, dishonest debtor flags,
                    judicial auctions of factory machinery or plant premises, corporate tax arrears
                    / tax violations, and abnormal-operations listings.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Landmark className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">
                      Pre-Wire PI &amp; Beneficiary Alignment Check:
                    </strong>{' '}
                    Cross-checking whether your Proforma Invoice beneficiary (mainland corporate or
                    Hong Kong offshore entity) shares verifiable ownership/director linkage with the
                    contracting Chinese factory—flagging unrelated shell accounts and BEC
                    bank-switch scams.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">
                      Pre-Wire Checklist + 2–3 Alternative Plants:
                    </strong>{' '}
                    Custom video-walkthrough steps plus 2–3 publicly verifiable domestic
                    manufacturers in the same industrial cluster as backup leverage.
                  </span>
                </li>
              </ul>
            </div>

            <div className="dir-card p-6">
              <div className="text-xs font-semibold uppercase tracking-wider text-warning mb-3 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4" /> Explicit Boundaries (What This Is NOT)
              </div>
              <ul className="space-y-3 text-sm text-secondary-foreground">
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Not a Sourcing Agent / Broker:</strong> We
                    never take hidden factory commissions, negotiate rebates behind your back, or
                    touch your merchandise payment.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">No Reckless “Fake Factory” Labels:</strong>{' '}
                    Public social-security headcount can lag or sit in an affiliated plant. We report
                    verifiable facts, state confidence levels, and guide final verification.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Not On-Site QC or Legal Counsel:</strong>{' '}
                    This desk due-diligence report complements—but does not replace—physical
                    pre-shipment inspection (AQL QC) or formal legal advice.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">No Resold Third-Party SaaS Exports:</strong>{' '}
                    We do not resell scraped contact lists or unauthorized SaaS database exports.
                    Every report is an on-demand research dossier built from legal public records
                    and your submitted documents.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 2: INTERACTIVE REDACTED SAMPLE REPORT PREVIEW */}
        <section id="sample-preview" className="scroll-mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
                Inspect Before You Buy
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Interactive Preview: Redacted Verification Report
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                Example case: A $42,000 drinkware order quoted by a Ningbo export entity—and how
                shareholder cross-checking uncovered its real Yongkang parent plant.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto shrink-0">
              <a
                href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                download
                data-placement="verification-sample-download"
                className="h-9 px-3.5 rounded-md border border-border bg-card hover:border-ring text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                Drinkware Sample (5p PDF)
              </a>
              <a
                href="/downloads/SinoDossier-Sample-Medical-Device-OEM-Redacted.pdf"
                download
                data-placement="verification-medical-sample-download"
                className="h-9 px-3.5 rounded-md border border-border bg-card hover:border-ring text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-trend-green" />
                Medical/FDA OEM Sample (3p PDF)
              </a>
            </div>
          </div>

          <div className="dir-card overflow-hidden">
            {/* Report Header Bar */}
            <div className="px-5 py-3.5 border-b border-border bg-secondary/50 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 font-mono text-foreground">
                <Building2 className="w-4 h-4 text-primary" />
                <span>CASE #SD-SV-2026-SAMPLE-01 · Ningbo [REDACTED] Imp &amp; Exp Co., Ltd.</span>
              </div>
              <span className="text-muted-foreground font-mono">Timestamp: 2026-11-18 UTC+8</span>
            </div>

            {/* 3 Layer Tabs */}
            <div className="px-5 pt-4 border-b border-border flex flex-wrap gap-2">
              {(
                [
                  { id: 'facts', label: '1. Verified Public Facts' },
                  { id: 'inference', label: '2. Inference & Risk Rating' },
                  { id: 'checklist', label: '3. Pre-Wire Checklist & Backups' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSampleTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
                    sampleTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-5 sm:p-6">
              {sampleTab === 'facts' && (
                <div className="space-y-4">
                  <div className="overflow-x-auto rounded-md border border-border">
                    <table className="w-full text-left border-collapse text-xs sm:text-sm">
                      <thead>
                        <tr className="bg-secondary/60 border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                          <th className="py-2.5 px-3.5 font-medium">Public Registry Field</th>
                          <th className="py-2.5 px-3.5 font-medium text-foreground">
                            Quoted Contracting Entity (PI)
                          </th>
                          <th className="py-2.5 px-3.5 font-medium text-primary">
                            Discovered Linked Parent Plant
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border text-xs">
                        <tr>
                          <td className="py-2.5 px-3.5 font-medium text-foreground">
                            Registered Legal Entity
                          </td>
                          <td className="py-2.5 px-3.5 text-secondary-foreground">
                            Ningbo [REDACTED] Imp &amp; Exp Co., Ltd. (Est. 2021)
                          </td>
                          <td className="py-2.5 px-3.5 text-foreground font-medium">
                            Yongkang [REDACTED] Metal Products Co., Ltd. (Est. 2016)
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3.5 font-medium text-foreground">
                            Address Type
                          </td>
                          <td className="py-2.5 px-3.5 text-secondary-foreground">
                            Commercial office suite (Haishu, Ningbo)
                          </td>
                          <td className="py-2.5 px-3.5 text-foreground">
                            Industrial park workshop (Hardware Zone, Yongkang)
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3.5 font-medium text-foreground">
                            Business Scope
                          </td>
                          <td className="py-2.5 px-3.5 text-warning">
                            Wholesale &amp; Import/Export only (No manufacturing)
                          </td>
                          <td className="py-2.5 px-3.5 text-trend-green">
                            Explicit manufacturing &amp; processing of vacuum flasks
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3.5 font-medium text-foreground">
                            Disclosed Social-Security Staff*
                          </td>
                          <td className="py-2.5 px-3.5 font-mono text-secondary-foreground">
                            4 (2025 annual report)
                          </td>
                          <td className="py-2.5 px-3.5 font-mono text-foreground">
                            84 (2025 annual report)
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3.5 font-medium text-foreground">
                            Public IP &amp; Certificates
                          </td>
                          <td className="py-2.5 px-3.5 text-secondary-foreground">
                            0 patents · 1 trademark
                          </td>
                          <td className="py-2.5 px-3.5 text-foreground">
                            17 patents · Valid BSCI / ISO 9001 through 2027-05
                          </td>
                        </tr>
                        <tr>
                          <td className="py-2.5 px-3.5 font-medium text-foreground">
                            3-Year Judicial / Abnormal List
                          </td>
                          <td className="py-2.5 px-3.5 text-trend-green">
                            0 active enforcements · 0 abnormal flags
                          </td>
                          <td className="py-2.5 px-3.5 text-secondary-foreground">
                            1 settled contract dispute (2023) · 0 active enforcements
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    *Headcount note: Single-entity social-security filings do not include affiliate
                    factory staff or dispatched workers. Full client deliveries include timestamped
                    registry screenshots for each line item.
                  </p>
                </div>
              )}

              {sampleTab === 'inference' && (
                <div className="space-y-4 text-sm text-secondary-foreground">
                  <div className="p-4 rounded-md bg-background border border-border space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-foreground">
                        Entity Profile Assessment
                      </span>
                      <span className="px-2 py-0.5 rounded-sm border border-primary text-primary text-[11px] font-mono">
                        Confidence: High
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      Public registry records indicate the quoted Ningbo entity operates primarily
                      as a <strong className="text-foreground">trading / export arm</strong>, and
                      its independent manufacturing capability requires further verification.
                      However, shareholder cross-checks confirm the 70% majority owner also holds
                      65% equity in the active Yongkang manufacturing plant—meaning this is likely a
                      legitimate factory-owned export subsidiary rather than a blind third-party
                      broker.
                    </p>
                  </div>

                  <div className="p-4 rounded-md bg-background border border-border space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-foreground">
                        Deposit &amp; Recourse Watch-Out
                      </span>
                      <span className="px-2 py-0.5 rounded-sm border border-warning text-warning text-[11px] font-mono">
                        Risk: Low-to-Moderate (Conditional)
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed">
                      The Ningbo export entity reports 0 RMB paid-in capital. While its onshore USD
                      corporate bank account matches the PI, legal recourse against the Ningbo
                      entity alone is limited unless the Yongkang parent plant confirms production
                      responsibility in writing before you wire the $12,600 deposit.
                    </p>
                  </div>
                </div>
              )}

              {sampleTab === 'checklist' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-4 rounded-md bg-background border border-border space-y-2.5">
                    <div className="font-semibold text-foreground">
                      5 Mandatory Pre-Wire Steps
                    </div>
                    <ol className="space-y-2 text-secondary-foreground list-decimal list-inside">
                      <li>
                        Request a written production confirmation stamped with the Yongkang plant’s
                        red company chop.
                      </li>
                      <li>
                        Run a 10-minute uncut live video call from the Yongkang gate nameplate into
                        the welding &amp; laser-logo lines.
                      </li>
                      <li>
                        Confirm the SWIFT beneficiary matches the contracting entity (reject
                        last-minute offshore switches).
                      </li>
                      <li>
                        Tie the 70% final balance to passing an independent AQL 2.5 PSI at the
                        Yongkang workshop address.
                      </li>
                      <li>
                        Confirm custom lid tooling ownership in writing given the plant’s 11 active
                        design patents.
                      </li>
                    </ol>
                  </div>

                  <div className="p-4 rounded-md bg-background border border-border space-y-2.5">
                    <div className="font-semibold text-foreground">
                      Publicly Verifiable Backup Manufacturers (2 Included)
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Screened in the Yongkang/Wuyi cluster (explicit manufacturing scope, &gt;50
                      disclosed staff, clean 3-year enforcement record) for buyer quote leverage:
                    </p>
                    <ul className="space-y-2 text-secondary-foreground text-xs">
                      <li className="p-2.5 rounded bg-card border border-border">
                        <div className="font-medium text-foreground">
                          1. Zhejiang [REDACTED] Vacuum Flask Co., Ltd.
                        </div>
                        <div className="text-muted-foreground mt-0.5">
                          Est. 2013 · Wuyi Industrial Park · 142 disclosed staff · 19 public patents
                        </div>
                      </li>
                      <li className="p-2.5 rounded bg-card border border-border">
                        <div className="font-medium text-foreground">
                          2. Yongkang [REDACTED] Drinkware Mfg Co., Ltd.
                        </div>
                        <div className="text-muted-foreground mt-0.5">
                          Est. 2015 · Yongkang Eco. Dev. Zone · 96 disclosed staff · Clean 3-yr
                          court record
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 2.5: 3-FILE EVIDENCE PACK + 4-WAY DECISION COMPARISON */}
        <section className="space-y-10">
          {/* 3-File Evidence Pack */}
          <div>
            <div className="mb-5">
              <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
                Primary Evidence · Not Generic AI Fluff
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                What’s Inside Your 3-File Verification Evidence Pack
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Generic AI prompts cannot verify Chinese shareholder trees or capture official
                registry proof. Every order delivers a structured 3-part dossier ready for action.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="dir-card p-5 space-y-2">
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
                  Clean PDF &amp; Notion dossier strictly separating Verified Facts, Analytical
                  Inference (with confidence ratings), Pre-Wire Checklist, and 2–3 backup plants.
                </p>
              </div>

              <div className="dir-card p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-md bg-secondary border border-border flex items-center justify-center">
                    <FolderArchive className="w-4 h-4 text-trend-green" />
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    02_Screenshots/
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  Timestamped Official Proof
                </h3>
                <p className="text-xs text-secondary-foreground leading-relaxed">
                  Original Chinese corporate registry captures, shareholder linkage graphs, and
                  3-year judicial/enforcement search screenshots stamped with the exact query date.
                </p>
              </div>

              <div className="dir-card p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-md bg-secondary border border-border flex items-center justify-center">
                    <Languages className="w-4 h-4 text-info" />
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground">
                    03_Bilingual.md
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-foreground">
                  EN / CN Supplier Outreach Scripts
                </h3>
                <p className="text-xs text-secondary-foreground leading-relaxed">
                  3 copy-paste bilingual email &amp; WeChat scripts to politely request a business
                  license, a parent-plant confirmation chop, and a 10-minute uncut live video tour.
                </p>
              </div>
            </div>
          </div>

          {/* 4-Way Decision Comparison Table */}
          <div>
            <div className="mb-4">
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                How We Compare Against DIY Checks, Agents &amp; On-Site Audits
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Use desk registry verification as your fast, conflict-free pre-deposit filter before
                spending thousands on samples, travel, or physical audits.
              </p>
            </div>

            <div className="dir-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-secondary/60 border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                      <th className="py-3 px-4 font-medium">Criteria</th>
                      <th className="py-3 px-4 font-medium">DIY English Search / Badges</th>
                      <th className="py-3 px-4 font-medium">Traditional Sourcing Agent</th>
                      <th className="py-3 px-4 font-medium">On-Site Physical Audit</th>
                      <th className="py-3 px-4 font-semibold text-primary">
                        SinoDossier Verification
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="py-3 px-4 font-medium text-foreground">Typical Cost</td>
                      <td className="py-3 px-4 text-secondary-foreground">$0 upfront</td>
                      <td className="py-3 px-4 text-warning">Often hidden 5%–15% markup</td>
                      <td className="py-3 px-4 text-secondary-foreground">$800 – $1,500+</td>
                      <td className="py-3 px-4 font-semibold text-foreground">
                        $99 Cert · $299 Full
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-foreground">Turnaround</td>
                      <td className="py-3 px-4 text-secondary-foreground">Hours of guesswork</td>
                      <td className="py-3 px-4 text-secondary-foreground">3–7 days</td>
                      <td className="py-3 px-4 text-secondary-foreground">1–2 weeks scheduling</td>
                      <td className="py-3 px-4 font-semibold text-trend-green">
                        24/7 Instant Automated bus. hrs
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-foreground">
                        Chinese Registry &amp; Parent Plant
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">Missed (language barrier)</td>
                      <td className="py-3 px-4 text-secondary-foreground">Rarely documented</td>
                      <td className="py-3 px-4 text-secondary-foreground">
                        Checks physical site only
                      </td>
                      <td className="py-3 px-4 font-semibold text-foreground">
                        Full shareholder &amp; scope proof
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-foreground">
                        Conflict of Interest
                      </td>
                      <td className="py-3 px-4 text-secondary-foreground">None</td>
                      <td className="py-3 px-4 text-warning">High (factory kickbacks)</td>
                      <td className="py-3 px-4 text-secondary-foreground">Low</td>
                      <td className="py-3 px-4 font-semibold text-trend-green">
                        Zero (100% buyer-funded)
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-foreground">Best Used When</td>
                      <td className="py-3 px-4 text-secondary-foreground">
                        Initial product browsing
                      </td>
                      <td className="py-3 px-4 text-secondary-foreground">
                        Full outsourced procurement
                      </td>
                      <td className="py-3 px-4 text-secondary-foreground">
                        $100k+ custom tooling / PSI
                      </td>
                      <td className="py-3 px-4 font-semibold text-primary">
                        Before wiring $10k–$200k deposit
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: STANDARDIZED DIGITAL REPORT PRICING ($99 & $299 ONLY) */}
        <section>
          <div className="mb-6">
            <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
              Standardized Digital Report Packages
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              Two Fixed-Scope One-Time PDF Reports — Clear Inputs, Deliverables &amp; SLA
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Purchase directly via Waffo Pancake (Merchant of Record), then submit your supplier name, PI,
              or certificate ID at{' '}
              <a
                href="/order-intake"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/order-intake');
                  }
                }}
                className="text-foreground underline hover:text-primary"
              >
                Order Intake
              </a>
              . {SITE_SLA.clockRule}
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
                  <span className="text-xs text-muted-foreground font-mono">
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
                      <strong>CNAS / CMA Scope:</strong> Verify lab{' '}
                      <code className="font-mono">Lxxxx</code> &amp; exact standard annex (EN 71 /
                      UL / UN38.3 / RoHS)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>Report Serial &amp; Tamper Screening:</strong> Official Chinese portal
                      lookup + PDF metadata &amp; issuing-lab confirmation
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>US/EU &amp; SAMR Match:</strong> FDA/510(k)/FCC/NANDO cross-check
                      &amp; holder vs. PI match
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>Timestamped Chinese portal captures (SHA-256) + EN/CN fix template</span>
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
                  onClick={() => trackEvent('verification_tier_select', { tier: 'cert-audit' })}
                  className="w-full h-10 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-opacity btn-primary-peach"
                >
                  Buy $99 Verification Report
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#request-pilot"
                  onClick={() => setPlan('cert-audit')}
                  className="block w-full text-center text-[11px] text-muted-foreground hover:text-foreground"
                >
                  Or request an optional free pre-order traceability check below ↓
                </a>
              </div>
            </div>

            {/* SKU 2: $299 China Supplier Registry & PI Verification Dossier */}
            <div className="dir-card p-6 border-border flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-sm bg-secondary border border-border text-foreground text-[11px] font-mono font-semibold">
                    {DIGITAL_REPORT_CATALOG['pilot-single'].code}
                  </span>
                  <span className="text-xs text-muted-foreground font-mono">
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
                      <strong>SAMR Equity Penetration:</strong> Paid-in capital, headcount, scope
                      &amp; parent-plant linkage (Structure A/B/C)
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>Court, Plant Auctions &amp; Tax:</strong> ZXGKW debtors, judicial
                      auctions of machinery/plants, Wenshu lawsuits &amp; tax arrears
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      <strong>HK ICRIS Offshore PI Check:</strong> Director/owner cross-check +
                      certificate red-flag summary
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>2–3 cluster alternative plant records + downloadable EN/CN templates</span>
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
                  onClick={() => trackEvent('verification_tier_select', { tier: 'pilot-single' })}
                  className="w-full h-10 rounded-md border border-ring bg-accent hover:bg-primary hover:text-primary-foreground text-foreground text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  Buy $299 Verification Dossier
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="#request-pilot"
                  onClick={() => setPlan('pilot-single')}
                  className="block w-full text-center text-[11px] text-muted-foreground hover:text-foreground"
                >
                  Or request an optional free pre-order traceability check below ↓
                </a>
              </div>
            </div>
          </div>

          {/* Pre-Checkout B2B Usage Boundary Notice */}
          <div className="mt-4 rounded-lg border border-border bg-card/60 px-5 py-3.5 text-xs text-secondary-foreground leading-relaxed">
            <strong className="text-foreground">Strict B2B Compliance Boundary:</strong>{' '}
            {CREEM_CONFIG.b2bBoundaryNotice}
          </div>

          {/* Primary-Source Verification Matrix (DIY/ChatGPT vs $99 vs $299) */}
          <div className="mt-6">
            <VerificationMatrix
              onSelectPlan={(selectedPlan, placement) => {
                setPlan(selectedPlan);
                if (selectedPlan === 'cert-audit') {
                  setPrimaryConcern(
                    'CE / FDA / FCC / UL / UN38.3 certificate & CNAS lab authenticity'
                  );
                }
                trackEvent('verification_tier_select', { tier: selectedPlan, placement });
                document.getElementById('request-pilot')?.scrollIntoView({ behavior: 'smooth' });
              }}
            />
          </div>

          {/* Merchant of Record Billing, Automated Tax Invoice & Refund Guarantee */}
          <div className="mt-4 dir-card p-4 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-secondary-foreground">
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
                apply.
              </span>
            </div>
            <a
              href="/refund"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  navigate('/refund');
                }
              }}
              className="inline-flex items-center gap-1.5 text-trend-green hover:underline font-medium shrink-0 cursor-pointer text-left"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>14-Day Refund &amp; Delivery SLA Guarantee →</span>
            </a>
          </div>
        </section>

        {/* SECTION 4: OPTIONAL PRE-ORDER TRACEABILITY CHECK & ORDER INTAKE */}
        <section id="request-pilot" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-primary">
              <ShieldAlert className="w-3.5 h-3.5" /> Optional Pre-Order Traceability Check
            </div>
            <h2 className="text-2xl font-semibold text-foreground tracking-tight">
              Not Sure If Your Supplier Is Traceable? Check First, or Submit a Paid Order
            </h2>
            <p className="text-sm text-secondary-foreground leading-relaxed">
              Already completed checkout via Waffo Pancake? Submit your Waffo Order ID directly on our{' '}
              <a
                href="/order-intake"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/order-intake');
                  }
                }}
                className="text-primary font-medium underline"
              >
                Post-Checkout Order Intake Portal →
              </a>
              . If you want to verify registry traceability before purchasing, use this optional
              free pre-check form:
            </p>

            <ol className="space-y-3 text-xs sm:text-sm text-secondary-foreground">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-secondary border border-border text-primary font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span>
                  <strong className="text-foreground">Purchase or Pre-Check:</strong> Order either
                  standardized PDF report directly via Waffo Pancake (100% refundable if untraceable), or
                  submit the supplier name/certificate here for an optional 2–4 business-hour
                  pre-check.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-secondary border border-border text-primary font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span>
                  <strong className="text-foreground">Submit Target Input:</strong> Provide your
                  supplier name (EN/CN), 18-digit USCC, PI, or certificate number via{' '}
                  <span className="font-mono text-foreground">/order-intake</span> or{' '}
                  <span className="font-mono text-foreground">{SITE_CONFIG.contactEmail}</span>.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-secondary border border-border text-primary font-mono text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span>
                  <strong className="text-foreground">
                    Digital PDF Delivery ({SITE_SLA.certReport} / {SITE_SLA.fullDossier}):
                  </strong>{' '}
                  Receive your standardized PDF report, timestamped official captures archive
                  (SHA-256), and EN/CN verification templates by email.
                </span>
              </li>
            </ol>

            <div className="p-4 rounded-md bg-card border border-border text-xs text-muted-foreground space-y-2">
              <div className="font-medium text-foreground flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-trend-green" /> Confidentiality, Mutual NDA &amp;
                30-Day Auto-Deletion
              </div>
              <p className="leading-relaxed">
                Your supplier names, Proforma Invoices, bank details, and product specs are never
                shared with any supplier or third party and never used to train external AI models.
              </p>
              <ul className="space-y-1 text-[11px] text-secondary-foreground pt-1 border-t border-border/70">
                <li>
                  • <strong className="text-foreground">Standard Mutual NDA:</strong>{' '}
                  <a
                    href={OPERATOR_IDENTITY.standardNdaPdfPath}
                    download
                    className="text-primary underline hover:opacity-90"
                  >
                    Download Standard Mutual NDA (PDF)
                  </a>{' '}
                  — countersigned before you share quotes or PIs.
                </li>
                <li>
                  • <strong className="text-foreground">30-Day Auto-Deletion:</strong> All
                  client-submitted documents are permanently purged 30 days after dossier delivery
                  (or immediately on request).
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7 dir-card p-6">
            {submitted ? (
              <div className="py-6 space-y-4 text-center">
                <div className="w-11 h-11 rounded-full bg-secondary border border-border flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-trend-green" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Verification Request Received
                </h3>
                {referenceId && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-background border border-border font-mono text-xs text-primary">
                    Reference ID: {referenceId}
                  </div>
                )}
                <p className="text-sm text-secondary-foreground max-w-md mx-auto leading-relaxed">
                  We have logged your verification request for{' '}
                  <strong className="text-foreground">{supplierName}</strong>. We will check
                  public-registry traceability immediately online and email{' '}
                  <strong className="text-foreground">{workEmail}</strong> before sending any
                  invoice.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={mailtoFallback}
                    className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 btn-primary-peach"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Also Send PI / License via Email
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="h-9 px-4 rounded-md border border-border bg-background hover:border-ring text-xs font-medium text-foreground cursor-pointer"
                  >
                    Submit Another Supplier
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} onFocus={handleFormStart} className="space-y-4">
                <div className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-secondary-foreground">
                  <strong className="text-foreground">Optional Free Pre-Order Check:</strong> Enter
                  your email and target supplier or certificate ID to confirm Chinese registry
                  traceability immediately online before purchasing via Waffo Pancake. Already paid?{' '}
                  <a
                    href="/order-intake"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate('/order-intake');
                      }
                    }}
                    className="text-foreground font-medium underline"
                  >
                    Use Order Intake instead →
                  </a>
                </div>
                {submitError && (
                  <div className="p-3 rounded-md border border-rose-500/40 bg-rose-500/10 text-xs text-rose-300 flex items-start justify-between gap-3">
                    <span>{submitError}</span>
                    <a
                      href={mailtoFallback}
                      className="underline font-medium shrink-0 text-foreground"
                    >
                      Email directly
                    </a>
                  </div>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">
                      Target Digital Report Package *
                    </label>
                    <select
                      value={plan === 'pilot-single' ? 'pilot-single' : 'cert-audit'}
                      onChange={(e) => setPlan(e.target.value as VerificationPlanId)}
                      className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                    >
                      <option value="cert-audit">
                        {DIGITAL_REPORT_CATALOG['cert-audit'].name} ($99 USD · 1 report)
                      </option>
                      <option value="pilot-single">
                        {DIGITAL_REPORT_CATALOG['pilot-single'].name} ($299 USD · 1 report)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="founder@yourbrand.com"
                      className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">
                      Target Supplier Name (EN/CN) or 18-Digit USCC *
                    </label>
                    <input
                      type="text"
                      required
                      value={supplierName}
                      onChange={(e) => setSupplierName(e.target.value)}
                      placeholder="e.g., Ningbo XYZ Imp & Exp Co., Ltd."
                      className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-foreground mb-1.5">
                      Certificate # / Lab Code or PI Note (Optional)
                    </label>
                    <input
                      type="text"
                      value={certReference}
                      onChange={(e) => setCertReference(e.target.value)}
                      placeholder="e.g., CNAS L1234, FDA #3006787036, CE/UN38.3"
                      className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                    />
                  </div>
                </div>

                {/* Collapsible Step-2 Optional Details (keeps first impression lightweight) */}
                <div className="rounded-md border border-border bg-background/50">
                  <button
                    type="button"
                    onClick={() => {
                      const next = !showOptionalDetails;
                      setShowOptionalDetails(next);
                      if (next) trackEvent('inquiry_optional_expand', { plan });
                    }}
                    className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-medium text-secondary-foreground hover:text-foreground cursor-pointer"
                  >
                    <span>
                      + Add optional details (Alibaba URL, order exposure, Mutual NDA request)
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        showOptionalDetails ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showOptionalDetails && (
                    <div className="px-3.5 pb-4 pt-2 border-t border-border space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-foreground mb-1.5">
                            Alibaba / 1688 / Website URL
                          </label>
                          <input
                            type="url"
                            value={supplierUrl}
                            onChange={(e) => setSupplierUrl(e.target.value)}
                            placeholder="https://..."
                            className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-foreground mb-1.5">
                            Estimated Order Exposure
                          </label>
                          <select
                            value={orderRange}
                            onChange={(e) => setOrderRange(e.target.value)}
                            className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                          >
                            <option value="< $10k USD">&lt; $10k USD</option>
                            <option value="$10k – $30k USD">$10k – $30k USD</option>
                            <option value="$30k – $100k USD">$30k – $100k USD</option>
                            <option value="$100k+ USD">$100k+ USD</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">
                          Primary Verification Goal
                        </label>
                        <select
                          value={primaryConcern}
                          onChange={(e) => setPrimaryConcern(e.target.value)}
                          className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                        >
                          <option value="CE / FDA / FCC / UL / UN38.3 certificate & CNAS lab authenticity">
                            CE / FDA / FCC / UL / UN38.3 certificate &amp; CNAS lab authenticity
                          </option>
                          <option value="Factory vs. trading company">
                            Factory vs. trading company
                          </option>
                          <option value="PI bank beneficiary / HK offshore mismatch">
                            PI bank beneficiary / HK offshore mismatch
                          </option>
                          <option value="Judicial auctions & tax arrears">
                            Judicial auctions &amp; tax arrears
                          </option>
                          <option value="EU GPSR / origin transshipment compliance">
                            EU GPSR / origin transshipment compliance
                          </option>
                          <option value="Verify before wiring deposit">
                            Verify before wiring deposit
                          </option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-foreground mb-1.5">
                          Additional Notes (Optional)
                        </label>
                        <textarea
                          rows={2}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Product category, HK beneficiary name, or urgent deadline..."
                          className="w-full p-2.5 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground resize-none focus:outline-none focus:border-ring"
                        />
                      </div>

                      <div className="p-3 rounded-md border border-border bg-card/60 space-y-2">
                        <div className="text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
                          Optional Confidentiality Option
                        </div>
                        <label className="flex items-start gap-2 text-xs text-secondary-foreground cursor-pointer">
                          <input
                            type="checkbox"
                            checked={requestNda}
                            onChange={(e) => setRequestNda(e.target.checked)}
                            className="mt-0.5"
                          />
                          <span>
                            <strong className="text-foreground">Optional Mutual NDA:</strong> Send
                            countersigned Standard Mutual NDA before I attach PI/quotes.
                          </span>
                        </label>
                      </div>
                    </div>
                  )}
                </div>

                <label className="flex items-start gap-2 text-xs text-muted-foreground cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedTerms}
                    onChange={(e) => setAgreedTerms(e.target.checked)}
                    required
                    className="mt-0.5"
                  />
                  <span>
                    I confirm this inquiry is for B2B commercial supplier due diligence only (not a
                    consumer report, people-search, or personal background check) and acknowledge the
                    Terms of Service and Refund Policy.
                  </span>
                </label>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center gap-1.5 transition-opacity cursor-pointer disabled:opacity-60 btn-primary-peach"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submitting ? 'Submitting...' : 'Request Free Traceability Check'}
                  </button>
                  <a
                    href={mailtoFallback}
                    className="h-10 px-4 rounded-md border border-border bg-background hover:border-ring text-xs font-medium text-secondary-foreground hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Email Directly Instead
                  </a>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* SECTION 5: FAQS */}
        <section>
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <div className="space-y-2.5">
            {SUPPLIER_VERIFICATION_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="bg-card border border-border rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 text-sm font-medium text-foreground cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-2 border-t border-border text-sm text-secondary-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 6: COMPLIANCE DISCLAIMER & CORRECTION CHANNEL */}
        <section className="rounded-lg bg-card border border-border p-5 sm:p-6 space-y-3 text-xs text-muted-foreground leading-relaxed">
          <div className="text-foreground font-semibold text-sm flex items-center gap-2">
            <Scale className="w-4 h-4 text-primary" />
            Compliance, Methodology Disclaimer &amp; Supplier Correction Channel
          </div>
          <p>
            <strong className="text-foreground">Commercial Due-Diligence Disclaimer:</strong>{' '}
            SinoDossier Verification reports are compiled strictly from legally accessible public
            commercial registries and client-provided documents as of the report timestamp. Reports
            clearly distinguish verifiable facts from analytical inferences and do not constitute
            legal advice, financial audits, physical product inspections, or transaction guarantees.
          </p>
          <p>
            <strong className="text-foreground">Right of Correction:</strong> Public corporate
            registries may experience update lags or omit private subcontracting agreements. Any
            supplier believing a cited public fact in a SinoDossier report is inaccurate or
            outdated may submit official supporting documentation to{' '}
            <a
              href={`mailto:${SITE_CONFIG.correctionEmail}`}
              className="text-primary hover:underline font-mono"
            >
              {SITE_CONFIG.correctionEmail}
            </a>{' '}
            for prompt review and factual correction.
          </p>
        </section>
      </div>
    </div>
  );
};
