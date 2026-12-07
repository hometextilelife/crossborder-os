import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  FileBadge2,
  FileCheck2,
  Lock,
  Mail,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SITE_SLA } from '../config/metrics';
import { CREEM_CONFIG, DIGITAL_REPORT_CATALOG, getCreemCheckoutUrl } from '../config/checkout';
import { OPERATOR_IDENTITY } from '../config/identity';
import { getAttributionContext, trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface OrderIntakePageProps {
  navigate: (path: RoutePath) => void;
}

type CoreReportId = 'cert-audit' | 'pilot-single';

export const OrderIntakePage: React.FC<OrderIntakePageProps> = ({ navigate }) => {
  const [reportId, setReportId] = useState<CoreReportId>('cert-audit');
  const [creemOrderId, setCreemOrderId] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [supplierName, setSupplierName] = useState('');
  const [targetReference, setTargetReference] = useState('');
  const [supplierUrl, setSupplierUrl] = useState('');
  const [buyerCountry, setBuyerCountry] = useState('');
  const [discoveryChannel, setDiscoveryChannel] = useState('');
  const [notes, setNotes] = useState('');
  const [requestNda, setRequestNda] = useState(false);
  const [agreedB2bTerms, setAgreedB2bTerms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const oid = sp.get('order_id') || sp.get('checkout_id') || sp.get('creem_order_id') || '';
    const email = sp.get('email') || '';
    const plan = sp.get('plan');
    if (oid) setCreemOrderId(oid);
    if (email) setBuyerEmail(email);
    if (plan === 'pilot-single' || plan === 'cert-audit') setReportId(plan);
  }, []);

  const selectedReport = DIGITAL_REPORT_CATALOG[reportId];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerEmail.trim() || !supplierName.trim() || !agreedB2bTerms) return;

    setSubmitting(true);
    setSubmitError('');
    const endpoint = SITE_CONFIG.verificationEndpoint || '/api/inquiry';
    const attribution = getAttributionContext();
    const attrParts = [
      attribution.utm_source ? `source=${attribution.utm_source}` : '',
      attribution.utm_medium ? `medium=${attribution.utm_medium}` : '',
      attribution.utm_campaign ? `campaign=${attribution.utm_campaign}` : '',
      attribution.referrer_host ? `ref=${attribution.referrer_host}` : '',
      buyerCountry ? `country=${buyerCountry}` : '',
      discoveryChannel ? `channel=${discoveryChannel}` : '',
    ].filter(Boolean);
    const utmLine = attrParts.length > 0 ? `[ATTRIBUTION: ${attrParts.join(' ')}]\n` : '';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          type: 'paid_order_intake',
          plan: reportId,
          creemOrderId: creemOrderId.trim() || 'PENDING_RECEIPT_LOOKUP',
          email: buyerEmail.trim(),
          supplierName: supplierName.trim(),
          certReference: targetReference.trim(),
          supplierUrl: supplierUrl.trim(),
          primaryConcern: selectedReport.name,
          notes: `${utmLine}${requestNda ? '[MUTUAL NDA REQUESTED]\n' : ''}${notes.trim()}`,
          source: 'order-intake-page',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed. Please retry or email us directly.');
      }
      if (data.referenceId) {
        setReferenceId(String(data.referenceId));
      }
      trackEvent('order_intake_submitted', {
        plan: reportId,
        ...(buyerCountry ? { buyer_country: buyerCountry } : {}),
        ...(discoveryChannel ? { discovery_channel: discoveryChannel } : {}),
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Could not reach our intake desk. Please email your Waffo receipt and target details directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoDirect = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[SinoDossier Order Intake] ${creemOrderId || 'Waffo Order'} — ${supplierName || selectedReport.name}`
  )}&body=${encodeURIComponent(
    `Product Purchased: ${selectedReport.name} (${selectedReport.priceLabel} USD)\nWaffo Order / Receipt ID: ${creemOrderId}\nOrder Email: ${buyerEmail}\nTarget Supplier Name / 18-Digit USCC: ${supplierName}\nCertificate # / Lab Code / HK PI Entity: ${targetReference}\nAlibaba / Website URL: ${supplierUrl}\nNotes (attach PI or certificate PDF to this email): ${notes}`
  )}`;

  const handleLinkClick = (path: RoutePath) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="bg-background text-foreground">
      <section className="border-b border-border bg-card/40">
        <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-card border border-border text-xs font-mono text-trend-green mb-4">
            <FileCheck2 className="w-3.5 h-3.5" />
            Post-Checkout Fulfillment · Order Intake &amp; Delivery Portal
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
            Order Intake &amp; Digital Report Fulfillment
          </h1>
          <p className="mt-3 text-sm sm:text-base text-secondary-foreground max-w-3xl leading-relaxed">
            Completed checkout via Waffo Pancake? Submit your Waffo Order ID and target supplier, Proforma
            Invoice (PI), or certificate reference below to start report generation immediately. If
            your target entity or certificate is untraceable in official Chinese registries, you
            receive an automatic <strong className="text-foreground">100% full refund</strong> via
            Waffo Pancake.
          </p>

          {/* 4-Step Clear Post-Purchase Fulfillment Overview */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
              <div className="font-mono text-[11px] text-primary font-semibold">
                1. SUBMIT TARGET INPUT
              </div>
              <div className="font-semibold text-foreground">Form Below or Email</div>
              <p className="text-secondary-foreground leading-relaxed">
                Enter your Waffo Order ID, supplier name/USCC, PI, or certificate number below—or
                reply to your receipt email and attach PDFs to{' '}
                <span className="font-mono text-foreground">{SITE_CONFIG.contactEmail}</span>.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
              <div className="font-mono text-[11px] text-primary font-semibold">
                2. WHEN SLA STARTS
              </div>
              <div className="font-semibold text-foreground">Next Business Hour</div>
              <p className="text-secondary-foreground leading-relaxed">
                Processing begins at the next business hour ({SITE_SLA.deskHours}) after complete
                target input is received: <strong>{SITE_SLA.certReport}</strong> ($99) or{' '}
                <strong>{SITE_SLA.fullDossier}</strong> ($299).
              </p>
            </div>
            <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
              <div className="font-mono text-[11px] text-primary font-semibold">
                3. DIGITAL DELIVERY
              </div>
              <div className="font-semibold text-foreground">Email + Secure PDF Pack</div>
              <p className="text-secondary-foreground leading-relaxed">
                Your finished PDF report, timestamped official portal captures (SHA-256), and EN/CN
                templates are delivered to your checkout email from{' '}
                <span className="font-mono text-foreground">{SITE_CONFIG.contactEmail}</span>.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
              <div className="font-mono text-[11px] text-trend-green font-semibold">
                4. STATUS &amp; REFUNDS
              </div>
              <div className="font-semibold text-foreground">Tracked by Reference ID</div>
              <p className="text-secondary-foreground leading-relaxed">
                Email <span className="font-mono text-foreground">{SITE_CONFIG.contactEmail}</span>{' '}
                with your Waffo Order ID or Reference ID (<code>SD-...</code>) for status checks or
                a 100% refund under our{' '}
                <a
                  href="/refund"
                  onClick={handleLinkClick('/refund')}
                  className="text-foreground underline hover:text-primary"
                >
                  Refund Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Intake Form */}
        <div className="lg:col-span-7 dir-card p-6">
          {submitted ? (
            <div className="py-6 space-y-4 text-center">
              <div className="w-11 h-11 rounded-full bg-secondary border border-border flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6 text-trend-green" />
              </div>
              <h2 className="text-lg font-semibold text-foreground">
                Order Intake Logged — Report Generation Queued
              </h2>
              {referenceId && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-background border border-border font-mono text-xs text-primary">
                  Case Reference ID: {referenceId}
                </div>
              )}
              <p className="text-sm text-secondary-foreground max-w-md mx-auto leading-relaxed">
                We have logged your target input for{' '}
                <strong className="text-foreground">{supplierName}</strong> ({selectedReport.name}).
                Processing starts at the next business hour and your completed PDF report package
                will be emailed to <strong className="text-foreground">{buyerEmail}</strong> within{' '}
                <strong className="text-foreground">{selectedReport.slaLabel}</strong>.
              </p>
              <p className="text-xs text-muted-foreground max-w-md mx-auto">
                Have a Proforma Invoice PDF or certificate PDF to attach? Click below to send files
                directly to <span className="font-mono">{SITE_CONFIG.contactEmail}</span> quoting{' '}
                <span className="font-mono">{referenceId || creemOrderId}</span>.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
                <a
                  href={mailtoDirect}
                  className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 btn-primary-peach"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Attach PI / Certificate PDF via Email
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="h-9 px-4 rounded-md border border-border bg-background hover:border-ring text-xs font-medium text-foreground cursor-pointer"
                >
                  Submit Another Order
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="text-lg font-semibold text-foreground">
                  Submit Purchased Order Details
                </h2>
                <p className="text-xs text-muted-foreground mt-1">
                  Enter the email used at Waffo checkout and the supplier/certificate to verify.
                </p>
              </div>

              {submitError && (
                <div className="p-3 rounded-md border border-rose-500/40 bg-rose-500/10 text-xs text-rose-300 flex items-start justify-between gap-3">
                  <span>{submitError}</span>
                  <a href={mailtoDirect} className="underline font-medium shrink-0 text-foreground">
                    Email directly
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Purchased Digital Report *
                  </label>
                  <select
                    value={reportId}
                    onChange={(e) => setReportId(e.target.value as CoreReportId)}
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
                    Waffo Order / Receipt ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={creemOrderId}
                    onChange={(e) => setCreemOrderId(e.target.value)}
                    placeholder="e.g., ord_... or Waffo receipt #"
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Checkout Email (Delivery Address) *
                  </label>
                  <input
                    type="email"
                    required
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    placeholder="buyer@yourcompany.com"
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Target Supplier Name (EN/CN) or 18-Digit USCC *
                  </label>
                  <input
                    type="text"
                    required
                    value={supplierName}
                    onChange={(e) => setSupplierName(e.target.value)}
                    placeholder="e.g., Ningbo Example Metal Products Co., Ltd."
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Certificate # / CNAS Lab Code / HK PI Beneficiary
                  </label>
                  <input
                    type="text"
                    value={targetReference}
                    onChange={(e) => setTargetReference(e.target.value)}
                    placeholder="e.g., CNAS L1234, FDA K263868, or HK Ltd name"
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Supplier Website / Alibaba / 1688 URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={supplierUrl}
                    onChange={(e) => setSupplierUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    Destination / Importer Country (Optional)
                  </label>
                  <select
                    value={buyerCountry}
                    onChange={(e) => setBuyerCountry(e.target.value)}
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                  >
                    <option value="">Select destination market...</option>
                    <option value="US">United States (US)</option>
                    <option value="UK">United Kingdom (UK)</option>
                    <option value="DE">Germany (DE)</option>
                    <option value="NL">Netherlands (NL)</option>
                    <option value="FR">France (FR)</option>
                    <option value="EU-Other">Other EU / EEA</option>
                    <option value="AU">Australia / New Zealand</option>
                    <option value="CA">Canada (CA)</option>
                    <option value="BR">Brazil (BR)</option>
                    <option value="UAE-SA">UAE / Saudi Arabia</option>
                    <option value="MX">Mexico (MX)</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-foreground mb-1.5">
                    How Did You Find SinoDossier? (Optional)
                  </label>
                  <select
                    value={discoveryChannel}
                    onChange={(e) => setDiscoveryChannel(e.target.value)}
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
                  >
                    <option value="">Select source...</option>
                    <option value="google_search">Google Search</option>
                    <option value="ai_search">ChatGPT / Perplexity / AI Search</option>
                    <option value="reddit">Reddit</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="referral">Colleague / Sourcing Referral</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Additional Details (Optional — attach PDF files via email if needed)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share specific standards (CE/FDA/FCC/UL/UN38.3), Proforma Invoice wire details, or product category..."
                  className="w-full p-2.5 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground resize-none focus:outline-none focus:border-ring"
                />
              </div>

              <label className="flex items-start gap-2 text-xs text-secondary-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={requestNda}
                  onChange={(e) => setRequestNda(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  Request a countersigned{' '}
                  <a
                    href={OPERATOR_IDENTITY.standardNdaPdfPath}
                    download
                    className="text-primary underline"
                  >
                    Standard Mutual NDA (PDF)
                  </a>{' '}
                  before emailing confidential PI documents.
                </span>
              </label>

              <label className="flex items-start gap-2 text-xs text-muted-foreground cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedB2bTerms}
                  onChange={(e) => setAgreedB2bTerms(e.target.checked)}
                  required
                  className="mt-0.5"
                />
                <span>
                  I confirm this order is strictly for B2B commercial supplier due diligence (not a
                  consumer background check or people-search), and I agree to the{' '}
                  <a
                    href="/terms"
                    onClick={handleLinkClick('/terms')}
                    className="text-foreground underline hover:text-primary"
                  >
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a
                    href="/refund"
                    onClick={handleLinkClick('/refund')}
                    className="text-foreground underline hover:text-primary"
                  >
                    Refund Policy
                  </a>
                  .
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center gap-1.5 transition-opacity cursor-pointer disabled:opacity-60 btn-primary-peach"
                >
                  <Send className="w-3.5 h-3.5" />
                  {submitting ? 'Submitting Order Details...' : 'Submit Target Input & Start SLA'}
                </button>
                <a
                  href={mailtoDirect}
                  className="h-10 px-4 rounded-md border border-border bg-background hover:border-ring text-xs font-medium text-secondary-foreground hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email PDFs Directly
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Right: Haven't Paid Yet? + SLA & B2B Boundary Box */}
        <aside className="lg:col-span-5 space-y-4 text-xs">
          <div className="dir-card p-5 space-y-3">
            <div className="font-mono text-[11px] uppercase tracking-wider text-primary font-semibold">
              Haven’t Completed Checkout Yet?
            </div>
            <p className="text-secondary-foreground leading-relaxed">
              Purchase either standardized one-time digital PDF report directly via Waffo Pancake (Merchant
              of Record), then return here with your Waffo Order ID:
            </p>
            <div className="space-y-2">
              <a
                href={getCreemCheckoutUrl('cert-audit')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-9 px-3 rounded-md bg-primary hover:opacity-90 text-primary-foreground font-medium inline-flex items-center justify-between gap-2 btn-primary-peach"
              >
                <span className="inline-flex items-center gap-1.5 truncate">
                  <FileBadge2 className="w-3.5 h-3.5 shrink-0" />
                  {DIGITAL_REPORT_CATALOG['cert-audit'].name}
                </span>
                <span className="font-mono font-bold shrink-0">$99</span>
              </a>
              <a
                href={getCreemCheckoutUrl('pilot-single')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-9 px-3 rounded-md border border-ring bg-accent hover:bg-primary hover:text-primary-foreground text-foreground font-medium inline-flex items-center justify-between gap-2 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 truncate">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  {DIGITAL_REPORT_CATALOG['pilot-single'].name}
                </span>
                <span className="font-mono font-bold shrink-0">$299</span>
              </a>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed pt-1">
              Unsure if a supplier is traceable before paying?{' '}
              <a
                href="/supplier-verification#request-pilot"
                onClick={handleLinkClick('/supplier-verification')}
                className="text-primary underline"
              >
                Request an optional free pre-order traceability check →
              </a>
            </p>
          </div>

          <div className="dir-card p-5 space-y-2.5">
            <div className="flex items-center gap-1.5 font-semibold text-foreground">
              <Clock className="w-4 h-4 text-primary" />
              SLA Clock &amp; Refund Guarantee
            </div>
            <p className="text-secondary-foreground leading-relaxed">{SITE_SLA.clockRule}</p>
            <p className="text-secondary-foreground leading-relaxed">
              <strong className="text-foreground">100% Full Refund Guarantee:</strong> Unused orders
              within 14 days, untraceable entities, or deliveries exceeding the guaranteed business
              hour SLA are refunded 100% to your original payment method via Waffo Pancake.
            </p>
          </div>

          <div className="dir-card p-5 space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-foreground">
              <Lock className="w-4 h-4 text-trend-green" />
              Strict B2B Usage Boundary &amp; Billing
            </div>
            <p className="text-[11px] text-secondary-foreground leading-relaxed">
              {CREEM_CONFIG.b2bBoundaryNotice}
            </p>
            <div className="pt-2 border-t border-border text-[11px] text-muted-foreground flex items-start gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
              <span>
                Processed by {CREEM_CONFIG.merchantOfRecordName} (Merchant of Record).{' '}
                <a
                  href={CREEM_CONFIG.buyerTermsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline hover:text-primary"
                >
                  {CREEM_CONFIG.buyerTermsLabel}
                </a>{' '}
                ·{' '}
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
          </div>
        </aside>
      </div>
    </div>
  );
};
