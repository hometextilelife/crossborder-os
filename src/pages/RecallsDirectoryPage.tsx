import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  FileBadge2,
  Search,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  CPSC_RECALL_RECORDS,
  CPSC_RECALLS_META,
  EU_SAFETY_GATE_META,
  EU_SAFETY_GATE_RECORDS,
  searchCpscRecalls,
  searchEuSafetyGate,
} from '../data/certRegistry';
import type { RoutePath } from '../components/Navbar';
import type { VerificationPlanId } from './SupplierVerificationPage';

interface RecallsDirectoryPageProps {
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string, plan?: VerificationPlanId) => void;
}

const HAZARD_FILTERS = [
  { id: 'ALL', label: 'All U.S. Recalls (300)', kw: '' },
  { id: 'battery', label: 'Lithium Battery / Fire', kw: 'battery' },
  { id: 'toy', label: 'Toys / Children / Lead', kw: 'children' },
  { id: 'charger', label: 'Chargers / Electrical', kw: 'shock' },
  { id: 'burn', label: 'Burn / Thermal', kw: 'burn' },
];

const EU_HAZARD_FILTERS = [
  { id: 'ALL', label: 'All EU Alerts (150)', kw: '' },
  { id: 'electrical', label: 'Electrical / Fire / Shock', kw: 'electric' },
  { id: 'toys', label: 'Toys / Choking', kw: 'toy' },
  { id: 'chemical', label: 'Chemical / REACH / Cosmetics', kw: 'chemical' },
  { id: 'machinery', label: 'Machinery / Laser / Injuries', kw: 'injuries' },
];

