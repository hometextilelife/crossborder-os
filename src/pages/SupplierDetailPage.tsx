import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileBadge2,
  Globe2,
  Lock,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  getSupplierBySlug,
  getSuppliersInCluster,
  MARKET_LABELS,
  MARKET_SHORT,
  SUPPLIER_DB_META,
  type PublicSupplier,
} from '../data/suppliers';
import { useI18n } from '../i18n/I18nContext';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';
import type { VerificationPlanId } from './SupplierVerificationPage';

interface SupplierDetailPageProps {
  slug: string;
  navigate: (path: RoutePath) => void;
  onVerifySupplier: (supplierName: string, plan?: VerificationPlanId) => void;
}

const PATTERN_NOTICE: Record<
  PublicSupplier['name_pattern'],
  { title: string; body: string; tone: string }
> = {
  trading_indicative: {
    title: 'Objective Name Signal: Trading / Import-Export Terminology',
    body: 'This English name contains trading or import-export keywords. In China, that frequently indicates either an Export Subsidiary linked to a parent plant (Structure B) or an unlinked trading intermediary (Structure C). Shareholder linkage verification is strongly advised before wiring a deposit.',
    tone: 'border-amber-500/40 bg-amber-500/10 text-foreground',
  },
  manufacturing_indicative: {
    title: 'Objective Name Signal: Manufacturing / Industrial Terminology',
    body: 'This English name contains industrial or manufacturing keywords and appears in official overseas regulatory registries. Domestic Chinese registry, paid-in capital, and 3-year court enforcement checks are still recommended before wiring bulk deposits.',
    tone: 'border-emerald-500/40 bg-emerald-500/10 text-foreground',
  },
  mixed: {
    title: 'Objective Name Signal: Commercial / Technology Profile (Scope Unconfirmed)',
    body: 'Overseas compliance registries alone do not confirm statutory manufacturing scope or domestic equity ownership in China. Verify the exact 18-digit Unified Social Credit Code and parent-plant link before paying a deposit.',
    tone: 'border-border bg-card text-foreground',
  },
};

