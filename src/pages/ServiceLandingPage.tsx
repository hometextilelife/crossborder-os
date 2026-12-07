import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Download,
  FileBadge2,
  FileText,
  Landmark,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { CREEM_CONFIG, getCreemCheckoutUrl } from '../config/checkout';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';
import type { VerificationPlanId } from './SupplierVerificationPage';

export type ServiceSlug =
  | 'china-certificate-verification'
  | 'hong-kong-company-verification'
  | 'pre-payment-due-diligence';

export interface ServiceLandingSpec {
  slug: ServiceSlug;
  route: RoutePath;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  specBox: {
    whatYouGet: string;
    turnaround: string;
    fixedFee: string;
    guarantee: string;
  };
  primaryPlan: VerificationPlanId;
  primaryCtaLabel: string;
  creemCheckoutUrl: string;
  creemCtaLabel: string;
  questionBlocks: Array<{
    h2: string;
    body: string;
  }>;
  controlPoints: Array<{
    title: string;
    detail: string;
  }>;
  inScope: string[];
  outOfScope: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const SERVICE_LANDING_SPECS: Record<ServiceSlug, ServiceLandingSpec> = {
  'china-certificate-verification': {
    slug: 'china-certificate-verification',
    route: '/services/china-certificate-verification',
    seoTitle: 'China Certificate & CNAS Lab Verification Report ($99 · 24 Bus. Hrs) | SinoDossier',
    seoDescription:
      'Standardized $99 PDF verification report for Chinese CE, FDA 510(k), FCC, UL, RoHS & UN38.3 test reports. Delivered instantly via automated software with 100% refund if untraceable.',
    eyebrow: 'Digital Software Report · Instant Delivery',
    h1: 'China Certificate & CNAS Lab Verification Report (CE, FDA, FCC, UL & UN38.3)',
    lead: 'Confirm whether the test report or compliance PDF your Chinese supplier emailed is genuine, issued by an actively accredited CNAS/CMA or Notified Body lab, and legally tied to the factory on your Proforma Invoice—before Amazon FBA suspends your listing or customs holds your container.',
    specBox: {
      whatYouGet:
        'Standardized PDF Verification Report, timestamped CNAS/FDA/EUDAMED/NANDO portal captures (SHA-256 hashed), PDF tamper screening, and Pass/Hold verdict.',
      turnaround: 'instant automated delivery from complete Order Intake (24/7 Automated Digital Platform).',
      fixedFee: '$99 USD one-time (1 report).',
      guarantee:
        '100% full refund if untraceable, unstarted within 14 days, or instant automated SLA is missed · Mutual NDA.',
    },
    primaryPlan: 'cert-audit',
    primaryCtaLabel: 'Optional Free Pre-Order Check',
    creemCheckoutUrl: getCreemCheckoutUrl('cert-audit'),
    creemCtaLabel: 'Buy $99 Verification Report',
    questionBlocks: [
      {
        h2: 'How does this differ from scanning a QR code on a Chinese test report?',
        body: 'Counterfeit Shenzhen test reports routinely print QR codes pointing to lookalike third-party verification domains (not the lab’s official CNAS-listed domain) or recycle another factory’s genuine FDA 510(k) / CE number onto a Photoshopped PDF. SinoDossier never trusts links printed inside the PDF—we independently look up the laboratory’s official CNAS/CMA record, verify that its active accreditation scope covers your exact EN/IEC/UL/ASTM standard, inspect PDF creation metadata, and verify the report serial directly via the lab’s official registry or published switchboard.',
      },
      {
        h2: 'What puts a China certificate audit on hold?',
        body: 'An audit triggers a Hold or High-Risk verdict when: (1) the certificate holder name does not match the Chinese exporter issuing your Proforma Invoice and no OEM authorization chain exists; (2) the issuing Chinese lab lacks active CNAS/CMA accreditation for the specific standard cited (for example, accredited only for basic EMC but issuing a lithium-battery UN38.3 or medical report); (3) an EU CE “certificate” was issued by a non-Notified Body consultancy; or (4) FDA registration paperwork is presented as if it were FDA 510(k) clearance.',
      },
    ],
    controlPoints: [
      {
        title: 'CNAS / CMA Lab Scope Audit',
        detail:
          'Verify active status and exact accredited test-standard scope on las.cnas.org.cn and cx.cnca.cn—not just whether a lab code exists.',
      },
      {
        title: 'Report Serial & Tamper Forensics',
        detail:
          'Cross-check report serial number, issue date, and PDF creator metadata to detect Photoshopped dates, swapped model numbers, or cloned templates.',
      },
      {
        title: 'Holder vs. Contracting Entity Match',
        detail:
          'Confirm the certificate applicant/manufacturer matches the legal entity on your Proforma Invoice—exposing unauthorized broker borrowing.',
      },
      {
        title: 'US FDA 510(k) & Establishment Cross-Check',
        detail:
          'Validate K-numbers, cleared device descriptions, decision dates, and active establishment status directly against official FDA open registries.',
      },
      {
        title: 'EU NANDO Notified Body & EUDAMED Check',
        detail:
          'Confirm 4-digit EU Notified Body designation for MDR, LVD, EMC, Toy, or Machinery directives and check EUDAMED CN-MF manufacturer SRNs.',
      },
      {
        title: 'FCC ID & US CPSC Recall Screening',
        detail:
          'Match FCC grantee code and model against FCC OET EAS filings and screen your product category against official US CPSC China-origin recalls.',
      },
    ],
    inScope: [
      'CNAS / CMA active accreditation status and standard-by-standard lab scope verification',
      'Serial authenticity verification via official SGS, TÜV, Intertek, UL, CNAS, FDA, EUDAMED & FCC portals',
      'Applicant / manufacturer entity alignment against your supplier’s Proforma Invoice',
      'PDF metadata integrity screening and written Pass / Hold / Do-Not-Ship recommendation',
    ],
    outOfScope: [
      'Physical re-testing of product samples in a laboratory (we audit existing documents & lab authority)',
      'Issuing new CE, FDA, UL, or CPC certificates on a factory’s behalf',
      'On-site factory AQL carton sampling or pre-shipment physical inspection',
      'Customs brokerage or legal representation before Amazon or border authorities',
    ],
    faqs: [
      {
        q: 'What do I need to submit after purchasing the $99 report?',
        a: 'Submit your Waffo Order ID and the certificate/test report PDF (or certificate serial number + supplier name) at /order-intake or email support@sinodossier.com. Delivery takes instant automated delivery from complete input.',
      },
      {
        q: 'What if the certificate or lab cannot be traced in official Chinese portals?',
        a: 'If your submitted certificate or lab code is untraceable in official registries, or if we miss our instant automated delivery SLA, we issue a 100% full refund via Waffo Pancake.',
      },
      {
        q: 'Do you accept commissions from Chinese testing labs or factories?',
        a: 'Never. SinoDossier is 100% buyer-funded with zero factory or lab commissions, kickbacks, or referral fees.',
      },
    ],
  },

  'hong-kong-company-verification': {
    slug: 'hong-kong-company-verification',
    route: '/services/hong-kong-company-verification',
    seoTitle: 'Hong Kong Company Verification for China Suppliers (ICRIS & PI) | SinoDossier',
    seoDescription:
      'Before wiring a deposit to a Hong Kong bank account for a Mainland China factory, verify HK ICRIS filings, directors, shareholders & Mainland factory equity linkage.',
    eyebrow: 'Digital Report · Hong Kong PI & ICRIS Verification',
    h1: 'Hong Kong Company Verification for a Mainland China Supplier',
    lead: 'When a Mainland Chinese factory asks you to wire a $10,000–$200,000+ deposit to a Hong Kong Limited company on the Proforma Invoice, SinoDossier verifies the Hong Kong entity at the Companies Registry (ICRIS), checks directors and shareholders, and confirms whether it is legally tied to the Mainland manufacturer.',
    specBox: {
      whatYouGet:
        'Hong Kong Companies Registry (ICRIS) entity profile, director/shareholder alignment check against Mainland SAMR records, PI SWIFT review & risk verdict inside our 3-piece PDF Dossier.',
      turnaround: 'instant automated delivery from complete Order Intake (24/7 Automated Digital Platform).',
      fixedFee:
        '$299 USD one-time (1 report — China Supplier Registry & PI Verification Dossier).',
      guarantee:
        '100% full refund if untraceable, unstarted within 14 days, or 72 business-hour SLA is missed · Mutual NDA · 30-day automatic PI purge.',
    },
    primaryPlan: 'pilot-single',
    primaryCtaLabel: 'Optional Free Pre-Order Check',
    creemCheckoutUrl: getCreemCheckoutUrl('pilot-single'),
    creemCtaLabel: 'Buy $299 Verification Dossier',
    questionBlocks: [
      {
        h2: 'Why do Mainland Chinese factories invoice through a Hong Kong company—and when is it dangerous?',
        body: 'Many legitimate Chinese manufacturers use a Hong Kong Limited entity to receive USD/EUR wire transfers smoothly outside Mainland FX controls. However, wire-fraud rings, unlinked trading brokers, and compromised sales-rep email accounts exploit the exact same pattern—substituting a freshly registered Hong Kong shell company with zero ownership tie to the factory. Once a SWIFT wire lands in an unrelated Hong Kong account, recovery is virtually impossible.',
      },
      {
        h2: 'How does SinoDossier tie the Hong Kong beneficiary back to the Mainland factory?',
        body: 'We pull official Hong Kong Companies Registry (ICRIS) records—checking exact CR/BR status (Live vs. Dissolved), incorporation date, registered address, and director/shareholder filings (NNC1 / NAR1)—and cross-match those names and corporate shareholders directly against Mainland China SAMR/GSXT legal representative, shareholder, and Ultimate Beneficial Owner (UBO) records. We then compare the Proforma Invoice beneficiary name and SWIFT bank details word-for-word against the verified entities.',
      },
    ],
    controlPoints: [
      {
        title: 'Hong Kong ICRIS Registry Status',
        detail:
          'Verify exact Company Registration (CR) number, live legal standing, incorporation age, and historical name changes at the Hong Kong Companies Registry.',
      },
      {
        title: 'Director & Shareholder Cross-Match',
        detail:
          'Extract HK director and shareholder names from statutory filings and compare them against the Mainland factory’s SAMR legal representative and owners.',
      },
      {
        title: 'Shell-Company Age & Address Screening',
        detail:
          'Flag newly formed HK shells (<6 months old) demanding large upfront deposits and distinguish secretarial addresses from real operating offices.',
      },
      {
        title: 'Proforma Invoice SWIFT Alignment',
        detail:
          'Check beneficiary legal name, bank jurisdiction, and contracting party consistency to stop Business Email Compromise (BEC) account swaps.',
      },
      {
        title: 'Mainland Parent-Plant Equity Trace',
        detail:
          'Classify the relationship under Structure A (Direct Factory), Structure B (Owner-Linked HK Export Arm), or Structure C (Unlinked Third-Party Shell).',
      },
      {
        title: 'Negotiator Contact Verification',
        detail:
          'Cross-check the salesperson’s domain and contact trail against official public annual-report disclosures to confirm you are dealing with authorized staff.',
      },
    ],
    inScope: [
      'Hong Kong Companies Registry (ICRIS) entity status, incorporation date, and statutory director/shareholder records',
      'Cross-border alignment between the Hong Kong PI beneficiary and Mainland China SAMR/GSXT factory ownership',
      'Documentary review of Proforma Invoice wire instructions and SWIFT bank jurisdiction',
      'Mainland 3-year court enforcement, judicial plant auction, and tax-arrears screening on the linked factory',
    ],
    outOfScope: [
      'Accessing private Hong Kong bank account balances, account-number ownership lookups inside private banks, or transaction history',
      'Escrow custody, funds recovery, or SWIFT wire recall filings (must be executed by your sending bank)',
      'Personal background checks on private individuals outside public B2B corporate registry filings',
      'Legal counsel or contract drafting under Hong Kong or PRC law',
    ],
    faqs: [
      {
        q: 'Can you verify a Hong Kong beneficiary if I only have the Proforma Invoice PDF?',
        a: 'Yes. After purchasing the $299 China Supplier Registry & PI Verification Dossier, submit your Proforma Invoice showing the Hong Kong beneficiary name and Mainland supplier name at /order-intake (or email support@sinodossier.com).',
      },
      {
        q: 'What if the Hong Kong company is legitimate, but owned by a third-party trading broker?',
        a: 'We classify that as Structure C (Unlinked Intermediary), document the exact ownership gap, and give you bilingual EN/CN verification scripts to request direct factory authorization or amended payment terms before wiring.',
      },
      {
        q: 'How is my sensitive Proforma Invoice protected?',
        a: 'Every engagement is covered by our strict buyer confidentiality policy, optional Standard Mutual NDA, and automatic 30-day purge of all uploaded PIs and bank documents.',
      },
    ],
  },

  'pre-payment-due-diligence': {
    slug: 'pre-payment-due-diligence',
    route: '/services/pre-payment-due-diligence',
    seoTitle: 'China Supplier Registry & PI Verification Dossier ($299) | SinoDossier',
    seoDescription:
      'Standardized $299 B2B PDF dossier before wiring a deposit to a Chinese supplier (instant automated delivery). SAMR equity trace, Structure A/B/C check, 3-year court records & HK PI alignment.',
    eyebrow: 'Digital Software Dossier · Instant Delivery',
    h1: 'China Supplier Registry & PI Verification Dossier',
    lead: 'Know exactly who controls the production line and bank account before wiring a 30% deposit. SinoDossier verifies Mainland SAMR/GSXT registration, traces trading subsidiaries to parent factories (Structure A/B/C), screens 3-year court enforcements and judicial plant auctions, and checks Hong Kong PI alignment instantly via automated software.',
    specBox: {
      whatYouGet:
        '3-piece Standardized Digital Report Package: Executive PDF Dossier, timestamped official Chinese & HK portal captures (SHA-256), and EN/CN supplier verification templates.',
      turnaround: 'instant automated delivery from complete Order Intake (24/7 Automated Digital Platform).',
      fixedFee: '$299 USD one-time (1 report).',
      guarantee:
        '100% full refund if untraceable, unstarted within 14 days, or 72 business-hour SLA is missed · Mutual NDA.',
    },
    primaryPlan: 'pilot-single',
    primaryCtaLabel: 'Optional Free Pre-Order Check',
    creemCheckoutUrl: getCreemCheckoutUrl('pilot-single'),
    creemCtaLabel: 'Buy $299 Verification Dossier',
    questionBlocks: [
      {
        h2: 'How does SinoDossier differ from automated $20 company reports or Alibaba Verified badges?',
        body: 'Automated $20 registry dumps translate raw fields without checking whether a Shenzhen office-suite trading company actually shares ownership with the factory in the product photos, whether the plant is currently listed on a judicial auction platform, or whether the Hong Kong bank account on your PI belongs to the same controller. Similarly, platform badges are paid for by the supplier. SinoDossier is 100% buyer-funded and manually verifies every critical link against primary official Chinese and overseas registries.',
      },
      {
        h2: 'What does our Structure A / B / C ownership trace prove before you wire?',
        body: 'In China’s export supply chain, a trading-company name is not automatically a red flag—many genuine OEMs run a wholly-owned export subsidiary. Our dossier explicitly separates Structure A (Direct Licensed Manufacturer), Structure B (Parent-Plant Linked Export Subsidiary with documented equity or UBO overlap), and Structure C (Unlinked Trading Broker / Shell with zero public factory tie) so you know your real leverage before releasing deposit funds.',
      },
    ],
    controlPoints: [
      {
        title: 'SAMR / GSXT Legal Identity & USCC',
        detail:
          'Verify exact Chinese legal name, 18-digit Unified Social Credit Code, active standing, establishment age, paid-in capital, and manufacturing scope.',
      },
      {
        title: 'Structure A / B / C Equity Penetration',
        detail:
          'Trace corporate shareholders and legal representatives to confirm whether a trading entity is tied to a real parent factory or acting as an unlinked broker.',
      },
      {
        title: '3-Year Courts, Enforcements & Plant Auctions',
        detail:
          'Screen China Judgments Online, Supreme People’s Court enforcement & dishonest-debtor lists, judicial plant/equipment auctions, and tax arrears.',
      },
      {
        title: 'Industrial-Park vs. Office-Suite Address',
        detail:
          'Audit registered operating premises and headcount/social-insurance indicators to flag 2-person trading desks claiming 300-worker factory lines.',
      },
      {
        title: 'HK PI Beneficiary & Cert Holder Match',
        detail:
          'Cross-check Proforma Invoice bank beneficiary (Mainland or HK ICRIS) and any supplied CE/FDA/CNAS certificates against the verified factory entity.',
      },
      {
        title: 'Bilingual EN/CN Action Scripts',
        detail:
          'Receive tailored English/Chinese follow-up questions for the supplier’s negotiator plus a clear Go / Hold / Do-Not-Wire risk verdict.',
      },
    ],
    inScope: [
      'Full Mainland SAMR/GSXT corporate record, 18-digit USCC, paid-in capital, and licensed scope verification',
      'Shareholder & UBO equity linkage check (Structure A / B / C classification)',
      '3-year civil contract disputes, active enforcement orders, judicial plant auctions & tax arrears',
      'Hong Kong ICRIS beneficiary alignment and cross-registry FDA/EUDAMED/ANVISA/ANATEL check',
    ],
    outOfScope: [
      'Physical on-site factory visits, equipment witnessing (FAT), or pre-shipment AQL quality inspections',
      'Private bank account balances or confidential internal financial statements',
      'Personal background checks on individuals outside public B2B corporate records',
      'Supplier procurement agency work, freight forwarding, or factory-side commissions (strictly prohibited)',
    ],
    faqs: [
      {
        q: 'One supplier name is really enough to start?',
        a: 'Yes. Purchase the $299 report via Waffo Pancake and submit the supplier’s English or Chinese name, 18-digit USCC, or Proforma Invoice at /order-intake. If the target entity cannot be traced in official Chinese registries, we issue a 100% full refund.',
      },
      {
        q: 'How is the report delivered and how do I track progress?',
        a: 'Your completed PDF report, SHA-256 official portal captures archive, and bilingual EN/CN templates are emailed from support@sinodossier.com instantly via automated digital delivery of complete Order Intake. Quote your Waffo Order ID or Case Reference ID anytime for status updates.',
      },
      {
        q: 'What happens if the report contains a factual mismatch with the official portal?',
        a: 'Every cited fact includes its official source URL and timestamped screenshot. If any official portal fact on the UTC capture date does not match our dossier, or we miss our 72 business-hour SLA, we re-verify free of charge or issue a 100% full refund.',
      },
    ],
  },
};

interface ServiceLandingPageProps {
  slug: ServiceSlug;
  navigate: (path: RoutePath) => void;
  onVerifySupplier: (supplierName: string, plan?: VerificationPlanId) => void;
}

export const ServiceLandingPage: React.FC<ServiceLandingPageProps> = ({
  slug,
  navigate,
  onVerifySupplier,
}) => {
  const spec = SERVICE_LANDING_SPECS[slug];
  const otherServices = (Object.values(SERVICE_LANDING_SPECS) as ServiceLandingSpec[]).filter(
    (s) => s.slug !== slug
  );

  const handleLinkClick = (path: RoutePath) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="bg-background text-foreground">
      {/* HERO + 4-ROW ENGINEERING SPEC BOX */}
      <section className="border-b border-border bg-background">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-8 pb-12 sm:pt-12 sm:pb-14">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground"
          >
            <a
              href="/"
              onClick={handleLinkClick('/')}
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Home
            </a>
            <span>/</span>
            <a
              href="/supplier-verification"
              onClick={handleLinkClick('/supplier-verification')}
              className="hover:text-foreground transition-colors"
            >
              Verification Services
            </a>
            <span>/</span>
            <span className="text-foreground font-medium">{spec.eyebrow.replace(/^Service · /, '')}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 text-left">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-secondary border border-border text-[11px] font-mono uppercase tracking-wider text-secondary-foreground mb-4">
                <ShieldCheck className="w-3.5 h-3.5 text-trend-green" />
                <span className="text-foreground font-semibold">{spec.eyebrow}</span>
                <span>·</span>
                <span>100% Buyer-Funded</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-[1.12] text-foreground">
                {spec.h1}
              </h1>

              <p className="mt-4 text-sm sm:text-base text-secondary-foreground leading-relaxed max-w-2xl">
                {spec.lead}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    trackEvent('verification_cta_click', {
                      service: spec.slug,
                      placement: 'service-hero-verify-first',
                      plan: spec.primaryPlan,
                    });
                    onVerifySupplier('', spec.primaryPlan);
                  }}
                  className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center gap-2 transition-opacity cursor-pointer btn-primary-peach"
                >
                  <FileBadge2 className="w-4 h-4" />
                  {spec.primaryCtaLabel}
                </button>
                <a
                  href={spec.creemCheckoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('verification_cta_click', {
                      service: spec.slug,
                      placement: 'service-hero-creem-direct',
                      plan: spec.primaryPlan,
                    })
                  }
                  className="h-10 px-5 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-foreground text-sm font-medium inline-flex items-center gap-2 transition-colors"
                >
                  {spec.creemCtaLabel}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <p className="mt-2.5 text-xs text-muted-foreground">
                One supplier name, Proforma Invoice, or certificate number is enough to start.
                Zero upfront charge until traceability is confirmed.
              </p>
            </div>

            {/* Right 5 cols: 4-Row Institutional Audit Spec Card */}
            <aside
              aria-label="Service specification"
              className="lg:col-span-5 rounded-lg border border-border bg-card p-5 text-left"
            >
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-foreground">
                  Audit Specification
                </span>
                <span className="text-[11px] font-mono text-trend-green font-medium">
                  Fixed-Fee · B2B Digital Report
                </span>
              </div>

              <dl className="mt-3 divide-y divide-border text-xs">
                <div className="py-2.5 grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    What you get
                  </dt>
                  <dd className="col-span-8 text-foreground leading-relaxed">
                    {spec.specBox.whatYouGet}
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    Turnaround
                  </dt>
                  <dd className="col-span-8 text-foreground leading-relaxed">
                    {spec.specBox.turnaround}
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    Fixed Fee
                  </dt>
                  <dd className="col-span-8 text-foreground leading-relaxed">
                    {spec.specBox.fixedFee}
                  </dd>
                </div>
                <div className="py-2.5 grid grid-cols-12 gap-2">
                  <dt className="col-span-4 font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    Guarantee
                  </dt>
                  <dd className="col-span-8 text-foreground leading-relaxed">
                    {spec.specBox.guarantee}
                  </dd>
                </div>
              </dl>

              <div className="mt-3.5 pt-3.5 border-t border-border flex flex-wrap items-center gap-2">
                <a
                  href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                  download
                  className="h-8 px-3 rounded-md border border-border bg-background hover:bg-accent text-foreground text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-primary" />
                  5-Page Sample Dossier (PDF)
                </a>
                <a
                  href="/downloads/SinoDossier-Scope-and-Fee-Sheet.pdf"
                  download
                  className="h-8 px-3 rounded-md border border-border bg-background hover:bg-accent text-foreground text-[11px] font-medium inline-flex items-center gap-1.5 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5 text-primary" />
                  1-Page Scope &amp; Fee Sheet
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* BUYER-QUESTION H2 EXPLAINERS (GEO & CONVERSION OPTIMIZED) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {spec.questionBlocks.map((block) => (
            <article key={block.h2} className="rounded-lg border border-border bg-card p-6">
              <h2 className="text-base sm:text-lg font-semibold text-foreground leading-snug">
                {block.h2}
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                {block.body}
              </p>
            </article>
          ))}
        </section>

        {/* 6 CONTROL POINTS AUDITED */}
        <section>
          <div className="mb-5">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Primary-Source Control Points
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              What SinoDossier Verifies Against Official Records
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {spec.controlPoints.map((cp, idx) => (
              <div key={cp.title} className="rounded-lg border border-border bg-card p-5">
                <div className="text-[11px] font-mono text-primary font-semibold mb-2">
                  CONTROL POINT 0{idx + 1}
                </div>
                <h3 className="text-sm font-semibold text-foreground">{cp.title}</h3>
                <p className="mt-2 text-xs text-secondary-foreground leading-relaxed">
                  {cp.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* SCOPE BOUNDARIES: IN SCOPE VS EXPLICITLY EXCLUDED */}
        <section className="rounded-lg border border-border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-border">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Explicit Boundaries · Zero Overclaiming
              </div>
              <h2 className="mt-1 text-lg sm:text-xl font-semibold text-foreground">
                What Can Be Verified Remotely — And What Cannot
              </h2>
            </div>
            <a
              href="/downloads/SinoDossier-Standard-Mutual-NDA.pdf"
              download
              className="h-8 px-3 rounded-md border border-border bg-background hover:bg-accent text-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-primary" />
              Standard Mutual NDA (PDF)
            </a>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-md border border-border bg-background p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-trend-green mb-2.5">
                Verified From Official Records (Included)
              </div>
              <ul className="space-y-2 text-secondary-foreground leading-relaxed">
                {spec.inScope.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-border bg-background p-4">
              <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-warning mb-2.5">
                Outside Remote Desk Scope (Excluded)
              </div>
              <ul className="space-y-2 text-secondary-foreground leading-relaxed">
                {spec.outOfScope.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section>
          <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {spec.faqs.map((faq) => (
              <div key={faq.q} className="rounded-lg border border-border bg-card p-5">
                <h3 className="text-sm font-semibold text-foreground leading-snug">{faq.q}</h3>
                <p className="mt-2 text-xs text-secondary-foreground leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* RELATED SERVICES + CREEM BILLING STRIP */}
        <section className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {otherServices.map((other) => (
              <a
                key={other.slug}
                href={other.route}
                onClick={handleLinkClick(other.route)}
                className="dir-card p-5 flex items-center justify-between gap-4 group"
              >
                <div>
                  <div className="text-[11px] font-mono text-muted-foreground">{other.eyebrow}</div>
                  <div className="mt-1 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {other.h1}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-primary shrink-0" />
              </a>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-card px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs text-secondary-foreground">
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
                  href={CREEM_CONFIG.customerPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline"
                >
                  {CREEM_CONFIG.customerPortalLabel}
                </a>
                .
              </span>
            </div>
            <a
              href="/tools/cert-check"
              onClick={handleLinkClick('/tools/cert-check')}
              className="inline-flex items-center gap-1.5 text-primary hover:underline font-medium shrink-0"
            >
              <Landmark className="w-3.5 h-3.5" />
              Try Free Registry &amp; CPSC Recall Lookup →
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
