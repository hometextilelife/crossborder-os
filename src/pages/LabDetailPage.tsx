import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileBadge2,
  FlaskConical,
  HelpCircle,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  getTestingLabBySlug,
  TESTING_LABS,
} from '../data/cnasLabs';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';
import type { VerificationPlanId } from './SupplierVerificationPage';

interface LabDetailPageProps {
  slug: string;
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string, plan?: VerificationPlanId) => void;
}

export const LabDetailPage: React.FC<LabDetailPageProps> = ({
  slug,
  navigate,
  onVerifySupplier,
}) => {
  const lab = getTestingLabBySlug(slug);

  if (!lab) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-foreground">Testing Lab Guide Not Found</h1>
        <p className="mt-2 text-sm text-secondary-foreground">
          Browse our China CNAS / ISO 17025 &amp; EU Notified Body verification directory or order
          a 24-business-hour $99 Certificate &amp; CNAS Lab Verification Report for any lab.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/labs')}
            className="h-10 px-4 rounded-md border border-border bg-card text-sm font-medium text-foreground cursor-pointer"
          >
            Back to Lab Directory
          </button>
          <button
            type="button"
            onClick={() =>
              onVerifySupplier
                ? onVerifySupplier(`Lab Audit: ${slug.replace(/-/g, ' ')}`, 'cert-audit')
                : navigate('/supplier-verification')
            }
            className="h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold btn-primary-peach cursor-pointer"
          >
            Audit Certificate ($99 · 24h)
          </button>
        </div>
      </div>
    );
  }

  const peerLabs = TESTING_LABS.filter(
    (other) => other.slug !== lab.slug && other.category === lab.category
  ).slice(0, 5);

  const handleOrder = (plan: VerificationPlanId, placement: string) => {
    trackEvent('lab_detail_cta_click', { lab_slug: lab.slug, plan, placement });
    if (onVerifySupplier) {
      onVerifySupplier(`${lab.shortName} Report Verification`, plan);
    } else {
      navigate('/supplier-verification');
    }
  };

  return (
    <div className="bg-background text-foreground">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* BREADCRUMB */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <a
            href="/labs"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/labs');
              }
            }}
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            CNAS &amp; Testing Lab Directory
          </a>
          <span>/</span>
          <span className="text-foreground font-medium truncate">{lab.shortName}</span>
        </nav>

        {/* HEADER CARD */}
        <section className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-secondary border border-border font-mono text-[11px] text-primary">
              <FlaskConical className="w-3.5 h-3.5" />
              {lab.categoryLabel}
            </span>
            {lab.accreditationFramework.map((acc) => (
              <span
                key={acc}
                className="px-2 py-0.5 rounded-sm bg-accent border border-border text-[11px] text-foreground"
              >
                {acc}
              </span>
            ))}
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            How to Verify a {lab.shortName} Test Report or Certificate (2026 Buyer Guide)
          </h1>

          <p className="text-sm text-secondary-foreground leading-relaxed">{lab.overview}</p>

          <div className="pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <div className="uppercase tracking-wider text-[10px] text-muted-foreground">
                Full Entity / Aliases
              </div>
              <div className="mt-1 font-medium text-foreground">{lab.name}</div>
              <div className="mt-0.5 text-muted-foreground">
                Common PDF labels: {lab.aliases.join(' · ')}
              </div>
            </div>
            <div>
              <div className="uppercase tracking-wider text-[10px] text-muted-foreground">
                Primary Operating Hub
              </div>
              <div className="mt-1 font-medium text-foreground">{lab.headquarters}</div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {lab.typicalStandards.map((std) => (
                  <span
                    key={std}
                    className="px-2 py-0.5 rounded-sm bg-background border border-border font-mono text-[10.5px] text-secondary-foreground"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex flex-wrap items-center gap-2.5">
            <a
              href={lab.officialVerifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-3.5 rounded-md border border-ring bg-background hover:bg-accent text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-primary" />
              {lab.officialVerifyLabel}
            </a>
            {lab.secondaryPortalUrl && (
              <a
                href={lab.secondaryPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-3.5 rounded-md border border-border bg-background hover:border-ring text-xs font-medium text-secondary-foreground hover:text-foreground inline-flex items-center gap-1.5 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-trend-green" />
                {lab.secondaryPortalLabel || 'Secondary Official Registry'}
              </a>
            )}
          </div>
        </section>

        {/* COMMON TRAPS + VERIFICATION STEPS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-xl border border-rose-500/35 bg-card p-6 space-y-3">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" />
              1. Common Forgery &amp; Scope Traps on {lab.shortName} PDFs
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-secondary-foreground leading-relaxed">
              {lab.commonBuyerTraps.map((trap) => (
                <li key={trap} className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                  <span>{trap}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-border bg-card p-6 space-y-3">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-trend-green" />
              2. Step-by-Step Verification Protocol
            </h2>
            <ol className="space-y-2.5 text-xs sm:text-sm text-secondary-foreground leading-relaxed">
              {lab.verificationSteps.map((step, idx) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-secondary border border-border font-mono text-[11px] font-semibold text-primary flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-4 pt-3 border-t border-border text-xs text-secondary-foreground leading-relaxed">
              <strong className="text-foreground">Amazon &amp; Customs Note:</strong>{' '}
              {lab.amazonComplianceNote}
            </div>
          </section>
        </div>

        {/* $99 CONVERSION CARD */}
        <section className="rounded-xl border border-ring bg-card p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-secondary border border-border text-primary text-xs font-mono font-semibold">
              <FileBadge2 className="w-3.5 h-3.5" />
              Instant Automated PDF Delivery · 100% Refund if Untraceable
            </span>
            <span className="text-xs font-mono text-muted-foreground">
              $99 Cert &amp; Lab Report · $299 Full Factory + PI Dossier
            </span>
          </div>

          <h2 className="text-xl font-semibold text-foreground">
            Have a {lab.shortName} PDF From a Chinese Supplier? Verify It Before You Ship.
          </h2>
          <p className="text-sm text-secondary-foreground leading-relaxed">
            Our automated verification engine cross-checks your exact report serial against official
            issuing-laboratory portals, verifies live CNAS / ISO 17025 or EU NANDO scope for your exact
            standard, and confirms the report applicant matches your supplier’s Chinese SAMR entity
            and Proforma Invoice.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleOrder('cert-audit', 'lab-detail-cert99')}
              className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-semibold inline-flex items-center gap-2 btn-primary-peach cursor-pointer"
            >
              <FileBadge2 className="w-4 h-4" />
              Order $99 Cert &amp; Lab Verification Report
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleOrder('pilot-single', 'lab-detail-full299')}
              className="h-10 px-4 rounded-md border border-border bg-background hover:border-ring text-sm font-medium text-foreground inline-flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-trend-green" />
              Full Factory + PI + Cert Dossier ($299)
            </button>
            <button
              type="button"
              onClick={() => navigate('/tools/cert-check')}
              className="h-10 px-4 rounded-md border border-border bg-background hover:bg-accent text-sm font-medium text-secondary-foreground hover:text-foreground cursor-pointer"
            >
              Free Cert Reality Check
            </button>
          </div>
        </section>

        {/* FAQS */}
        {lab.faqs.length > 0 && (
          <section className="rounded-xl border border-border bg-card p-6 space-y-4">
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-primary" />
              Frequently Asked Questions — {lab.shortName} Reports
            </h2>
            <div className="space-y-3">
              {lab.faqs.map((faq) => (
                <div key={faq.q} className="p-4 rounded-lg bg-background/70 border border-border">
                  <div className="text-sm font-semibold text-foreground">{faq.q}</div>
                  <p className="mt-1.5 text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PEER LABS */}
        {peerLabs.length > 0 && (
          <section className="rounded-xl border border-border bg-card p-6">
            <div className="flex items-center justify-between gap-2 mb-3">
              <h2 className="text-sm font-semibold text-foreground">
                Other {lab.categoryLabel} Verification Guides
              </h2>
              <a
                href="/labs"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/labs');
                  }
                }}
                className="text-xs text-primary hover:underline inline-flex items-center gap-1"
              >
                All {TESTING_LABS.length} Labs
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="divide-y divide-border/70">
              {peerLabs.map((peer) => (
                <a
                  key={peer.slug}
                  href={`/labs/${peer.slug}`}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      navigate(`/labs/${peer.slug}` as RoutePath);
                    }
                  }}
                  className="py-2.5 flex items-center justify-between gap-2 hover:bg-accent/40 px-2 -mx-2 rounded transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-foreground truncate">{peer.name}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {peer.typicalStandards.slice(0, 3).join(' · ')}
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
