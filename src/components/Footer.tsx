import React from 'react';
import { Clock, Lock, Mail, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandLogo } from './BrandLogo';
import type { RoutePath } from './Navbar';

interface FooterProps {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-background text-muted-foreground border-t border-border mt-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-border">
          {/* Brand & Institutional Desk Information (5 cols) */}
          <div className="md:col-span-5 space-y-4">
            <div>
              <BrandLogo iconSize={22} textClassName="text-base" />
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-1">
                Independent China Supply Chain &amp; Compliance Intelligence
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed max-w-md text-secondary-foreground">
              100% buyer-funded China certificate verification (CNAS / FDA / FCC / CE), parent-plant
              ownership penetration, Hong Kong PI beneficiary checks, and 3-year Chinese judicial
              screening for Amazon FBA sellers, DTC brands, and SMB importers.
            </p>
            <div className="space-y-1.5 text-xs text-secondary-foreground pt-1">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>
                  Verification Desk:{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="text-foreground hover:text-primary font-mono"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-trend-green shrink-0" />
                <span>Desk Hours: Mon–Sat · 09:00–21:00 UTC+8 · 2–4h Traceability Check</span>
              </div>
              <div className="flex items-center gap-2">
                <Lock className="w-3.5 h-3.5 text-info shrink-0" />
                <span>Mutual NDA Available · 30-Day Automatic Client Document Purge</span>
              </div>
            </div>
          </div>

          {/* Col 1: Services & Tools (3 cols) */}
          <div className="md:col-span-3">
            <h4 className="text-foreground font-semibold text-xs uppercase tracking-wider mb-3.5">
              Verification &amp; Tools
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => navigate('/supplier-verification')}
                  className="text-primary hover:underline font-medium transition-colors cursor-pointer text-left"
                >
                  Certificate &amp; Factory Audits
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/tools/cert-check')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  CE / FDA / 510(k) Cert Check
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/suppliers')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Public Exporter Directory (600+)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/tools/uscc-decoder')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  18-Digit USCC License Decoder
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/tools/supplier-risk-check')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Pre-Wire Risk Self-Check
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Research & Samples (2 cols) */}
          <div className="md:col-span-2">
            <h4 className="text-foreground font-semibold text-xs uppercase tracking-wider mb-3.5">
              Research
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => navigate('/guides')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Due-Diligence Guides
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/about')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Methodology &amp; Charter
                </button>
              </li>
              <li>
                <a
                  href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                  download
                  className="hover:text-foreground transition-colors text-left"
                >
                  Redacted Sample (PDF)
                </a>
              </li>
              <li>
                <a
                  href="/downloads/SinoDossier-Sample-Medical-Device-OEM-Redacted.pdf"
                  download
                  className="hover:text-foreground transition-colors text-left"
                >
                  Medical OEM Sample
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Governance & Legal (2 cols) */}
          <div className="md:col-span-2">
            <h4 className="text-foreground font-semibold text-xs uppercase tracking-wider mb-3.5">
              Governance
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => navigate('/refund')}
                  className="text-trend-green hover:underline font-medium transition-colors cursor-pointer text-left"
                >
                  Delivery &amp; Refund SLA
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/privacy')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Privacy &amp; NDA Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/terms')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Terms of Service
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/disclosure')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Independence Charter
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Institutional Legal & Independence Footer Bar */}
        <div className="pt-6 space-y-3 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] text-secondary-foreground">
              <ShieldCheck className="w-3.5 h-3.5 text-trend-green shrink-0" />
              100% Buyer-Funded · Zero Factory Commissions
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] text-secondary-foreground">
              Primary Official Registries Only · Zero Resold SaaS Exports
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] text-secondary-foreground">
              Expense-Ready Commercial Invoice
            </span>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pt-1">
            <p>
              © {new Date().getFullYear()} SinoDossier. Independent commercial due-diligence
              research referencing public government registries — not legal advice or on-site QC.
            </p>
            <p className="sm:text-right shrink-0">
              Supplier record corrections:{' '}
              <a
                href={`mailto:${SITE_CONFIG.correctionEmail}`}
                className="text-foreground hover:text-primary underline font-mono"
              >
                {SITE_CONFIG.correctionEmail}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
