import React from 'react';
import { ShieldCheck } from 'lucide-react';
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
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-border">
          {/* Brand & Independent Positioning (2 cols) */}
          <div className="md:col-span-2">
            <div className="mb-3">
              <BrandLogo iconSize={22} textClassName="text-base" />
            </div>
            <p className="text-sm leading-relaxed max-w-md text-muted-foreground">
              Independent China certificate verification (CE/FDA/FCC/CNAS), factory ownership
              penetration, PI beneficiary checks, and ongoing compliance radar for Amazon FBA
              sellers, DTC brands, and SMB importers.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 text-xs text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-md">
                <ShieldCheck className="w-3.5 h-3.5 text-success-text shrink-0" />
                <span>100% Buyer-Funded · Zero Factory Commissions</span>
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground bg-card border border-border px-2.5 py-1 rounded-md">
                <span>Optional Mutual NDA · 30-Day Document Auto-Deletion</span>
              </div>
            </div>
          </div>

          {/* Col 1: Verification Services */}
          <div>
            <h4 className="text-foreground font-medium text-sm mb-3">Supplier Verification</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/supplier-verification')}
                  className="text-primary hover:underline font-medium transition-colors cursor-pointer text-left"
                >
                  Cert Audit ($99) &amp; Dossier ($299)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/tools/cert-check')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Free CE / FDA / FCC Cert Check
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
                  onClick={() => navigate('/tools/supplier-risk-check')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Free 60s Risk Self-Check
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
                <a
                  href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                  download
                  className="hover:text-foreground transition-colors text-left"
                >
                  Redacted Sample Dossier (PDF)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2: Research & Legal Trust */}
          <div>
            <h4 className="text-foreground font-medium text-sm mb-3">Research &amp; Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/guides')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Pre-Wire &amp; Cert Guides (8)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/about')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  About &amp; Methodology
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/refund')}
                  className="text-trend-green hover:underline font-medium transition-colors cursor-pointer text-left"
                >
                  100% Refund Guarantee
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
                  Independence Disclosure
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} SinoDossier. Independent commercial due-diligence
            research — not legal advice or on-site QC.
          </p>
          <p className="max-w-md sm:text-right">
            Research &amp; record corrections:{' '}
            <a
              href={`mailto:${SITE_CONFIG.correctionEmail}`}
              className="text-foreground hover:text-primary underline"
            >
              {SITE_CONFIG.correctionEmail}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};
