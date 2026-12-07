import React from 'react';
import { Lock, Scale, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { CREEM_CONFIG } from '../config/checkout';
import { OPERATOR_IDENTITY } from '../config/identity';

export const DisclosurePage: React.FC = () => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 space-y-6">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-medium text-trend-green bg-card border border-border px-3 py-1 rounded-sm mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          Independence Charter · Legal Boundaries · Privacy &amp; FTC Policy
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
          Disclosure, Scope Boundaries &amp; Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-secondary-foreground leading-relaxed">
          Transparency standards governing SinoDossier supplier due-diligence dossiers, public
          exporter records, privacy handling, and optional seller resource links.
        </p>
      </div>

      <div className="dir-card p-6 sm:p-8 space-y-6 text-secondary-foreground text-sm leading-relaxed">
        <section>
          <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-trend-green" />
            1. 100% Buyer-Funded Independence (Zero Factory Commissions)
          </h2>
          <p>
            SinoDossier operates strictly on a buyer-funded research model. We do{' '}
            <strong className="text-foreground">not</strong> accept referral fees, commissions,
            kickbacks, or paid placements from Chinese manufacturers, trading companies, or
            sourcing agents. Inclusion in our public exporter directory is derived solely from
            official overseas regulatory registries (US openFDA, EU EUDAMED, Brazil ANVISA &amp;
            ANATEL).
          </p>
        </section>

        <section className="pt-5 border-t border-border">
          <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
            <Scale className="w-4 h-4 text-primary" />
            2. Commercial Due-Diligence Scope &amp; Non-Legal Disclaimer
          </h2>
          <p>
            SinoDossier Verification reports and public supplier profiles are compiled from legally
            accessible government and corporate registries for commercial risk screening. They do{' '}
            <strong className="text-foreground">not</strong> constitute formal legal advice,
            certified financial audits, laboratory product compliance testing, or on-site physical
            quality control (PSI/QC) inspections. All reports explicitly distinguish verified
            primary facts from analytical inferences.
          </p>
          <p className="mt-2">
            If any supplier or listed entity believes a cited public record is inaccurate or
            outdated, official supporting documentation may be sent to{' '}
            <a
              href={`mailto:${SITE_CONFIG.correctionEmail}`}
              className="text-foreground hover:text-primary underline"
            >
              {SITE_CONFIG.correctionEmail}
            </a>{' '}
            for prompt review and correction.
          </p>
        </section>

        <section className="pt-5 border-t border-border">
          <h2 className="text-base font-semibold text-foreground mb-2 flex items-center gap-2">
            <Lock className="w-4 h-4 text-info" />
            3. Buyer Confidentiality, Optional NDA &amp; 30-Day Auto-Deletion
          </h2>
          <p>
            When you submit a supplier verification request, your identity, brand name, order
            volume, and uploaded quotes are kept strictly confidential and are{' '}
            <strong className="text-foreground">never disclosed</strong> to the subject supplier or
            any third party. Standard Mutual NDAs are executed on request before you transmit
            sensitive Proforma Invoices or product specifications.
          </p>
          <p className="mt-2">
            <strong className="text-foreground">30-Day Document Auto-Deletion:</strong> All
            client-uploaded invoices, licenses, and commercial quotes are permanently deleted 30
            days after dossier delivery—or immediately upon written request to{' '}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="text-foreground hover:text-primary underline"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            . Interactive tools (60-Second Risk Check &amp; 18-Digit USCC Decoder) run 100% locally
            in your browser with zero server storage.
          </p>
        </section>

        <section className="pt-5 border-t border-border">
          <h2 className="text-base font-semibold text-foreground mb-2">
            4. Merchant of Record Billing &amp; B2B Corporate Scope Boundary
          </h2>
          <p>
            All one-time digital compliance PDF reports ($99 China Certificate &amp; CNAS Lab
            Verification Report and $299 China Supplier Registry &amp; PI Verification Dossier) are
            processed in USD by <strong className="text-foreground">Waffo Pancake (waffo.ai)</strong>{' '}
            acting as Merchant of Record (MoR).{' '}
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
            apply to payment transactions, and billing receipts may be accessed anytime via the{' '}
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
            {CREEM_CONFIG.b2bBoundaryNotice} Operated by {OPERATOR_IDENTITY.legalEntityName},{' '}
            {OPERATOR_IDENTITY.registeredAddress} ({SITE_CONFIG.contactEmail}).
          </p>
        </section>
      </div>
    </div>
  );
};
