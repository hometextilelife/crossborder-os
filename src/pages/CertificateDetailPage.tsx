import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileBadge2,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { detectIdentifier, getCertificateBySlug } from '../data/certRegistry';
import type { RoutePath } from '../components/Navbar';
import type { VerificationPlanId } from './SupplierVerificationPage';

interface CertificateDetailPageProps {
  slug: string;
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string, plan?: VerificationPlanId) => void;
}

export const CertificateDetailPage: React.FC<CertificateDetailPageProps> = ({
  slug,
  navigate,
  onVerifySupplier,
}) => {
  const cert = getCertificateBySlug(slug);

  if (!cert) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-semibold text-foreground">
          Official Certificate Record Not Indexed
        </h1>
        <p className="text-sm text-secondary-foreground">
          Most CE, UL, RoHS, UN38.3, and FCC test reports live in domestic Chinese CNAS lab systems
          rather than public overseas registries. Use our free screener or order a 24-hour $99
          Certificate &amp; CNAS Lab Verification Report.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/tools/cert-check')}
            className="h-10 px-4 rounded-md border border-border bg-card text-sm font-medium text-foreground cursor-pointer"
          >
            Open Cert Reality Check
          </button>
          <button
            type="button"
            onClick={() =>
              onVerifySupplier
                ? onVerifySupplier(`Certificate Audit: ${slug.toUpperCase()}`, 'cert-audit')
                : navigate('/supplier-verification')
            }
            className="h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold btn-primary-peach cursor-pointer"
          >
            Audit This Certificate ($99 · 24h)
          </button>
        </div>
      </div>
    );
  }

  const detected = detectIdentifier(cert.regId);
  const bodyLabel = cert.body === 'FDA_510K' ? 'US FDA 510(k) Clearance' : `${cert.region} ${cert.body}`;

  return (
    <div className="bg-background text-foreground">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <a
            href="/tools/cert-check"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/tools/cert-check');
              }
            }}
            className="inline-flex items-center gap-1 hover:text-foreground"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Certificate Reality Check
          </a>
          <span>/</span>
          <span className="font-mono text-foreground">{cert.regId}</span>
        </nav>

        <section className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-sm bg-emerald-500/15 border border-emerald-500/35 font-mono font-semibold text-trend-green">
              OFFICIAL PUBLIC FILING · {bodyLabel}
            </span>
            <span className="px-2 py-1 rounded-sm bg-secondary border border-border text-foreground font-mono">
              Status: {cert.status}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            {cert.regId} — {bodyLabel} Verification &amp; Registered China Manufacturer
          </h1>

          <p className="text-sm text-secondary-foreground leading-relaxed">
            Public official filing <strong className="font-mono text-foreground">{cert.regId}</strong>{' '}
            is listed under <strong className="text-foreground">{cert.holders[0]?.name}</strong> (Role:{' '}
            {cert.role}). Before accepting this registration number from an Alibaba supplier or
            trading company, verify that your contracting Proforma Invoice issuer is legally
            affiliated with this registered holder—not an unauthorized broker borrowing an OEM’s
            filing.
          </p>

          {detected?.officialPortalUrl && (
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={detected.officialPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-9 px-4 rounded-md border border-ring bg-background hover:bg-accent text-xs font-medium text-foreground inline-flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5 text-primary" />
                {detected.officialPortalLabel || 'Verify on Official Government Portal'}
              </a>
              <button
                type="button"
                onClick={() => navigate('/labs')}
                className="h-9 px-3.5 rounded-md border border-border bg-background hover:border-ring text-xs font-medium text-secondary-foreground hover:text-foreground cursor-pointer"
              >
                Check CNAS Testing Lab Directory →
              </button>
            </div>
          )}
        </section>

        {/* REGISTERED HOLDERS */}
        <section className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
            <Building2 className="w-4 h-4 text-primary" />
            Registered China Entity Linked to {cert.regId}
          </h2>
          <div className="space-y-3">
            {cert.holders.map((h) => (
              <div
                key={h.slug}
                className="p-4 rounded-lg bg-background/80 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <a
                    href={`/suppliers/${h.slug}`}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate(`/suppliers/${h.slug}` as RoutePath);
                      }
                    }}
                    className="text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors block truncate"
                  >
                    {h.name}
                  </a>
                  <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-2">
                    <span>{h.city ? `${h.city}, ${h.province || 'China'}` : 'China'}</span>
                    <span>·</span>
                    <span className="font-mono">{h.markets.join(' / ')}</span>
                  </div>
                </div>
                <a
                  href={`/suppliers/${h.slug}`}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      navigate(`/suppliers/${h.slug}` as RoutePath);
                    }
                  }}
                  className="h-9 px-3.5 rounded-md border border-border bg-card hover:border-ring text-xs font-medium text-foreground inline-flex items-center gap-1.5 shrink-0"
                >
                  Inspect Supplier Snapshot
                  <ArrowRight className="w-3.5 h-3.5 text-primary" />
                </a>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-lg border border-amber-500/35 bg-amber-500/10 text-xs text-secondary-foreground flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
            <span>
              <strong className="text-foreground">Borrowed-Certificate Warning:</strong> Seeing a
              real {bodyLabel} number proves the original holder registered it—NOT that the
              salesperson emailing you works for that factory or that your Proforma Invoice bank
              account belongs to them.
            </span>
          </div>
        </section>

        {/* CONVERSION CARD */}
        <section className="rounded-xl border border-ring bg-card p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="text-primary font-semibold inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5" />
              CROSS-VERIFY HOLDER VS. YOUR PROFORMA INVOICE &amp; CHINA SAMR
            </span>
            <span className="text-muted-foreground">24h Cert Audit ($99) · 48–72h Dossier ($299)</span>
          </div>
          <h2 className="text-xl font-semibold text-foreground">
            Verify That Your Supplier Legally Controls {cert.regId} Before Shipping
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-secondary-foreground">
            {[
              'Confirm Chinese SAMR legal entity & 18-digit USCC match the certificate holder',
              'Trace Structure B equity linkage if invoicing via an export subsidiary or Hong Kong entity',
              'Authenticate supporting CE / UL / FCC / ISO 17025 lab test reports directly with CNAS labs',
              '100% full refund guarantee if untraceable or business-hour SLA is missed',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onVerifySupplier
                  ? onVerifySupplier(`${cert.regId} — ${cert.holders[0]?.name || ''}`, 'cert-audit')
                  : navigate('/supplier-verification')
              }
              className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-semibold inline-flex items-center gap-2 btn-primary-peach cursor-pointer"
            >
              <FileBadge2 className="w-4 h-4" />
              Order 24h Cert &amp; Lab Report ($99)
            </button>
            <button
              type="button"
              onClick={() =>
                onVerifySupplier
                  ? onVerifySupplier(cert.holders[0]?.name || cert.regId, 'pilot-single')
                  : navigate('/supplier-verification')
              }
              className="h-10 px-4 rounded-md border border-border bg-background hover:border-ring text-xs sm:text-sm font-medium text-foreground inline-flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-trend-green" />
              Order Full Factory &amp; PI Dossier ($299)
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
