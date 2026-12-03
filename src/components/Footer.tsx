import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { SITE_CONFIG } from '../config/site';
import { BrandLogo } from './BrandLogo';
import type { RoutePath } from './Navbar';

interface FooterProps {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const { t } = useI18n();

  return (
    <footer className="bg-background text-muted-foreground border-t border-border mt-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-10 border-b border-border">
          {/* Brand & Independent Positioning (2 cols) */}
          <div className="md:col-span-2">
            <div className="mb-3">
              <BrandLogo iconSize={22} textClassName="text-base" />
            </div>
            <p className="text-sm leading-relaxed max-w-md text-muted-foreground">
              Independent China supplier verification and ongoing supply chain risk monitoring for
              overseas DTC brands, Amazon FBA sellers, and SMB importers.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-md">
              <ShieldCheck className="w-3.5 h-3.5 text-success-text shrink-0" />
              <span>100% Buyer-Funded · Zero Factory Commissions</span>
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
                  Pilot Verification ($299)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/suppliers')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Public Supplier Directory (US/EU/BR)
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
                <a
                  href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                  download
                  className="hover:text-foreground transition-colors text-left"
                >
                  Redacted Sample Dossier (PDF)
                </a>
              </li>
              <li>
                <button
                  onClick={() => navigate('/guides/verify-chinese-supplier-before-wiring-deposit')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Pre-Wire Due Diligence Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Free Seller Resources */}
          <div>
            <h4 className="text-foreground font-medium text-sm mb-3">Free Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/guides')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  All Guides &amp; Playbooks (9)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/tools/calculators')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  {t.footer.calcLink}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  AI Agent Blueprints (3)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/compare')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  {t.footer.compareLink}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/stack')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  {t.footer.stackLink}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Trust & Legal */}
          <div>
            <h4 className="text-foreground font-medium text-sm mb-3">Trust &amp; Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/about')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  About &amp; Methodology
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.correctionEmail}`}
                  className="hover:text-foreground transition-colors text-left"
                >
                  Supplier Correction Channel
                </a>
              </li>
              <li>
                <button
                  onClick={() => navigate('/disclosure')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  Disclosure &amp; Privacy Policy
                </button>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="hover:text-foreground transition-colors text-left"
                >
                  Enterprise Research Desk
                </a>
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
            Supplier record corrections:{' '}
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
