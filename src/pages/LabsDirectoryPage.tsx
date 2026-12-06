import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileBadge2,
  FlaskConical,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  LAB_CATEGORY_LABELS,
  TESTING_LABS,
  searchTestingLabs,
  type LabCategory,
} from '../data/cnasLabs';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';
import type { VerificationPlanId } from './SupplierVerificationPage';

interface LabsDirectoryPageProps {
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string, plan?: VerificationPlanId) => void;
}

const CATEGORY_TABS: Array<{ id: 'ALL' | LabCategory; label: string }> = [
  { id: 'ALL', label: `All Labs (${TESTING_LABS.length})` },
  { id: 'global_tic', label: 'Global TIC (China)' },
  { id: 'china_national', label: 'China National / Listed' },
  { id: 'shenzhen_export_lab', label: 'Shenzhen Export Labs' },
  { id: 'eu_notified_body', label: 'EU Notified Bodies' },
];

export const LabsDirectoryPage: React.FC<LabsDirectoryPageProps> = ({
  navigate,
  onVerifySupplier,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'ALL' | LabCategory>('ALL');

  const filtered = useMemo(() => {
    const base = query.trim() ? searchTestingLabs(query, TESTING_LABS.length) : TESTING_LABS;
    if (category === 'ALL') return base;
    return base.filter((l) => l.category === category);
  }, [query, category]);

  const handleOrderCert = (label: string, placement: string) => {
    trackEvent('lab_directory_cta_click', { placement, label });
    if (onVerifySupplier) {
      onVerifySupplier(label, 'cert-audit');
    } else {
      navigate('/supplier-verification');
    }
  };

  return (
    <div className="bg-background text-foreground">
      {/* HERO — Balanced 12-Col Layout */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] font-mono text-secondary-foreground mb-4">
                <FlaskConical className="w-3.5 h-3.5 text-primary" />
                <span className="font-semibold text-foreground">
                  China CNAS / ISO 17025 &amp; EU Notified Body Directory
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-trend-green">{TESTING_LABS.length} Labs Indexed</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-foreground">
                Verify the Testing Lab Behind Your Chinese Supplier’s{' '}
                <span className="text-primary">CE, FDA, FCC, UL &amp; UN38.3 PDF</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-secondary-foreground leading-relaxed max-w-2xl">
                Received a test report from SGS, TÜV, Intertek, CTI, EMTEK, LCS, BCTC, or an EU
                Notified Body like NB 1282? Look up official verification portals, common PDF
                tampering patterns, and CNAS / EU NANDO scope checks before shipping to Amazon FBA
                or EU/US customs.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleOrderCert(
                      query.trim() || 'Certificate & CNAS Lab Verification',
                      'labs-hero-cert99'
                    )
                  }
                  className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Order 24h Cert &amp; Lab Report ($99)
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/tools/cert-check')}
                  className="h-10 px-4 rounded-md border border-border bg-card hover:border-ring text-xs sm:text-sm font-medium text-foreground inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FileBadge2 className="w-4 h-4 text-primary" />
                  Free Cert / ID Reality Check
                </button>
              </div>
            </div>

            <aside className="lg:col-span-5 rounded-xl border border-border bg-card/95 p-5 space-y-3.5 text-xs">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-foreground">
                  Directory Coverage Breakdown
                </span>
                <span className="font-mono text-[11px] text-trend-green">OFFICIAL PORTALS</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="p-3 rounded-lg bg-background/80 border border-border">
                  <div className="font-mono text-base font-bold text-foreground">8</div>
                  <div className="text-[11px] text-muted-foreground">Global TIC China Labs</div>
                </div>
                <div className="p-3 rounded-lg bg-background/80 border border-border">
                  <div className="font-mono text-base font-bold text-foreground">7</div>
                  <div className="text-[11px] text-muted-foreground">China Listed / National</div>
                </div>
                <div className="p-3 rounded-lg bg-background/80 border border-border">
                  <div className="font-mono text-base font-bold text-primary">7</div>
                  <div className="text-[11px] text-muted-foreground">Shenzhen Export Labs</div>
                </div>
                <div className="p-3 rounded-lg bg-background/80 border border-border">
                  <div className="font-mono text-base font-bold text-warning">2</div>
                  <div className="text-[11px] text-muted-foreground">EU Notified Bodies</div>
                </div>
              </div>
              <p className="text-[11.5px] text-secondary-foreground leading-relaxed pt-1">
                Every guide includes the lab’s real official verification domain (to beat fake PDF
                QR codes), live CNAS / NANDO scope traps, and Amazon compliance rules.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* SEARCH + FILTER */}
      <section className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="rounded-xl border border-border bg-card p-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lab name, CNAS code, NB number, or standard (e.g. SGS, NB 1282, LCS, BCTC, UN38.3, UL 62368)..."
              className="w-full h-10 pl-9 pr-3 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  category === tab.id
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-secondary-foreground border-border hover:border-ring hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* RESULTS GRID */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-8 text-center space-y-3">
            <ShieldAlert className="w-7 h-7 text-warning mx-auto" />
            <h2 className="text-base font-semibold text-foreground">
              Lab &ldquo;{query.trim()}&rdquo; not in our quick directory yet
            </h2>
            <p className="text-xs sm:text-sm text-secondary-foreground max-w-xl mx-auto leading-relaxed">
              China has over 15,000 CNAS-accredited laboratories—and hundreds of unaccredited
              certificate mills. Our 24-business-hour $99 Certificate &amp; CNAS Lab Verification
              Report checks ANY issuing lab’s active CNAS/CMA scope on las.cnas.org.cn and
              authenticates the report serial directly with the lab.
            </p>
            <button
              type="button"
              onClick={() => handleOrderCert(`Lab Check: ${query.trim()}`, 'labs-empty-cert99')}
              className="h-9 px-4 rounded-md bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
            >
              Verify &ldquo;{query.trim()}&rdquo; Report ($99 · 24h)
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((lab) => (
              <div
                key={lab.slug}
                className="rounded-xl border border-border bg-card hover:border-ring p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-sm bg-accent border border-border text-[10.5px] font-mono text-secondary-foreground">
                      {LAB_CATEGORY_LABELS[lab.category]}
                    </span>
                    <a
                      href={lab.officialVerifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Official Portal
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>

                  <a
                    href={`/labs/${lab.slug}`}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate(`/labs/${lab.slug}` as RoutePath);
                      }
                    }}
                    className="block mt-2.5 text-base font-semibold text-foreground hover:text-primary transition-colors leading-snug"
                  >
                    {lab.name}
                  </a>

                  <p className="mt-2 text-xs text-secondary-foreground leading-relaxed line-clamp-3">
                    {lab.overview}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {lab.typicalStandards.slice(0, 4).map((std) => (
                      <span
                        key={std}
                        className="px-2 py-0.5 rounded-sm bg-background border border-border font-mono text-[10.5px] text-secondary-foreground"
                      >
                        {std}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0" />
                    {lab.accreditationFramework[0]}
                  </span>
                  <a
                    href={`/labs/${lab.slug}`}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate(`/labs/${lab.slug}` as RoutePath);
                      }
                    }}
                    className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary shrink-0"
                  >
                    Verification Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* NEUTRALITY NOTE */}
        <div className="rounded-xl border border-border bg-card/60 p-4 text-xs text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Editorial Neutrality &amp; Scope Notice:</strong>{' '}
          Inclusion in this directory is strictly informational and does not constitute an
          endorsement or negative credit assertion against any testing organization. Accreditation
          scopes (CNAS ISO 17025, CPSC, FCC OET, EU NANDO) change over time and must always be
          verified live for your exact product standard and test report serial number.
        </div>
      </section>
    </div>
  );
};
