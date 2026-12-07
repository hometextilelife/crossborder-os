import React from 'react';
import { ArrowRight, CheckCircle2, Clock, FileCheck2, Lock, Scale, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SITE_METRICS, SITE_SLA } from '../config/metrics';
import { CREEM_CONFIG, DIGITAL_REPORT_CATALOG } from '../config/checkout';
import { OPERATOR_IDENTITY } from '../config/identity';
import type { RoutePath } from '../components/Navbar';

interface LegalPageProps {
  navigate: (path: RoutePath) => void;
}

const makeSpaLinkHandler =
  (navigate: (path: RoutePath) => void, path: RoutePath) =>
  (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

export const RefundPolicyPage: React.FC<LegalPageProps> = ({ navigate }) => (
  <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
    <div>
      <div className="inline-flex items-center gap-2 text-xs font-medium text-trend-green bg-card border border-border px-3 py-1 rounded-sm mb-4">
        <ShieldCheck className="w-3.5 h-3.5" />
        Written Buyer Protection · 100% Refund Guarantee
      </div>
      <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        Refund Policy &amp; Digital Delivery Guarantee
      </h1>
      <p className="mt-3 text-sm sm:text-base text-secondary-foreground leading-relaxed">
        Clear, no-fine-print refund rules for SinoDossier’s two standardized one-time digital PDF
        report products:{' '}
        <strong className="text-foreground">
          {DIGITAL_REPORT_CATALOG['cert-audit'].name} ($99 USD)
        </strong>{' '}
        and{' '}
        <strong className="text-foreground">
          {DIGITAL_REPORT_CATALOG['pilot-single'].name} ($299 USD)
        </strong>
        . All payments, tax receipts, and refunds are processed by{' '}
        <strong className="text-foreground">{CREEM_CONFIG.merchantOfRecordName}</strong> as
        Merchant of Record.
      </p>
    </div>

    <div className="dir-card p-6 sm:p-8 space-y-6 text-sm text-secondary-foreground leading-relaxed">
      <section>
        <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-trend-green" />
          1. 14-Day Full Refund for Unstarted Orders &amp; Untraceable Targets
        </h2>
        <p>
          Any one-time digital report order purchased via Waffo Pancake is eligible for a{' '}
          <strong className="text-foreground">100% full refund within 14 calendar days</strong> of
          purchase if report generation has not yet started. In addition, if you submit target
          supplier or certificate details at{' '}
          <a
            href="/order-intake"
            onClick={makeSpaLinkHandler(navigate, '/order-intake')}
            className="text-foreground underline hover:text-primary"
          >
            Order Intake
          </a>{' '}
          and no matching record is traceable in official Chinese registries, we notify you and
          issue a <strong className="text-foreground">100% full refund</strong> back to your
          original payment method via Waffo Pancake.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          2. Guaranteed Business-Hour Digital Delivery SLA — Or 100% Full Refund
        </h2>
        <p>
          {SITE_SLA.clockRule}
        </p>
        <ul className="mt-2 list-disc pl-5 space-y-1.5">
          <li>
            <strong className="text-foreground">
              {DIGITAL_REPORT_CATALOG['cert-audit'].name} ($99 USD · 1 report):
            </strong>{' '}
            guaranteed digital delivery within{' '}
            <strong className="text-foreground">{SITE_SLA.certReport}</strong>.
          </li>
          <li>
            <strong className="text-foreground">
              {DIGITAL_REPORT_CATALOG['pilot-single'].name} ($299 USD · 1 report):
            </strong>{' '}
            guaranteed digital delivery within{' '}
            <strong className="text-foreground">{SITE_SLA.fullDossier}</strong>.
          </li>
        </ul>
        <p className="mt-2">
          If we miss the applicable business-hour delivery window after receiving complete target
          input at Order Intake—or if any official portal fact cited in the delivered PDF does not
          match the primary official registry on the UTC capture timestamp—you are entitled to a
          free re-verification or a <strong className="text-foreground">100% full refund</strong>{' '}
          upon request.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
          <FileCheck2 className="w-4 h-4 text-info" />
          3. How to Submit Order Details, Check Status, or Request a Refund
        </h2>
        <p>
          After completing checkout via Waffo Pancake, submit your Waffo Order ID and target supplier,
          Proforma Invoice (PI), or certificate reference at{' '}
          <a
            href="/order-intake"
            onClick={makeSpaLinkHandler(navigate, '/order-intake')}
            className="text-primary font-medium underline hover:opacity-90"
          >
            www.sinodossier.com/order-intake
          </a>{' '}
          or email{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          . To check order progress or request a refund, email{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>{' '}
          with your Waffo Order ID or Case Reference ID (<code>SD-...</code>). Our support desk
          responds within <strong className="text-foreground">24–48 business hours</strong> (always
          within 3 business days), and approved refunds are processed via Waffo Pancake within 3–5 business
          days.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          4. Merchant of Record Billing, Customer Portal &amp; 60-Day MoR Policy
        </h2>
        <p>
          All prices are listed in <strong className="text-foreground">USD</strong>; applicable
          regional VAT/sales tax is calculated at checkout. All checkout receipts, tax invoices, and
          refunds are issued directly by{' '}
          <strong className="text-foreground">Waffo Pancake (Merchant of Record)</strong>, and{' '}
          <a
            href={CREEM_CONFIG.buyerTermsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline hover:text-primary"
          >
            Waffo’s Buyer Terms
          </a>{' '}
          and{' '}
          <a
            href={CREEM_CONFIG.privacyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline hover:text-primary"
          >
            Privacy Policy
          </a>{' '}
          apply to the payment transaction. You can access your billing receipts and order portal
          anytime via the{' '}
          <a
            href={CREEM_CONFIG.customerPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium underline hover:opacity-90"
          >
            Waffo Customer Portal
          </a>
          . SinoDossier does not issue separate duplicate invoices for Waffo-processed transactions.
          In accordance with Waffo Pancake’s Merchant of Record policies, Waffo Pancake also retains discretion to
          issue refunds within <strong className="text-foreground">60 days of purchase</strong> to
          resolve disputes or prevent chargebacks.
        </p>
      </section>
    </div>

    <div className="dir-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-ring/70">
      <div className="text-sm text-foreground font-medium">
        Completed checkout? Submit your Waffo Order ID to start report generation.
      </div>
      <a
        href="/order-intake"
        onClick={makeSpaLinkHandler(navigate, '/order-intake')}
        className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0 btn-primary-peach"
      >
        Open Order Intake Portal
        <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </div>
  </div>
);

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ navigate }) => (
  <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
    <div>
      <div className="inline-flex items-center gap-2 text-xs font-medium text-info bg-card border border-border px-3 py-1 rounded-sm mb-4">
        <Lock className="w-3.5 h-3.5" />
        Confidentiality · Optional Mutual NDA · 30-Day Auto-Deletion
      </div>
      <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        Privacy Policy &amp; Client Confidentiality
      </h1>
      <p className="mt-3 text-sm sm:text-base text-secondary-foreground leading-relaxed">
        Effective Date: December 6, 2026 · Applies to all visitors and B2B digital report buyers of{' '}
        <span className="font-mono text-foreground">www.sinodossier.com</span>.
      </p>
    </div>

    <div className="dir-card p-6 sm:p-8 space-y-6 text-sm text-secondary-foreground leading-relaxed">
      <section>
        <h2 className="text-base font-semibold text-foreground mb-2">
          1. Data We Collect, Purpose &amp; Legal Basis
        </h2>
        <p>
          We collect only the minimum data required to operate SinoDossier and deliver standardized
          B2B digital compliance PDF reports: (a){' '}
          <strong className="text-foreground">voluntary order &amp; intake inputs</strong> (work
          email, Waffo Order ID, target Chinese supplier names, 18-digit USCC codes, certificate/lab
          IDs, and optional commercial documents such as Proforma Invoices); (b){' '}
          <strong className="text-foreground">payment &amp; tax records</strong> processed by our
          Merchant of Record, <strong className="text-foreground">Waffo Pancake (waffo.ai)</strong> (order
          ID, report product purchased, billing country, tax invoice metadata—SinoDossier never sees
          or stores raw credit card numbers); and (c){' '}
          <strong className="text-foreground">basic technical logs</strong> (IP address for
          anti-abuse rate limiting, browser type, and aggregate page views via Vercel). We process
          this data strictly on the legal basis of contract fulfillment, legal/tax compliance, and
          legitimate security interests—and we{' '}
          <strong className="text-foreground">never sell or rent</strong> user or client data.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          2. Strict Buyer Non-Disclosure (Never Contacted Without Consent)
        </h2>
        <p>
          Your company name, email, product category, order size, Proforma Invoices (PIs), and
          supplier targets are treated as strictly confidential commercial data. We{' '}
          <strong className="text-foreground">never</strong> disclose your identity to any inspected
          Chinese supplier, never resell client inquiries, and never upload client documents to
          train external AI models.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          3. Optional Mutual NDA &amp; Stratified Data Retention Schedule
        </h2>
        <p>
          Upon request (via the intake checkbox or email), SinoDossier executes a standard Mutual
          Non-Disclosure Agreement before you transmit sensitive quotes or PIs. All client-submitted
          commercial files (PIs, supplier licenses, and PDFs) are automatically and permanently
          deleted <strong className="text-foreground">30 calendar days after report delivery</strong>
          —or immediately upon written request to{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          . Basic order metadata, support correspondence, and billing references are retained for up
          to <strong className="text-foreground">24 months</strong> solely for accounting,
          statutory tax record-keeping, and dispute/refund resolution, after which they are deleted
          or anonymized.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          4. Cookies &amp; Privacy-Friendly Analytics
        </h2>
        <p>
          SinoDossier uses privacy-friendly aggregate web analytics provided by{' '}
          <strong className="text-foreground">Vercel Analytics</strong> to measure site reliability
          and feature usage. We do <strong className="text-foreground">not</strong> deploy
          third-party advertising trackers, behavioral ad networks, or cross-site retargeting
          cookies. Core site tools and checkout remain fully usable even if cookies are disabled in
          your browser.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          5. Local-First Free Tools (Zero Server Storage)
        </h2>
        <p>
          Our free interactive utilities—the 18-Digit USCC Business License Decoder, PI Beneficiary
          Alignment Quick Check, and 60-Second Pre-Wire Risk Self-Check—execute 100% locally inside
          your browser. Inputs typed into these tools are not transmitted to or stored on
          SinoDossier servers unless you explicitly submit an Order Intake or traceability form.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          6. Sub-Processors, Third-Party Services &amp; International Data Transfers
        </h2>
        <p>
          To operate this website, process global checkout securely, render typography, and deliver
          digital reports, SinoDossier uses the following third-party providers and sub-processors:{' '}
          <strong className="text-foreground">Waffo Pancake (waffo.ai)</strong> as our{' '}
          <strong className="text-foreground">Merchant of Record (MoR)</strong> for payment
          processing, global sales tax/VAT compliance, invoicing, and refund administration;{' '}
          <strong className="text-foreground">Vercel Inc.</strong> (web hosting, edge delivery,
          and privacy-friendly aggregate web analytics);{' '}
          <strong className="text-foreground">Resend</strong> (transactional email delivery for
          order confirmations and digital report delivery); and{' '}
          <strong className="text-foreground">
            Google Fonts (fonts.googleapis.com / fonts.gstatic.com)
          </strong>{' '}
          to serve web fonts, which receives standard HTTP request metadata including visitor IP
          address and browser User-Agent from your browser.
        </p>
        <p className="mt-2">
          <strong className="text-foreground">Processing Locations &amp; Cross-Border Transfers:</strong>{' '}
          Because our research and fulfillment operations are based in the{' '}
          <strong className="text-foreground">People’s Republic of China</strong> and our
          infrastructure sub-processors operate globally, submitted order inputs (such as work
          email, target supplier details, and optional Proforma Invoices) and technical metadata may
          be accessed and processed in the{' '}
          <strong className="text-foreground">
            People’s Republic of China, the United States, and the European Union
          </strong>
          . Cross-border transfers are restricted strictly to fulfilling your requested report and
          are protected by TLS encryption in transit, role-restricted system access, contractual
          confidentiality obligations (and Standard Contractual Clauses where applicable), and
          automated 30-day purging of client-supplied commercial files.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          7. Technical &amp; Organizational Security Measures
        </h2>
        <p>
          We protect website traffic and client files using industry-standard technical and
          organizational safeguards, including enforced HTTPS/TLS encryption in transit, Strict
          Transport Security (HSTS), Content Security Policy (CSP) headers, API origin validation
          and rate limiting, strict role-limited access to submitted commercial files, and
          automated 30-day purging of client documents.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          8. Your Data Rights, Data Controller &amp; Legal Operator Disclosure
        </h2>
        <p>
          You may request access, correction, portable export, or deletion of your personal data or
          order metadata at any time by emailing{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          ; we respond to all privacy and data-rights requests within{' '}
          <strong className="text-foreground">30 calendar days</strong>.
        </p>
        <div className="mt-3 p-4 rounded-md border border-border bg-background/70 text-xs space-y-1">
          <div>
            <strong className="text-foreground">Data Controller &amp; Operator:</strong>{' '}
            {OPERATOR_IDENTITY.dataControllerName}
          </div>
          <div>
            <strong className="text-foreground">Operating Location &amp; Country:</strong>{' '}
            {OPERATOR_IDENTITY.registeredAddress}
          </div>
          <div className="text-muted-foreground">{OPERATOR_IDENTITY.addressDisclosureNote}</div>
          {OPERATOR_IDENTITY.registrationNumber && (
            <div>
              <strong className="text-foreground">Registration / Tax ID:</strong>{' '}
              <span className="font-mono">{OPERATOR_IDENTITY.registrationNumber}</span>
            </div>
          )}
          <div>
            <strong className="text-foreground">Privacy &amp; Support Contact:</strong>{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="text-foreground hover:text-primary underline font-mono"
            >
              {SITE_CONFIG.contactEmail}
            </a>
          </div>
        </div>
        <p className="mt-3">
          {CREEM_CONFIG.b2bBoundaryNotice} See also our{' '}
          <a
            href="/terms"
            onClick={makeSpaLinkHandler(navigate, '/terms')}
            className="text-foreground hover:text-primary underline cursor-pointer"
          >
            Terms of Service
          </a>{' '}
          and{' '}
          <a
            href="/refund"
            onClick={makeSpaLinkHandler(navigate, '/refund')}
            className="text-foreground hover:text-primary underline cursor-pointer"
          >
            Refund Policy
          </a>
          .
        </p>
      </section>
    </div>
  </div>
);

export const TermsOfServicePage: React.FC<LegalPageProps> = ({ navigate }) => (
  <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
    <div>
      <div className="inline-flex items-center gap-2 text-xs font-medium text-primary bg-card border border-border px-3 py-1 rounded-sm mb-4">
        <Scale className="w-3.5 h-3.5" />
        Standardized B2B Digital Report Terms · Clear Legal Boundaries
      </div>
      <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        Terms of Service
      </h1>
      <p className="mt-3 text-sm sm:text-base text-secondary-foreground leading-relaxed">
        Effective Date: December 6, 2026 · Governing standardized B2B digital PDF verification
        reports and free public exporter registry lookup tools published by{' '}
        <strong className="text-foreground">{OPERATOR_IDENTITY.legalEntityName}</strong>.
      </p>
    </div>

    <div className="dir-card p-6 sm:p-8 space-y-6 text-sm text-secondary-foreground leading-relaxed">
      <section>
        <h2 className="text-base font-semibold text-foreground mb-2">
          1. Nature of Digital Products &amp; Strict B2B Usage Boundary
        </h2>
        <p>
          SinoDossier ({OPERATOR_IDENTITY.legalEntityName}, operating from{' '}
          {OPERATOR_IDENTITY.registeredAddress}) publishes two fixed-scope, standardized one-time
          digital PDF report packages compiled strictly from legally accessible public corporate
          and regulatory registries (SAMR/GSXT, CNAS/CMA laboratory portals, ZXGKW court portals,
          Hong Kong ICRIS, US openFDA, EU EUDAMED, and Brazil ANVISA/ANATEL): (1){' '}
          <strong className="text-foreground">
            {DIGITAL_REPORT_CATALOG['cert-audit'].name} ($99 USD)
          </strong>{' '}
          and (2){' '}
          <strong className="text-foreground">
            {DIGITAL_REPORT_CATALOG['pilot-single'].name} ($299 USD)
          </strong>
          .
        </p>
        <div className="mt-3 p-3.5 rounded-md border border-border bg-background/70 text-xs text-foreground leading-relaxed">
          <strong>Strict B2B Compliance Boundary:</strong> {CREEM_CONFIG.b2bBoundaryNotice}
        </div>
        <p className="mt-3">
          Our standardized digital PDF reports do <strong className="text-foreground">not</strong>{' '}
          constitute legal representation, open-ended consulting or agency retainers, live advisory
          calls, certified financial audits, physical laboratory testing, or on-site quality control
          (QC) inspections. Final purchasing and wire-transfer decisions remain solely with the
          commercial buyer.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          2. Merchant of Record Billing, Order Fulfillment, SLA &amp; Digital Content Withdrawal
        </h2>
        <p>
          All prices are listed in <strong className="text-foreground">USD</strong> as one-time
          purchases (1 report per order). Checkout, regional sales tax / VAT calculation, and
          automated tax-compliant receipts/invoices are issued exclusively by{' '}
          <strong className="text-foreground">Waffo Pancake (waffo.ai)</strong> acting as our Merchant of
          Record (MoR);{' '}
          <a
            href={CREEM_CONFIG.buyerTermsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline hover:text-primary"
          >
            Waffo’s Buyer Terms
          </a>{' '}
          and{' '}
          <a
            href={CREEM_CONFIG.privacyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline hover:text-primary"
          >
            Privacy Policy
          </a>{' '}
          apply to the payment transaction, and SinoDossier does not issue separate duplicate
          invoices for Waffo-processed orders. Billing receipts and order history can be accessed
          via the{' '}
          <a
            href={CREEM_CONFIG.customerPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:opacity-90"
          >
            Waffo Customer Portal
          </a>
          .
        </p>
        <p className="mt-2">
          <strong className="text-foreground">Order Intake &amp; Delivery SLA:</strong> After
          checkout, buyers submit target supplier, PI, or certificate details via{' '}
          <a
            href="/order-intake"
            onClick={makeSpaLinkHandler(navigate, '/order-intake')}
            className="text-foreground underline hover:text-primary"
          >
            /order-intake
          </a>{' '}
          or by emailing {SITE_CONFIG.contactEmail}. {SITE_SLA.clockRule} Delivery is{' '}
          <strong className="text-foreground">{SITE_SLA.certReport}</strong> for the $99{' '}
          {DIGITAL_REPORT_CATALOG['cert-audit'].name} and{' '}
          <strong className="text-foreground">{SITE_SLA.fullDossier}</strong> for the $299{' '}
          {DIGITAL_REPORT_CATALOG['pilot-single'].name}, backed by our{' '}
          <a
            href="/refund"
            onClick={makeSpaLinkHandler(navigate, '/refund')}
            className="text-foreground hover:text-primary underline cursor-pointer"
          >
            Refund Policy &amp; Digital Delivery Guarantee
          </a>{' '}
          (including 100% refund for untraceable entities and Waffo Pancake’s buyer dispute/chargeback
          refund discretion).
        </p>
        <p className="mt-2">
          <strong className="text-foreground">
            Commercial Purchase Confirmation &amp; EU/UK Digital Content Right of Withdrawal:
          </strong>{' '}
          By purchasing a SinoDossier digital report, you confirm that you are purchasing for B2B
          business/commercial supplier compliance purposes and expressly request immediate
          commencement of digital report preparation and delivery upon Order Intake submission. To
          the maximum extent permitted under applicable EU, UK, and local consumer laws, once
          digital report generation or delivery has begun with your consent, any statutory
          14-day right of withdrawal for digital content ceases to apply—without limiting your
          contractual refund rights under our Refund Policy (including 100% refunds for unstarted
          orders within 14 days, untraceable targets, or missed delivery SLAs).
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          3. Permitted Use of Digital Reports
        </h2>
        <p>
          Delivered PDF reports and evidence archives are licensed solely for internal B2B
          procurement, supplier compliance, and risk-management use by the purchasing organization
          and its advisors. Buyers may not publicly republish private report PDFs, use any output
          for consumer screening or personal background checks, or resell SinoDossier outputs as a
          competing database or lead list.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          4. Public Directory Scope &amp; 48-Hour Supplier Correction SLA
        </h2>
        <p>
          Our {SITE_METRICS.publishedProfilesFormatted} published public exporter profiles (drawn
          from our {SITE_METRICS.totalEntitiesFormatted}-entity /{' '}
          {SITE_METRICS.totalFilingsFormatted}-filing cross-border index, last synced{' '}
          {SITE_METRICS.lastRegistrySyncDate}) reflect automated snapshots of official US openFDA
          (Reg + 510(k)), EU EUDAMED, and Brazil ANVISA/ANATEL public corporate databases. The
          directory is <strong className="text-foreground">not a lead list</strong>, contains zero
          personal contact details, emails, phone numbers, or personal profiles, and may not be used
          for sales prospecting.{' '}
          <strong className="text-foreground">
            Public directory pages are NOT full verification dossiers
          </strong>{' '}
          and do not include domestic Chinese SAMR, CNAS, judicial auction, or tax-arrears
          extraction unless a standardized PDF report is ordered. Any supplier believing a listed
          public record is outdated or inaccurate may submit official proof to{' '}
          <a
            href={`mailto:${SITE_CONFIG.correctionEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.correctionEmail}
          </a>{' '}
          for review within 48 business hours.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          5. No Physical Goods (100% Digital Delivery) &amp; Support Response SLA
        </h2>
        <p>
          All SinoDossier products are{' '}
          <strong className="text-foreground">100% digital compliance PDF report packages</strong>{' '}
          (downloadable PDF reports, timestamped registry capture archives, and bilingual EN/CN
          verification templates). No physical goods are manufactured, shipped, or sold. For order,
          delivery, or refund questions, contact{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          ; our support desk responds within{' '}
          <strong className="text-foreground">24–48 business hours</strong> (always within 3
          business days).
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          6. User Breach, Suspension &amp; Termination
        </h2>
        <p>
          If a user or purchasing organization violates these Terms or our acceptable-use
          boundaries—including reselling or publicly redistributing SinoDossier digital reports,
          repackaging platform data as a competing database or lead list, using any output for
          consumer background checks, people-search, personal-data enrichment, or sales
          prospecting, attempting unauthorized scraping/circumvention, or initiating fraudulent
          chargebacks—SinoDossier reserves the right to take immediate enforcement action without
          prior notice:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-1.5">
          <li>
            Immediately suspend or permanently terminate access to SinoDossier web tools, report
            delivery portals, and future orders.
          </li>
          <li>
            Revoke the internal-use license for delivered digital report packages and refuse
            continued report generation or fulfillment.
          </li>
          <li>
            Withhold discretionary refunds where material breach or misuse is confirmed (subject to
            mandatory statutory rights and Waffo Pancake’s Merchant of Record dispute policies).
          </li>
          <li>
            Cooperate with Waffo Pancake, payment networks, or regulatory authorities and pursue
            applicable contractual, injunctive, or legal remedies under governing law for
            unauthorized commercial redistribution or damages.
          </li>
        </ul>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          7. Limitation of Liability, Operator Identity &amp; Governing Law
        </h2>
        <p>
          Because public registries, court dockets, and supplier ownership structures can change
          after the timestamp of retrieval, SinoDossier verifies records as of the exact UTC capture
          timestamp stated in each report and cannot guarantee future supplier solvency, product
          quality, or customs clearance outcomes. To the maximum extent permitted by applicable law,
          SinoDossier’s aggregate liability arising out of any single digital report order is
          limited to the fees actually paid by the buyer for that specific order.
        </p>
        <p className="mt-2">
          <strong className="text-foreground">Operator &amp; Governing Law:</strong> Operated by{' '}
          {OPERATOR_IDENTITY.legalEntityName}, {OPERATOR_IDENTITY.registeredAddress}
          {OPERATOR_IDENTITY.registrationNumber
            ? ` (Registration ID: ${OPERATOR_IDENTITY.registrationNumber})`
            : ''}
          . {OPERATOR_IDENTITY.addressDisclosureNote} Contact: {SITE_CONFIG.contactEmail}. Any
          commercial dispute not resolved through good-faith written negotiation within 15 business
          days shall be governed by the{' '}
          <strong className="text-foreground">{OPERATOR_IDENTITY.governingLaw}</strong>, without
          regard to conflict-of-law rules.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          8. Changes to These Terms
        </h2>
        <p>
          We may update these Terms of Service from time to time to reflect product updates,
          regulatory changes, or Merchant of Record requirements. Material revisions will be posted
          on this page with an updated effective date; continued use of SinoDossier after an update
          constitutes acceptance of the revised Terms.
        </p>
      </section>
    </div>
  </div>
);
