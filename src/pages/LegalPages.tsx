import React from 'react';
import { ArrowRight, CheckCircle2, Clock, FileCheck2, Lock, Scale, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { RoutePath } from '../components/Navbar';

interface LegalPageProps {
  navigate: (path: RoutePath) => void;
}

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
        Clear, no-fine-print refund rules protecting overseas buyers ordering SinoDossier Single
        Verification Dossiers ($299), 3-Supplier Shortlist Packs ($699), and Monitoring plans.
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
          2. 72-Hour Delivery Guarantee — Or 100% Full Refund
        </h2>
        <p>
          For every Single Verification Dossier ($299), once your Stripe/PayPal invoice is paid, we
          deliver your complete 3-file Evidence Pack (PDF report, timestamped official screenshots,
          and bilingual EN/CN scripts) within <strong className="text-foreground">48–72 hours</strong>
          . If we miss the 72-hour delivery window after payment confirmation (excluding delays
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
          4. Ongoing Watch &amp; Monitoring Plans ($249/yr or $199–$499/mo)
        </h2>
        <p>
          Monthly monitoring plans can be cancelled anytime prior to the next billing cycle with
          zero cancellation penalties. Annual Core-Supplier Watch ($249/yr) is refundable in full
          within 14 days of purchase if no quarterly alert digest has yet been delivered.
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
      <button
        onClick={() => navigate('/supplier-verification')}
        className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0 btn-primary-peach"
      >
        Check Supplier Traceability — Free
        <ArrowRight className="w-3.5 h-3.5" />
      </button>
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
          4. Data Rights &amp; Contact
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
          <button
            onClick={() => navigate('/terms')}
            className="text-foreground hover:text-primary underline cursor-pointer"
          >
            Terms of Service
          </button>{' '}
          and{' '}
          <button
            onClick={() => navigate('/refund')}
            className="text-foreground hover:text-primary underline cursor-pointer"
          >
            Refund Policy
          </button>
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
          for corporate bookkeeping upon payment via Stripe or PayPal. Standard single-supplier
          turnaround is 48–72 hours (72–96 hours for 3-Supplier Shortlist Packs), covered by our{' '}
          <button
            onClick={() => navigate('/refund')}
            className="text-foreground hover:text-primary underline cursor-pointer"
          >
            Refund Policy &amp; 72-Hour Delivery Guarantee
          </button>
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
          4. Public Directory Accuracy &amp; 48-Hour Supplier Correction SLA
        </h2>
        <p>
          Our 550+ public exporter directory reflects snapshots of official US openFDA, EU EUDAMED,
          and Brazil ANVISA/ANATEL open databases and explicitly notes that mainland Chinese
          registries have not yet been manually reviewed unless a custom dossier is ordered. Any
          supplier believing a listed public record is outdated or inaccurate may submit official
          proof to{' '}
          <a
            href={`mailto:${SITE_CONFIG.correctionEmail}`}
            className="text-foreground hover:text-primary underline"
          >
            {SITE_CONFIG.correctionEmail}
          </a>{' '}
          for review within 48 business hours.
        </p>
      </section>
    </div>
  </div>
);
