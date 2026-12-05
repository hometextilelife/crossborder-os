import React from 'react';
import { ArrowRight, CheckCircle2, Clock, FileCheck2, Lock, Scale, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SITE_METRICS, SITE_PRICING } from '../config/metrics';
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
        Clear, no-fine-print refund rules protecting overseas buyers ordering SinoDossier 24-Hour
        Certificate &amp; CNAS Lab Audits ({SITE_PRICING.certAuditLabel}), Full Factory Verification
        Dossiers ({SITE_PRICING.fullDossierLabel}), 3-Supplier Shortlist Packs (
        {SITE_PRICING.shortlistPackLabel}), and Ongoing Monitoring plans (
        {SITE_PRICING.monitoringMonthlyLabel} or {SITE_PRICING.monitoringAnnualLabel}).
      </p>
    </div>

    <div className="dir-card p-6 sm:p-8 space-y-6 text-sm text-secondary-foreground leading-relaxed">
      <section>
        <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-trend-green" />
          1. Verify-First Billing ($0 Upfront Until Traceability Confirmed)
        </h2>
        <p>
          You never pay blindly upfront. When you submit a Chinese supplier name, Alibaba/1688 URL,
          or 18-digit USCC, our research desk first confirms within 2–4 business hours that a
          traceable mainland legal entity exists in official Chinese registries. If we cannot locate
          a traceable entity, we notify you and issue <strong className="text-foreground">$0</strong>{' '}
          in charges.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
          <Clock className="w-4 h-4 text-primary" />
          2. 24-Hour / 72-Hour Delivery Guarantees — Or 100% Full Refund
        </h2>
        <p>
          For every <strong className="text-foreground">Certificate &amp; CNAS Lab Audit ({SITE_PRICING.certAuditLabel})</strong>,
          delivery is guaranteed within <strong className="text-foreground">24 business hours</strong>{' '}
          of payment confirmation (and 100% of the {SITE_PRICING.certAuditLabel} fee may be credited
          toward a {SITE_PRICING.fullDossierLabel} Full Dossier on the same supplier within{' '}
          {SITE_PRICING.creditWindowDays} days). For every{' '}
          <strong className="text-foreground">Full Factory Verification Dossier ({SITE_PRICING.fullDossierLabel})</strong>,
          we deliver your complete 3-file Evidence Pack (PDF report, timestamped official screenshots,
          and bilingual EN/CN scripts) within <strong className="text-foreground">48–72 hours</strong>
          . If we miss the applicable delivery window after payment confirmation (excluding delays
          caused by missing buyer documents requested at intake), you are entitled to a{' '}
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
          4. Ongoing Compliance &amp; Cert Radar Plans ({SITE_PRICING.monitoringMonthlyLabel} or{' '}
          {SITE_PRICING.monitoringAnnualLabel})
        </h2>
        <p>
          Monthly monitoring plans ({SITE_PRICING.monitoringMonthlyLabel}) can be cancelled anytime
          prior to the next billing cycle with zero cancellation penalties. Annual Compliance &amp;
          Cert Radar plans ({SITE_PRICING.monitoringAnnualLabel}) are refundable in full within 14
          days of purchase if no monitoring digest or alert has yet been delivered.
        </p>
        <p className="mt-2">
          To request a refund or substitution, email{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>{' '}
          with your Reference ID (`SD-...`). Approved refunds are processed back to your original
          payment method within 3–5 business days.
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
        Effective Date: 2026 · Applies to all visitors and due-diligence clients of{' '}
        <span className="font-mono text-foreground">www.sinodossier.com</span>.
      </p>
    </div>

    <div className="dir-card p-6 sm:p-8 space-y-6 text-sm text-secondary-foreground leading-relaxed">
      <section>
        <h2 className="text-base font-semibold text-foreground mb-2">
          1. Strict Buyer Non-Disclosure (Never Contacted Without Consent)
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
          2. Optional Mutual NDA &amp; 30-Day Automatic Document Deletion
        </h2>
        <p>
          Upon request (via the intake checkbox or email), SinoDossier executes a standard Mutual
          Non-Disclosure Agreement before you transmit sensitive quotes or PIs. All client-submitted
          commercial files are automatically and permanently deleted{' '}
          <strong className="text-foreground">30 days after dossier delivery</strong>—or immediately
          upon written request to{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          3. Local-First Free Tools (Zero Server Storage)
        </h2>
        <p>
          Our free interactive utilities—the 18-Digit USCC Business License Decoder, PI Beneficiary
          Alignment Quick Check, and 60-Second Pre-Wire Risk Self-Check—execute 100% locally inside
          your browser. Inputs typed into these tools are not transmitted to or stored on
          SinoDossier servers unless you explicitly submit a verification intake form.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          4. Infrastructure Sub-Processors &amp; Data Handling
        </h2>
        <p>
          To operate this website and securely route client inquiries, SinoDossier uses the
          following infrastructure sub-processors: <strong className="text-foreground">Vercel Inc.</strong>{' '}
          (web hosting, edge delivery, and privacy-friendly aggregate web analytics),{' '}
          <strong className="text-foreground">Resend</strong> (transactional email delivery for
          intake confirmations), and <strong className="text-foreground">Stripe / PayPal</strong>{' '}
          (invoice payment processing when an order proceeds past free traceability confirmation).
          Client-submitted PIs, certificates, and contracts are never shared with third-party data
          brokers or used to train external AI models.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          5. Data Rights &amp; Contact
        </h2>
        <p>
          You may request access, export, or immediate deletion of your inquiry metadata at any time
          by emailing{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          . See also our{' '}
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
        Effective Date: 2026 · Governing commercial due-diligence reports, public exporter records,
        and risk monitoring provided by SinoDossier.
      </p>
    </div>

    <div className="dir-card p-6 sm:p-8 space-y-6 text-sm text-secondary-foreground leading-relaxed">
      <section>
        <h2 className="text-base font-semibold text-foreground mb-2">
          1. Nature of Services (Commercial Research, Not Legal Advice or On-Site QC)
        </h2>
        <p>
          SinoDossier compiles independent commercial due-diligence dossiers from legally accessible
          Chinese and overseas public registries plus client-supplied quotes. Our reports and
          directory profiles provide decision-support intelligence and explicitly separate verified
          facts from analytical inferences. They do <strong className="text-foreground">not</strong>{' '}
          constitute legal representation, certified financial audits, lab compliance testing, or
          physical on-site pre-shipment inspection (PSI/QC). Final purchasing and wire-transfer
          decisions remain solely with the buyer.
        </p>
      </section>

      <section className="pt-5 border-t border-border">
        <h2 className="text-base font-semibold text-foreground mb-2">
          2. Billing, Turnaround &amp; Refunds
        </h2>
        <p>
          All verification engagements follow Verify-First billing: no payment is due until we
          confirm official Chinese registry traceability. Commercial invoices/receipts are issued
          for corporate bookkeeping upon payment via Stripe or PayPal. Standard turnaround is 24
          business hours for Certificate Audits ({SITE_PRICING.certAuditLabel}), 48–72 hours for
          Full Factory Dossiers ({SITE_PRICING.fullDossierLabel}), and 72–96 hours for 3-Supplier
          Shortlist Packs ({SITE_PRICING.shortlistPackLabel}), covered by our{' '}
          <a
            href="/refund"
            onClick={makeSpaLinkHandler(navigate, '/refund')}
            className="text-foreground hover:text-primary underline cursor-pointer"
          >
            Refund Policy &amp; Delivery Guarantee
          </a>
          .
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
            Public directory pages are NOT manually audited dossiers
          </strong>{' '}
          and do not include mainland Chinese SAMR, CNAS, judicial auction, or tax-arrears review
          unless a custom paid verification is ordered. Any supplier believing a listed public
          record is outdated or inaccurate may submit official proof to{' '}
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
          5. Limitation of Liability &amp; Commercial Dispute Resolution
        </h2>
        <p>
          Because public registries, court dockets, and supplier ownership structures can change
          after the timestamp of retrieval, SinoDossier verifies records as of the exact UTC capture
          timestamp stated in each report and cannot guarantee future supplier solvency, product
          quality, or customs clearance outcomes. To the maximum extent permitted by applicable law,
          SinoDossier’s aggregate liability arising out of any single dossier or monitoring
          engagement is limited to the fees actually paid by the client for that specific
          engagement. Any commercial dispute not resolved through good-faith written negotiation
          within 15 business days will be governed by the laws and commercial arbitration venue
          specified in the applicable client invoice or executed Mutual NDA.
        </p>
      </section>
    </div>
  </div>
);
