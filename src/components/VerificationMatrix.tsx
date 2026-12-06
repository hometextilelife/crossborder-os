import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileBadge2,
  ShieldCheck,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { VerificationPlanId } from '../pages/SupplierVerificationPage';

interface VerificationMatrixProps {
  onSelectPlan?: (plan: VerificationPlanId, placement: string) => void;
}

interface MatrixRow {
  layer: string;
  source: string;
  diy: { status: 'no' | 'partial'; text: string };
  cert99: { status: 'yes' | 'partial' | 'no'; text: string };
  full299: { status: 'yes'; text: string };
}

const MATRIX_ROWS: MatrixRow[] = [
  {
    layer: 'CNAS / CMA Lab Lxxxx Standard Scope',
    source: 'China CNAS (las.cnas.org.cn) & CNCA',
    diy: { status: 'no', text: 'Chinese PDF annex only' },
    cert99: { status: 'yes', text: 'Verified + Official Proof' },
    full299: { status: 'yes', text: 'Included' },
  },
  {
    layer: 'Lab-Direct Anti-Photoshop Serial Check',
    source: 'Chinese lab portals + direct Mandarin call',
    diy: { status: 'no', text: 'Cannot call Chinese labs' },
    cert99: { status: 'yes', text: 'Portal / Call Verified' },
    full299: { status: 'yes', text: 'Included' },
  },
  {
    layer: 'US FDA / 510(k) · FCC EAS · EU NANDO / EUDAMED',
    source: '5 official US/EU/BR open registries',
    diy: { status: 'partial', text: 'Fragmented portals' },
    cert99: { status: 'yes', text: 'Cross-Matched' },
    full299: { status: 'yes', text: 'Cross-Matched' },
  },
  {
    layer: 'SAMR / GSXT Ownership & Parent-Plant Penetration',
    source: 'China SAMR / GSXT National Credit System',
    diy: { status: 'no', text: 'Geo-gated / Mandarin only' },
    cert99: { status: 'partial', text: 'Holder vs. PI Match' },
    full299: { status: 'yes', text: 'Full Structure A/B/C' },
  },
  {
    layer: '3-Year Court, Judicial Auctions & Tax Arrears',
    source: 'China ZXGKW, Judicial Auction Portals, Wenshu & Tax Notices',
    diy: { status: 'no', text: 'Requires CN legal name' },
    cert99: { status: 'no', text: '—' },
    full299: { status: 'yes', text: 'Court + Plant Auctions + Tax' },
  },
  {
    layer: 'Hong Kong Offshore PI Beneficiary Penetration',
    source: 'HK Companies Registry (ICRIS) directors/owners',
    diy: { status: 'no', text: 'Requires HK filing trace' },
    cert99: { status: 'no', text: '—' },
    full299: { status: 'yes', text: 'Director / UBO Match' },
  },
  {
    layer: 'Vetted Backup Factories + EN/CN WeChat Scripts',
    source: 'Primary-source screened cluster alternatives',
    diy: { status: 'no', text: 'None' },
    cert99: { status: 'partial', text: 'Cert Fix Script' },
    full299: { status: 'yes', text: '2–3 Plants + Full Scripts' },
  },
];

export const VerificationMatrix: React.FC<VerificationMatrixProps> = ({ onSelectPlan }) => {
  return (
    <div className="dir-card overflow-hidden border-border">
      {/* Header */}
      <div className="px-5 py-4 bg-secondary/40 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-wider text-primary">
            Primary-Source Verification Matrix
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-foreground mt-0.5">
            Why Google, ChatGPT &amp; Marketplace Badges Miss What Official Chinese Systems Reveal
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-emerald-500/15 border border-emerald-500/30 text-trend-green text-[11px] font-medium self-start sm:self-auto shrink-0">
          <ShieldCheck className="w-3.5 h-3.5" />
          Primary-Source Registry Evidence
        </span>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-border bg-card/80 text-[11px] uppercase tracking-wider text-muted-foreground">
              <th className="py-3 px-4 font-semibold min-w-[230px]">
                Verification Layer &amp; Official Source
              </th>
              <th className="py-3 px-4 font-semibold min-w-[155px]">DIY / ChatGPT</th>
              <th className="py-3 px-4 font-semibold text-primary min-w-[165px]">
                $99 Cert Report (24 bus. hrs)
              </th>
              <th className="py-3 px-4 font-semibold text-trend-green min-w-[175px]">
                $299 Registry Dossier (48–72 bus. hrs)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {MATRIX_ROWS.map((row) => (
              <tr key={row.layer} className="hover:bg-card/40 transition-colors">
                <td className="py-3 px-4">
                  <div className="font-medium text-foreground">{row.layer}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">{row.source}</div>
                </td>
                <td className="py-3 px-4 text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    {row.diy.status === 'no' ? (
                      <XCircle className="w-3.5 h-3.5 text-rose-400/80 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0" />
                    )}
                    <span>{row.diy.text}</span>
                  </span>
                </td>
                <td className="py-3 px-4">
                  {row.cert99.status === 'yes' ? (
                    <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span>{row.cert99.text}</span>
                    </span>
                  ) : row.cert99.status === 'partial' ? (
                    <span className="inline-flex items-center gap-1.5 text-secondary-foreground">
                      <CheckCircle2 className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                      <span>{row.cert99.text}</span>
                    </span>
                  ) : (
                    <span className="text-muted-foreground font-mono">—</span>
                  )}
                </td>
                <td className="py-3 px-4">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-trend-green">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{row.full299.text}</span>
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Trust + Clear Refund Guarantee Strip */}
      <div className="px-5 py-3.5 bg-background/80 border-t border-border flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-secondary-foreground">
          <span className="inline-flex items-center gap-1.5 text-foreground font-medium">
            <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
            Fixed-Scope Digital Reports:
          </span>
          <span>
            Choose the <strong className="text-foreground">$99 Certificate Report</strong> (24
            business hours) or{' '}
            <strong className="text-trend-green">$299 Registry &amp; PI Dossier</strong> (48–72
            business hours) — 100% full refund if untraceable or SLA is missed.
          </span>
        </div>

        {onSelectPlan && (
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelectPlan('cert-audit', 'matrix-cert99-cta')}
              className="h-8 px-3 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
            >
              <FileBadge2 className="w-3.5 h-3.5" />
              Select $99 Cert Report
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onSelectPlan('pilot-single', 'matrix-full299-cta')}
              className="h-8 px-3 rounded-md border border-border bg-card hover:border-ring text-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              Select $299 Registry Dossier
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
