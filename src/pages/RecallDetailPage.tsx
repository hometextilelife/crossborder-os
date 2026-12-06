import React from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileBadge2,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { CPSC_RECALL_RECORDS, getCpscRecallById } from '../data/certRegistry';
import type { RoutePath } from '../components/Navbar';
import type { VerificationPlanId } from './SupplierVerificationPage';

interface RecallDetailPageProps {
  id: string;
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string, plan?: VerificationPlanId) => void;
}

export const RecallDetailPage: React.FC<RecallDetailPageProps> = ({
  id,
  navigate,
  onVerifySupplier,
}) => {
  const recall = getCpscRecallById(id);

  if (!recall) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-foreground">CPSC Recall Record Not Found</h1>
        <p className="mt-2 text-sm text-secondary-foreground">
          Browse our full 300-record U.S. CPSC China-origin recall database or verify your
          supplier’s certificates before shipping.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate('/recalls')}
            className="h-10 px-4 rounded-md border border-border bg-card text-sm font-medium text-foreground cursor-pointer"
          >
            All CPSC Recalls
          </button>
        </div>
      </div>
    );
  }

  const hay = `${recall.t} ${recall.p} ${recall.h}`.toLowerCase();
  const isBattery = hay.includes('battery') || hay.includes('lithium') || hay.includes('fire');
  const isChildren =
    hay.includes('child') || hay.includes('toy') || hay.includes('infant') || hay.includes('chok');

  const verifyChecklist = [
    isBattery
      ? 'Verify pack-level UN38.3, UL 2054 / UL 2056 / UL 62368-1 test report serials directly with the issuing CNAS ISO 17025 lab (never accept a bare cell report for a finished pack).'
      : isChildren
      ? 'Confirm a valid Children’s Product Certificate (CPC) backed by a U.S. CPSC-Accepted ISO 17025 lab test report (ASTM F963 / lead / phthalates) matching your exact production SKU.'
      : 'Authenticate the supplier’s safety test report serial number and verify the lab holds active CNAS / ISO 17025 accreditation for the exact cited U.S./EU standard.',
    'Confirm the Legal Manufacturer on the test report matches the mainland Chinese factory (18-digit USCC) on your purchase contract—not an unrelated OEM.',
    'Cross-check Chinese SAMR/GSXT registration, 3-year court enforcement records, and Hong Kong PI bank beneficiary ownership before wiring your 30% deposit.',
  ];

  const related = CPSC_RECALL_RECORDS.filter((r) => r.id !== recall.id).slice(0, 5);

  return (
    <div className="bg-background text-foreground">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <a
            href="/recalls"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/recalls');
              }
            }}
            className="inline-flex items-center gap-1 hover:text-foreground"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            U.S. CPSC China-Origin Recalls
          </a>
          <span>/</span>
          <span className="font-mono text-foreground">CPSC #{recall.id}</span>
        </nav>

        <section className="rounded-xl border border-warning/40 bg-card p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-warning/15 border border-warning/40 font-mono font-semibold text-warning">
              <ShieldAlert className="w-3.5 h-3.5" />
              OFFICIAL U.S. CPSC RECALL #{recall.id}
            </span>
            <span className="px-2 py-1 rounded-sm bg-secondary border border-border font-mono text-muted-foreground">
              Date: {recall.d}
            </span>
            <span className="px-2 py-1 rounded-sm bg-secondary border border-border text-muted-foreground">
              Origin: China
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground leading-snug">
            {recall.t}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-border text-xs">
            <div>
              <div className="uppercase tracking-wider text-[10px] text-muted-foreground">
                Recalled Product
              </div>
              <div className="mt-1 font-medium text-foreground">{recall.p || recall.t}</div>
            </div>
            <div>
              <div className="uppercase tracking-wider text-[10px] text-muted-foreground">
                Importer / Recalling Firm
              </div>
              <div className="mt-1 font-medium text-foreground">
                {recall.f || 'Listed in official CPSC notice'}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-lg bg-warning/10 border border-warning/35 text-xs sm:text-sm text-secondary-foreground leading-relaxed">
            <div className="font-semibold text-foreground flex items-center gap-1.5 mb-1">
              <AlertTriangle className="w-4 h-4 text-warning" />
              Official Hazard Summary (cpsc.gov)
            </div>
            {recall.h}
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href={recall.u}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 px-4 rounded-md border border-ring bg-background hover:bg-accent text-xs font-medium text-foreground inline-flex items-center gap-1.5"
            >
              Read Official Notice on cpsc.gov
              <ExternalLink className="w-3.5 h-3.5 text-primary" />
            </a>
            <button
              type="button"
              onClick={() => navigate('/tools/cert-check')}
              className="h-9 px-3.5 rounded-md border border-border bg-background hover:border-ring text-xs font-medium text-secondary-foreground hover:text-foreground cursor-pointer"
            >
              Run Free Cert Reality Check
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-semibold text-foreground">
            What Importers Sourcing Similar Products From China Must Verify First
          </h2>
          <ul className="space-y-2.5 text-xs sm:text-sm text-secondary-foreground leading-relaxed">
            {verifyChecklist.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-border flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onVerifySupplier
                  ? onVerifySupplier(`Pre-Shipment Cert Audit (Ref CPSC #${recall.id})`, 'cert-audit')
                  : navigate('/supplier-verification')
              }
              className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-semibold inline-flex items-center gap-2 btn-primary-peach cursor-pointer"
            >
              <FileBadge2 className="w-4 h-4" />
              Order 24h Cert &amp; CNAS Lab Audit ($99)
            </button>
            <button
              type="button"
              onClick={() =>
                onVerifySupplier
                  ? onVerifySupplier(`Factory Registry Audit (Ref CPSC #${recall.id})`, 'pilot-single')
                  : navigate('/supplier-verification')
              }
              className="h-10 px-4 rounded-md border border-border bg-background hover:border-ring text-xs sm:text-sm font-medium text-foreground inline-flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-trend-green" />
              Order Full Factory &amp; PI Dossier ($299)
            </button>
          </div>
        </section>

        <section className="rounded-xl border border-border bg-card p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-foreground">Recent China-Origin CPSC Recalls</h2>
            <a
              href="/recalls"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  navigate('/recalls');
                }
              }}
              className="text-xs text-primary hover:underline inline-flex items-center gap-1"
            >
              View All 300 <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
          <div className="divide-y divide-border/70">
            {related.map((r) => (
              <a
                key={r.id}
                href={`/recalls/${r.id}`}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate(`/recalls/${r.id}` as RoutePath);
                  }
                }}
                className="py-2.5 flex items-center justify-between gap-2 hover:bg-accent/40 px-2 -mx-2 rounded"
              >
                <div className="min-w-0">
                  <div className="text-xs font-mono text-warning">
                    CPSC #{r.id} · {r.d}
                  </div>
                  <div className="text-sm text-foreground truncate">{r.t}</div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