export const SupplierDetailPage: React.FC<SupplierDetailPageProps> = ({
  slug,
  navigate,
  onVerifySupplier,
}) => {
  const { locale } = useI18n();
  const supplier = getSupplierBySlug(slug);

  if (!supplier) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-foreground">Public Supplier Profile Not Found</h1>
        <p className="mt-2 text-sm text-secondary-foreground">
          This entity is not yet indexed in our public overseas directory—but we can still verify
          any Chinese supplier directly from official domestic Chinese registries in 48–72 hours.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => navigate('/suppliers')}
            className="h-10 px-4 rounded-md border border-border bg-card text-sm font-medium text-foreground cursor-pointer"
          >
            Back to Directory
          </button>
          <button
            onClick={() => onVerifySupplier(slug.replace(/-/g, ' '), 'pilot-single')}
            className="h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-medium btn-primary-peach cursor-pointer"
          >
            Verify This Supplier ($299)
          </button>
        </div>
      </div>
    );
  }

  const notice = PATTERN_NOTICE[supplier.name_pattern] || PATTERN_NOTICE.mixed;
  const bodyLabels = Array.from(
    new Set(
      (supplier.compliance_badges || []).map((b) =>
        b.body === 'FDA_510K' ? 'FDA 510(k)' : b.body
      )
    )
  ).slice(0, 3);
  const regPhrase =
    bodyLabels.length > 0 ? bodyLabels.join(' / ') : supplier.target_markets.join(' / ');
  const localizedSummary =
    (locale === 'es' ? supplier.ai_summary?.es : undefined) || supplier.ai_summary?.en;
  const peers = supplier.industrial_cluster_slug
    ? getSuppliersInCluster(supplier.industrial_cluster_slug)
        .filter((p) => p.slug !== supplier.slug)
        .slice(0, 6)
    : [];

  const handleVerifyClick = (placement: string, plan: VerificationPlanId = 'pilot-single') => {
    trackEvent('supplier_profile_verify_click', {
      supplier_slug: supplier.slug,
      placement,
      plan,
      markets: supplier.target_markets.join(','),
    });
    onVerifySupplier(supplier.canonical_name_en, plan);
  };

  return (
    <div className="bg-background text-foreground">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-10">
        {/* BREADCRUMB */}
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <a
            href="/suppliers"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/suppliers');
              }
            }}
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Public Supplier Directory
          </a>
          <span>/</span>
          {supplier.industrial_cluster_slug && supplier.industrial_cluster_name ? (
            <>
              <a
                href={`/clusters/${supplier.industrial_cluster_slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(`/clusters/${supplier.industrial_cluster_slug}` as RoutePath);
                }}
                className="hover:text-foreground transition-colors"
              >
                {supplier.industrial_cluster_name}
              </a>
              <span>/</span>
            </>
          ) : null}
          <span className="text-foreground font-medium truncate">{supplier.canonical_name_en}</span>
        </nav>

        {/* PUBLIC SNAPSHOT VS HUMAN AUDIT BOUNDARY BANNER */}
        <div className="mb-4 rounded-lg border border-border bg-secondary/40 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-secondary-foreground">
          <span>
            <strong className="text-foreground">Public Overseas Registry Snapshot</strong> (synced{' '}
            <span className="font-mono text-foreground">{SUPPLIER_DB_META.generatedAt}</span>) —
            Mainland Chinese SAMR, CNAS lab scope, judicial auctions, tax arrears &amp; HK PI
            records are <strong className="text-foreground">not included in this free public snapshot</strong>.
          </span>
          <a
            href="/about"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/about');
              }
            }}
            className="text-primary hover:underline shrink-0"
          >
            Correction / Methodology
          </a>
        </div>

        {/* 1. HEADER CARD */}
        <section className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {supplier.target_markets.map((m) => (
              <span
                key={m}
                className="px-2.5 py-1 rounded-sm bg-accent border border-border font-medium text-foreground"
              >
                Public Record: {MARKET_LABELS[m] || m}
              </span>
            ))}
            {supplier.cross_market_score >= 2 && (
              <span className="px-2.5 py-1 rounded-sm bg-emerald-500/15 border border-emerald-500/30 font-semibold text-trend-green">
                Cross-Source Public Match ({supplier.cross_market_score} Regions · CN Registry Not Yet Reviewed)
              </span>
            )}
          </div>

          <h1 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            {supplier.canonical_name_en} — {regPhrase} Compliance Profile &amp; Factory Verification
          </h1>

          {supplier.aliases.length > 1 && (
            <p className="mt-2 text-xs text-muted-foreground">
              Also listed in public registries as:{' '}
              <span className="text-secondary-foreground">
                {supplier.aliases.slice(1, 5).join(' · ')}
              </span>
            </p>
          )}

          <div className="mt-6 pt-5 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <div className="uppercase tracking-wider text-muted-foreground text-[10px]">
                Location / China Cluster
              </div>
              <div className="mt-1 font-medium text-foreground flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>
                  {supplier.city
                    ? `${supplier.city}, ${supplier.province || 'China'}`
                    : 'China (Verify Exact City in Registry)'}
                </span>
              </div>
            </div>
            <div>
              <div className="uppercase tracking-wider text-muted-foreground text-[10px]">
                Official Public Sources
              </div>
              <div className="mt-1 font-medium text-foreground font-mono">
                {supplier.data_sources.join(' · ')}
              </div>
            </div>
            <div>
              <div className="uppercase tracking-wider text-muted-foreground text-[10px]">
                Matched Public Filings
              </div>
              <div className="mt-1 font-medium text-foreground">
                {supplier.source_record_count} official record(s)
              </div>
            </div>
          </div>
        </section>

        {/* 2. OBJECTIVE NAMING SIGNAL */}
        <section className={`mt-6 rounded-xl border p-5 ${notice.tone}`}>
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold">{notice.title}</div>
              <p className="mt-1 text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                {notice.body}
              </p>
            </div>
          </div>
        </section>

        {/* 3. FREE PUBLIC OVERSEAS RECORDS */}
        <section className="mt-8 rounded-xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-semibold text-foreground">
                1. Public Overseas Compliance Records (Free)
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Directly extracted from official government open-data registries. No guesswork or
                unverified third-party broker claims.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-accent text-xs text-secondary-foreground">
              <CheckCircle2 className="w-3.5 h-3.5 text-trend-green" />
              Public Official Facts
            </span>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="py-2.5 pr-4">Market</th>
                  <th className="py-2.5 pr-4">Authority</th>
                  <th className="py-2.5 pr-4">Registration ID</th>
                  <th className="py-2.5 pr-4">Listed Role</th>
                  <th className="py-2.5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {supplier.compliance_badges.map((b, idx) => (
                  <tr key={`${b.body}-${b.reg_id}-${idx}`}>
                    <td className="py-3 pr-4 font-medium text-foreground">
                      {MARKET_SHORT[b.region] || b.region}
                    </td>
                    <td className="py-3 pr-4 text-foreground">
                      {b.source_url ? (
                        <a
                          href={b.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-primary underline decoration-border"
                        >
                          {b.body}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        b.body
                      )}
                    </td>
                    <td className="py-3 pr-4 font-mono text-xs text-secondary-foreground">
                      {b.reg_id}
                    </td>
                    <td className="py-3 pr-4 text-secondary-foreground">{b.role}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-sm bg-accent border border-border text-[11px] font-medium text-foreground">
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-5 pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <div className="uppercase tracking-wider text-muted-foreground text-[10px]">
                Public Registered Address
              </div>
              <p className="mt-1 text-secondary-foreground leading-relaxed">
                {supplier.address_en || 'Not disclosed in overseas filing'}
              </p>
            </div>
            <div>
              <div className="uppercase tracking-wider text-muted-foreground text-[10px]">
                Reported Product Categories
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {supplier.primary_categories.slice(0, 6).map((cat) => (
                  <span
                    key={cat}
                    className="px-2 py-0.5 rounded-sm bg-accent border border-border text-[11px] text-secondary-foreground"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. LOCKED DOMESTIC CHINESE REGISTRY GAPS -> $99 / $299 CONVERSION */}
        <section className="mt-8 rounded-xl border border-ring bg-card p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-secondary border border-border text-primary text-xs font-mono font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% Buyer-Funded · Standardized B2B PDF Reports
            </span>
            <span className="text-xs font-mono text-muted-foreground">
              $99 Cert Report (24 bus. hrs) · $299 Registry Dossier (48–72 bus. hrs)
            </span>
          </div>

          <h2 className="mt-4 text-xl sm:text-2xl font-semibold text-foreground">
            Planning to order from {supplier.canonical_name_en}?
          </h2>
          <p className="mt-2 text-sm text-secondary-foreground leading-relaxed">
            Public {regPhrase} records prove registration—not who controls the bank account or
            production line. Get our independent 3-piece verification dossier (ownership trace,
            entity cross-check, and compliance audit) before sending a 30% deposit.
          </p>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
            {[
              'Exact Chinese Legal Name & 18-Digit Unified Social Credit Code',
              'Paid-In Capital, Industrial-Park vs. Office Suite Address & Manufacturing Scope',
              'Shareholder Tree: Direct Factory vs. Linked Export Subsidiary vs. Unlinked Broker',
              '3-Year Court Disputes, Active Enforcements, Plant Judicial Auctions & Tax Arrears',
              'Proforma Invoice (PI) SWIFT Bank Account & Certificate Holder Alignment',
              'Timestamped Official Screenshots + EN/CN Outreach Scripts + 2–3 Backup Factories',
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-lg border border-border bg-background/70 p-3.5 text-secondary-foreground"
              >
                <Lock className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleVerifyClick('profile-full299-cta', 'pilot-single')}
              className="h-11 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-semibold inline-flex items-center gap-2 btn-primary-peach cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Order Full Dossier — Verify First →
            </button>
            <button
              onClick={() => handleVerifyClick('profile-cert99-cta', 'cert-audit')}
              className="h-11 px-5 rounded-md border border-ring bg-accent hover:bg-primary hover:text-primary-foreground text-sm font-semibold text-foreground inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <FileBadge2 className="w-4 h-4 text-primary" />
              Audit Certificate &amp; CNAS Lab ($99 · 24h)
            </button>
            <button
              onClick={() => navigate('/tools/cert-check')}
              className="h-11 px-4 rounded-md border border-border bg-background hover:bg-accent text-sm font-medium text-secondary-foreground hover:text-foreground inline-flex items-center gap-2 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4 text-primary" />
              Free Cert Reality Check
            </button>
          </div>
        </section>

        {/* 5. CLUSTER CONTEXT & PRE-WIRE CHECKLIST */}
        {localizedSummary && (
          <section className="mt-8 rounded-xl border border-border bg-card p-6">
            <h2 className="text-base sm:text-lg font-semibold text-foreground flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-primary" />
              3. Industrial Cluster Context &amp; Pre-Wire Checklist
            </h2>
            <p className="mt-2.5 text-sm text-secondary-foreground leading-relaxed">
              {localizedSummary.overview}
            </p>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {localizedSummary.cluster_context}
            </p>
            <ul className="mt-4 space-y-2 text-xs sm:text-sm text-secondary-foreground">
              {localizedSummary.pre_wire_focus.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 6. PEER SUPPLIERS IN SAME CLUSTER */}
        {peers.length > 0 && (
          <section className="mt-8 rounded-xl border border-border bg-card p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-base font-semibold text-foreground">
                Other Publicly Registered Suppliers in {supplier.city || 'This Cluster'}
              </h2>
              {supplier.industrial_cluster_slug && (
                <a
                  href={`/clusters/${supplier.industrial_cluster_slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/clusters/${supplier.industrial_cluster_slug}` as RoutePath);
                  }}
                  className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
                >
                  View all in cluster
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            <div className="divide-y divide-border/70">
              {peers.map((peer) => (
                <a
                  key={peer.slug}
                  href={`/suppliers/${peer.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(`/suppliers/${peer.slug}` as RoutePath);
                  }}
                  className="py-3 flex flex-wrap items-center justify-between gap-2 hover:bg-accent/50 px-2 -mx-2 rounded-md transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-foreground truncate">
                      {peer.canonical_name_en}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">
                      {peer.primary_categories.slice(0, 2).join(' · ')}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {peer.target_markets.map((m) => (
                      <span
                        key={m}
                        className="px-2 py-0.5 rounded-sm bg-accent border border-border text-[11px] text-foreground"
                      >
                        {MARKET_SHORT[m] || m}
                      </span>
                    ))}
                    <Building2 className="w-3.5 h-3.5 text-muted-foreground ml-1" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* 7. COMPLIANCE DISCLAIMER */}
        <div className="mt-8 pt-6 border-t border-border text-xs text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Methodology &amp; Neutrality Notice:</strong> This
          public profile summarizes official government open-data records (US FDA, EU EUDAMED SANTE
          DataLake, Brazil ANVISA &amp; ANATEL) and objective English naming patterns. It is
          provided strictly for commercial research reference and does not constitute legal advice
          or a negative credit assertion.
        </div>
      </div>
    </div>
  );
};
