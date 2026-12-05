import React from 'react';
import { ArrowRight, CheckCircle2, Clock, FileCheck2, Lock, Scale, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SITE_METRICS, SITE_PRICING } from '../config/metrics';
import { CREEM_CONFIG } from '../config/checkout';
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
        Written Buyer Protection · Verify-First Billing
      </div>
      <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        Refund Policy &amp; 72-Hour Delivery Guarantee
      </h1>
      <p className="mt-3 text-sm sm:text-base text-secondary-foreground leading-relaxed">
        Clear, no-fine-print refund rules for SinoDossier digital compliance report packages —
        Certificate &amp; CNAS Intelligence Packs ({SITE_PRICING.certAuditLabel}), Full Registry
        Intelligence Packs ({SITE_PRICING.fullDossierLabel}), 3-Supplier Shortlist Report Bundles (
        {SITE_PRICING.shortlistPackLabel}), and Compliance &amp; Cert Radar subscriptions (
        {SITE_PRICING.monitoringMonthlyLabel} or {SITE_PRICING.monitoringAnnualLabel}). All payments
        and refunds are processed by{' '}
        <strong className="text-foreground">{CREEM_CONFIG.merchantOfRecordName}</strong> as
        Merchant of Record.
      </p>
    </div>

    <div className="dir-card p-6 sm:p-8 space-y-6 text-sm text-secondary-foreground leading-relaxed">
      <section>
        <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-trend-green" />
          1. 14-Day Refund Policy for Unconsumed Digital Report Credits &amp; Traceability Check
        </h2>
        <p>
          Unused digital report credits purchased via checkout are eligible for a{' '}
          <strong className="text-foreground">100% full refund within 14 calendar days</strong> of
          purchase if report generation has not yet started. If you use our optional free pre-order
          traceability check first and no matching Chinese registry record is retrievable, you pay{' '}
          <strong className="text-foreground">$0</strong>.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          2. 24-Hour / 72-Hour Digital Delivery Guarantee — Or 100% Full Refund
        </h2>
        <p>
          For every{' '}
          <strong className="text-foreground">
            Certificate &amp; CNAS Intelligence Pack ({SITE_PRICING.certAuditLabel})
          </strong>
          , digital delivery is guaranteed within{' '}
          <strong className="text-foreground">24 business hours</strong> of order confirmation (and
          100% of the {SITE_PRICING.certAuditLabel} fee may be credited toward a{' '}
          {SITE_PRICING.fullDossierLabel} Full Registry Intelligence Pack on the same entity within{' '}
          {SITE_PRICING.creditWindowDays} days). For every{' '}
          <strong className="text-foreground">
            Full Registry Intelligence Pack ({SITE_PRICING.fullDossierLabel})
          </strong>
          , we deliver your complete 3-file Digital Evidence Pack (PDF report, timestamped official
          registry captures, and bilingual EN/CN verification templates) within{' '}
          <strong className="text-foreground">48–72 hours</strong>. If we miss the applicable
          delivery window after payment confirmation (excluding delays caused by missing entity IDs
          requested at intake), you are entitled to a{' '}
          <strong className="text-foreground">100% full refund</strong> upon request.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
          <FileCheck2 className="w-4 h-4 text-info" />
          3. 3-Supplier Shortlist Pack ($699) Substitution &amp; Pro-Rata Refund
        </h2>
        <p>
          If one of the three suppliers submitted in a $699 3-Supplier Shortlist Comparison Pack
          turns out to be untraceable in mainland registries, you may either swap in a replacement
          candidate at zero extra cost or receive a pro-rata refund for the untraceable slot.
          3-Supplier Packs carry a 72–96 hour turnaround window.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          4. Self-Serve Subscription Cancellation ({SITE_PRICING.monitoringMonthlyLabel} /{' '}
          {SITE_PRICING.monitoringAnnualLabel}), 60-Day MoR Policy &amp; Support SLA
        </h2>
        <p>
          Monthly and annual Compliance &amp; Cert Radar subscriptions can be managed or cancelled
          with one click anytime via our self-serve{' '}
          <a
            href={CREEM_CONFIG.customerPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary font-medium underline hover:opacity-90"
          >
            Creem Customer Portal
          </a>{' '}
          (zero cancellation penalties, no email required). Cancelled subscriptions remain active
          through the end of the current paid billing period and do not auto-renew. Annual Radar
          subscriptions ({SITE_PRICING.monitoringAnnualLabel} USD) are refundable in full within{' '}
          <strong className="text-foreground">14 days</strong> of purchase if no monitoring digest
          or data export has yet been consumed.
        </p>
        <p className="mt-2">
          All prices are listed in <strong className="text-foreground">USD</strong>; applicable
          regional VAT/sales tax is calculated at checkout. All checkout receipts, tax invoices, and
          refunds are issued directly by{' '}
          <strong className="text-foreground">Creem (Merchant of Record)</strong>, and{' '}
          <a
            href={CREEM_CONFIG.buyerTermsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline hover:text-primary"
          >
            Creem’s Buyer Terms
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
          apply to the payment transaction. SinoDossier does not issue separate duplicate invoices
          for Creem-processed transactions. In accordance with Creem’s Merchant of Record policies,
          Creem also retains discretion to issue refunds within{' '}
          <strong className="text-foreground">60 days of purchase</strong> to resolve disputes or
          prevent chargebacks.
        </p>
        <p className="mt-2">
          To request a refund or substitution directly from our desk, email{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>{' '}
          with your Creem order receipt or Reference ID (`SD-...`). Our support desk responds within{' '}
          <strong className="text-foreground">24–48 business hours</strong>, and approved refunds
          are processed back to your original payment method via Creem within 3–5 business days.
        </p>
      </section>
    </div>

    <div className="dir-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-ring/70">
      <div className="text-sm text-foreground font-medium">
        Ready to check your Chinese supplier with zero upfront risk?
      </div>
      <a
        href="/supplier-verification"
        onClick={makeSpaLinkHandler(navigate, '/supplier-verification')}
        className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0 btn-primary-peach"
      >
        Check Supplier Traceability — Free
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
        Effective Date: December 5, 2026 · Applies to all visitors and B2B digital product buyers
        of <span className="font-mono text-foreground">www.sinodossier.com</span>.
      </p>
    </div>

    <div className="dir-card p-6 sm:p-8 space-y-6 text-sm text-secondary-foreground leading-relaxed">
      <section>
        <h2 className="text-base font-semibold text-foreground mb-2">
          1. Data We Collect, Purpose &amp; Legal Basis
        </h2>
        <p>
          We collect only the minimum data required to operate SinoDossier and deliver digital
          compliance products: (a){' '}
          <strong className="text-foreground">voluntary order &amp; lookup inputs</strong> (work
          email, target Chinese supplier names, 18-digit USCC codes, certificate/lab IDs, and
          optional commercial documents such as Proforma Invoices); (b){' '}
          <strong className="text-foreground">payment &amp; tax records</strong> processed by our
          Merchant of Record, <strong className="text-foreground">Creem (creem.io)</strong> (order
          ID, plan, billing country, tax invoice metadata—SinoDossier never sees or stores raw
          credit card numbers); and (c){' '}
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
          supplier shortlist are treated as strictly confidential commercial data. We{' '}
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
          deleted <strong className="text-foreground">30 days after report delivery</strong>—or
          immediately upon written request to{' '}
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
          SinoDossier servers unless you explicitly submit an order or traceability form.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          6. Infrastructure Sub-Processors &amp; International Data Transfers
        </h2>
        <p>
          To operate this website, process global checkout securely, and deliver digital reports,
          SinoDossier uses the following sub-processors:{' '}
          <strong className="text-foreground">Creem (creem.io)</strong> as our{' '}
          <strong className="text-foreground">Merchant of Record (MoR)</strong> for payment
          processing, global sales tax/VAT compliance, invoicing, and refund administration;{' '}
          <strong className="text-foreground">Vercel Inc.</strong> (web hosting, edge delivery,
          and privacy-friendly aggregate web analytics); and{' '}
          <strong className="text-foreground">Resend</strong> (transactional email delivery for
          order confirmations and digital report links). Because buyers and infrastructure providers
          operate globally, data may be processed in the United States, the European Union, or other
          jurisdictions where our sub-processors maintain servers, subject to appropriate
          contractual safeguards (including Standard Contractual Clauses where applicable).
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
          8. Your Data Rights, Operator &amp; Contact
        </h2>
        <p>
          You may request access, correction, portable export, or deletion of your personal data or
          inquiry metadata at any time by emailing{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          ; we respond to all privacy and data-rights requests within{' '}
          <strong className="text-foreground">30 calendar days</strong>.{' '}
          <strong className="text-foreground">Operator:</strong> SinoDossier (Independent B2B
          Compliance Intelligence Platform, Jiangsu, China). SinoDossier processes exclusively B2B
          corporate registry records and never sells personal background checks or consumer
          people-search data. See also our{' '}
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
        Commercial Research Terms · Clear Legal Boundaries
      </div>
      <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
        Terms of Service
      </h1>
      <p className="mt-3 text-sm sm:text-base text-secondary-foreground leading-relaxed">
        Effective Date: December 5, 2026 · Governing standardized B2B digital compliance report
        packages, public exporter index tools, and Compliance &amp; Cert Radar subscriptions
        provided by SinoDossier.
      </p>
    </div>

    <div className="dir-card p-6 sm:p-8 space-y-6 text-sm text-secondary-foreground leading-relaxed">
      <section>
        <h2 className="text-base font-semibold text-foreground mb-2">
          1. Nature of Digital Products (B2B Corporate Registry Intelligence Only — No Consulting or Personal Background Checks)
        </h2>
        <p>
          SinoDossier (operated from Jiangsu, China) provides standardized B2B digital compliance
          intelligence products—including downloadable corporate registry report packages (PDF +
          timestamped public evidence archives + bilingual template bundles), public exporter index
          tools, and scheduled digital risk-alert subscriptions compiled strictly from legally
          accessible business-entity registries (SAMR/GSXT, US openFDA, EU EUDAMED, ANVISA/ANATEL,
          and CNAS laboratory databases).{' '}
          <strong className="text-foreground">
            SinoDossier covers commercial business entities only and never provides people-search,
            personal background checks, or consumer credit data.
          </strong>{' '}
          Our digital products do <strong className="text-foreground">not</strong> constitute legal
          representation, consulting or agency retainers, live advisory calls, certified financial
          audits, lab testing, or physical on-site QC inspection. Final purchasing and wire-transfer
          decisions remain solely with the buyer.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          2. Merchant of Record Billing, Self-Serve Cancellation &amp; Refunds
        </h2>
        <p>
          All prices are listed in <strong className="text-foreground">USD</strong>. Checkout,
          regional sales tax / VAT calculation, and automated tax-compliant receipts/invoices are
          issued exclusively by <strong className="text-foreground">Creem (creem.io)</strong>{' '}
          acting as our Merchant of Record (MoR);{' '}
          <a
            href={CREEM_CONFIG.buyerTermsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground underline hover:text-primary"
          >
            Creem’s Buyer Terms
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
          invoices for Creem-processed orders. Subscriptions can be managed or cancelled at the end
          of the current billing period with one click anytime via the{' '}
          <a
            href={CREEM_CONFIG.customerPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:opacity-90"
          >
            Creem Customer Portal
          </a>
          . Standard digital delivery is 24 business hours for Certificate Intelligence Packs (
          {SITE_PRICING.certAuditLabel}), 48–72 hours for Full Registry Intelligence Packs (
          {SITE_PRICING.fullDossierLabel}), and 72–96 hours for 3-Supplier Shortlist Report Bundles (
          {SITE_PRICING.shortlistPackLabel}), covered by our{' '}
          <a
            href="/refund"
            onClick={makeSpaLinkHandler(navigate, '/refund')}
            className="text-foreground hover:text-primary underline cursor-pointer"
          >
            Refund Policy &amp; Digital Delivery Guarantee
          </a>{' '}
          (including Creem’s 60-day dispute/chargeback refund discretion).
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          3. Permitted Use of Dossiers
        </h2>
        <p>
          Delivered dossiers are licensed for internal procurement, compliance, and risk-management
          use by the purchasing organization and its advisors. Clients may not publicly republish
          raw private dossier PDFs or resell SinoDossier research packs as a competing database.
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
          (Reg + 510(k)), EU EUDAMED, and Brazil ANVISA/ANATEL public databases.{' '}
          <strong className="text-foreground">
            Public directory pages are NOT full registry intelligence report packs
          </strong>{' '}
          and do not include domestic Chinese SAMR, CNAS, judicial auction, or tax-arrears
          extraction unless a standardized report package is ordered. Any supplier believing a
          listed public record is outdated or inaccurate may submit official proof to{' '}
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
          <strong className="text-foreground">100% digital compliance intelligence products</strong>{' '}
          (downloadable PDF reports, timestamped registry capture archives, EN/CN template packs,
          and scheduled digital monitoring digests). No physical goods are manufactured, shipped, or
          sold. For order, delivery, refund, or subscription questions, contact{' '}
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
          6. Limitation of Liability &amp; Commercial Dispute Resolution
        </h2>
        <p>
          Because public registries, court dockets, and supplier ownership structures can change
          after the timestamp of retrieval, SinoDossier verifies records as of the exact UTC capture
          timestamp stated in each report and cannot guarantee future supplier solvency, product
          quality, or customs clearance outcomes. To the maximum extent permitted by applicable law,
          SinoDossier’s aggregate liability arising out of any single digital report pack or
          subscription period is limited to the fees actually paid by the buyer for that specific
          order. Any commercial dispute not resolved through good-faith written negotiation within
          15 business days will be governed by the laws and commercial arbitration venue specified
          in the applicable transaction terms or executed Mutual NDA.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          7. Changes to These Terms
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