export const RecallsDirectoryPage: React.FC<RecallsDirectoryPageProps> = ({
  navigate,
  onVerifySupplier,
}) => {
  const [region, setRegion] = useState<'us' | 'eu'>('us');
  const [query, setQuery] = useState('');
  const [hazard, setHazard] = useState('ALL');
  const [visible, setVisible] = useState(30);

  const filtered = useMemo(() => {
    let base = query.trim()
      ? searchCpscRecalls(query, CPSC_RECALL_RECORDS.length)
      : CPSC_RECALL_RECORDS;
    if (hazard !== 'ALL') {
      const f = HAZARD_FILTERS.find((x) => x.id === hazard);
      if (f?.kw) {
        base = base.filter((r) => `${r.t} ${r.p} ${r.h}`.toLowerCase().includes(f.kw));
      }
    }
    return base;
  }, [query, hazard]);

  const filteredEu = useMemo(() => {
    let base = query.trim()
      ? searchEuSafetyGate(query, EU_SAFETY_GATE_RECORDS.length)
      : EU_SAFETY_GATE_RECORDS;
    if (hazard !== 'ALL') {
      const f = EU_HAZARD_FILTERS.find((x) => x.id === hazard);
      if (f?.kw) {
        base = base.filter((r) =>
          `${r.cat} ${r.p} ${r.r} ${r.law}`.toLowerCase().includes(f.kw)
        );
      }
    }
    return base;
  }, [query, hazard]);

  const shown = filtered.slice(0, visible);
  const shownEu = filteredEu.slice(0, visible);

  return (
    <div className="bg-background text-foreground">
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] font-mono text-secondary-foreground mb-4">
                <ShieldAlert className="w-3.5 h-3.5 text-warning" />
                <span className="font-semibold text-foreground">
                  Official U.S. CPSC &amp; EU Safety Gate (RAPEX) Recall Radar
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-trend-green">
                  {CPSC_RECALLS_META.indexedCount} U.S. + {EU_SAFETY_GATE_META.indexedCount} EU Alerts (Synced {EU_SAFETY_GATE_META.generatedAt})
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.025em] leading-[1.1] text-foreground">
                China-Origin U.S. CPSC &amp; EU Safety Gate Recalls{' '}
                <span className="text-primary">&amp; Compliance Radar</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-secondary-foreground leading-relaxed max-w-2xl">
                Before importing batteries, chargers, toys, machinery, or consumer goods from China
                to the U.S., Europe, or UK, inspect real U.S. CPSC and European Commission Safety
                Gate (RAPEX) alerts—and verify your factory’s CE / NANDO / CNAS / UL / CPC reports
                before customs or Amazon flags your shipment.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onVerifySupplier
                      ? onVerifySupplier('Pre-Shipment CPSC / UL / CPC Cert Audit', 'cert-audit')
                      : navigate('/supplier-verification')
                  }
                  className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
                >
                  <FileBadge2 className="w-4 h-4" />
                  Order 24h Cert &amp; CNAS Lab Audit ($99)
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/labs')}
                  className="h-10 px-4 rounded-md border border-border bg-card hover:border-ring text-xs sm:text-sm font-medium text-foreground inline-flex items-center gap-1.5 cursor-pointer"
                >
                  Verify Testing Lab Directory (24 Labs)
                  <ArrowRight className="w-4 h-4 text-primary" />
                </button>
              </div>
            </div>

            <aside className="lg:col-span-5 rounded-xl border border-warning/35 bg-card/95 p-5 space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-foreground">
                  Top Recall Triggers (2024–2026)
                </span>
                <span className="font-mono text-[11px] text-warning">CPSC.GOV API</span>
              </div>
              <ul className="space-y-2 text-secondary-foreground leading-relaxed">
                <li>
                  <strong className="text-foreground">Lithium Batteries &amp; Power Banks:</strong>{' '}
                  Thermal runaway / missing pack-level UL 2054, UL 2056 &amp; UN38.3 reports.
                </li>
                <li>
                  <strong className="text-foreground">Children’s Products &amp; Toys:</strong> Lead,
                  phthalates, small-parts choking &amp; unverified non-CPSC lab CPCs.
                </li>
                <li>
                  <strong className="text-foreground">Chargers &amp; Small Appliances:</strong>{' '}
                  Shock / fire hazards from forged or out-of-scope UL 62368 / ETL reports.
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="max-w-[1120px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Region Switcher: U.S. CPSC vs. EU Safety Gate (RAPEX) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex p-1 rounded-lg border border-border bg-card">
            <button
              type="button"
              onClick={() => {
                setRegion('us');
                setHazard('ALL');
                setVisible(30);
              }}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                region === 'us'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-secondary-foreground hover:text-foreground'
              }`}
            >
              U.S. CPSC China Recalls ({CPSC_RECALLS_META.indexedCount})
            </button>
            <button
              type="button"
              onClick={() => {
                setRegion('eu');
                setHazard('ALL');
                setVisible(30);
              }}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                region === 'eu'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-secondary-foreground hover:text-foreground'
              }`}
            >
              EU Safety Gate / RAPEX ({EU_SAFETY_GATE_META.indexedCount} Latest ·{' '}
              {EU_SAFETY_GATE_META.totalChinaAlertsAvailable.toLocaleString()} Total)
            </button>
          </div>
          {region === 'eu' && (
            <a
              href="/guides/verify-eu-ce-nando-gpsr-china-supplier"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  navigate('/guides/verify-eu-ce-nando-gpsr-china-supplier');
                }
              }}
              className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
            >
              Read EU CE / NANDO / GPSR Verification Guide
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card p-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisible(30);
              }}
              placeholder={
                region === 'us'
                  ? 'Search recall #, product category, brand, or hazard (e.g. battery, power bank, crib, charger, 27086)...'
                  : 'Search EU alert #, EU country (Germany, Netherlands, France), directive (GPSR, EN 71, RoHS, Machinery), or product...'
              }
              className="w-full h-10 pl-9 pr-3 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {(region === 'us' ? HAZARD_FILTERS : EU_HAZARD_FILTERS).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setHazard(f.id);
                  setVisible(30);
                }}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border cursor-pointer transition-colors ${
                  hazard === f.id
                    ? 'bg-primary text-primary-foreground border-primary'
                    : 'bg-background text-secondary-foreground border-border hover:border-ring hover:text-foreground'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-xs text-muted-foreground">
          {region === 'us' ? (
            <>
              Showing <strong className="text-foreground">{shown.length}</strong> of{' '}
              <strong className="text-foreground">{filtered.length}</strong> official U.S. CPSC
              China-origin recall notices
            </>
          ) : (
            <>
              Showing <strong className="text-foreground">{shownEu.length}</strong> of{' '}
              <strong className="text-foreground">{filteredEu.length}</strong> latest official
              European Commission Safety Gate (RAPEX) China-origin alerts
            </>
          )}
        </div>

        {region === 'us' ? (
          <>
            <div className="space-y-3">
              {shown.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-xl border border-border bg-card hover:border-ring p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-colors"
                >
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-muted-foreground">
                      <span className="px-2 py-0.5 rounded bg-warning/15 border border-warning/35 text-warning font-semibold">
                        CPSC #{rec.id}
                      </span>
                      <span>{rec.d}</span>
                      {rec.f && <span className="truncate">· {rec.f}</span>}
                    </div>
                    <a
                      href={`/recalls/${rec.id}`}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          navigate(`/recalls/${rec.id}` as RoutePath);
                        }
                      }}
                      className="block text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors leading-snug"
                    >
                      {rec.t}
                    </a>
                    <p className="text-xs text-secondary-foreground leading-relaxed">
                      <strong className="text-foreground">Official Hazard:</strong> {rec.h}
                    </p>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                    <a
                      href={`/recalls/${rec.id}`}
                      onClick={(e) => {
                        if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                          e.preventDefault();
                          navigate(`/recalls/${rec.id}` as RoutePath);
                        }
                      }}
                      className="h-8 px-3 rounded-md bg-secondary hover:bg-accent border border-border text-xs font-medium text-foreground inline-flex items-center gap-1"
                    >
                      Compliance Brief
                      <ArrowRight className="w-3.5 h-3.5 text-primary" />
                    </a>
                    <a
                      href={rec.u}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-muted-foreground hover:text-primary inline-flex items-center gap-1"
                    >
                      cpsc.gov
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {visible < filtered.length && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisible((prev) => prev + 30)}
                  className="h-10 px-5 rounded-md border border-border bg-card hover:border-ring text-sm font-medium text-foreground cursor-pointer"
                >
                  Load More Recalls ({filtered.length - visible} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <div className="space-y-3">
              {shownEu.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-xl border border-border bg-card hover:border-ring p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-colors"
                >
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-muted-foreground">
                      <span className="px-2 py-0.5 rounded bg-primary/15 border border-primary/35 text-primary font-semibold">
                        EU {rec.id}
                      </span>
                      <span>{rec.d}</span>
                      {rec.c && <span>· Notified by {rec.c}</span>}
                      {rec.cat && <span className="truncate">· {rec.cat}</span>}
                    </div>
                    <div className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                      {rec.p}
                      {rec.b && rec.b.toLowerCase() !== 'unknown' ? ` — ${rec.b}` : ''}
                    </div>
                    <p className="text-xs text-secondary-foreground leading-relaxed">
                      <strong className="text-warning">Risk ({rec.r || 'Safety'}):</strong>{' '}
                      {rec.law}
                    </p>
                  </div>
                  <div className="flex sm:flex-col items-center sm:items-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onVerifySupplier
                          ? onVerifySupplier(`EU CE/GPSR Cert Check (${rec.cat || rec.p})`, 'cert-audit')
                          : navigate('/services/china-certificate-verification')
                      }
                      className="h-8 px-3 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1 cursor-pointer btn-primary-peach"
                    >
                      Verify CE / CNAS ($99)
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <a
                      href={rec.u}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-muted-foreground hover:text-primary inline-flex items-center gap-1"
                    >
                      ec.europa.eu
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {visible < filteredEu.length && (
              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisible((prev) => prev + 30)}
                  className="h-10 px-5 rounded-md border border-border bg-card hover:border-ring text-sm font-medium text-foreground cursor-pointer"
                >
                  Load More EU Alerts ({filteredEu.length - visible} remaining)
                </button>
              </div>
            )}
          </>
        )}

        <div className="rounded-xl border border-border bg-card/60 p-4 text-xs text-muted-foreground flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
          <span>
            Sources: U.S. Consumer Product Safety Commission (cpsc.gov) Official Public Recalls API
            and European Commission Safety Gate / RAPEX Open Data (China-manufactured products).
            Provided strictly for importer compliance research and pre-shipment risk awareness.
          </span>
        </div>
      </section>
    </div>
  );
};
