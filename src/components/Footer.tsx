import React from 'react';
import { Globe, Radar, ShieldCheck } from 'lucide-react';
import { useI18n, localizePath } from '../i18n/I18nContext';
import { SUPPORTED_LOCALES } from '../i18n/translations';
import { SITE_CONFIG } from '../config/site';
import type { RoutePath } from './Navbar';

interface FooterProps {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentPath, navigate }) => {
  const { locale, t, setLocale } = useI18n();

  return (
    <footer className="bg-background text-muted-foreground border-t border-border mt-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-10 border-b border-border">
          {/* Brand & Independent Positioning (2 cols) */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base mb-3">
              <Radar className="w-4 h-4 text-primary" />
              CrossBorderOS
            </div>
            <p className="text-sm leading-relaxed max-w-md text-muted-foreground">
              Independent China supplier verification and ongoing supply chain risk monitoring for
              overseas DTC brands, Amazon FBA sellers, and SMB importers.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-md">
              <ShieldCheck className="w-3.5 h-3.5 text-success-text shrink-0" />
              <span>100% Buyer-Funded · Zero Factory Commissions</span>
            </div>

            {/* Crawl-friendly language switcher bar for global SEO */}
            <div className="mt-5 flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-muted-foreground inline-flex items-center gap-1 mr-1">
                <Globe className="w-3.5 h-3.5" />
              </span>
              {SUPPORTED_LOCALES.map((item) => (
                <a
                  key={item.code}
                  href={localizePath(currentPath, item.code)}
                  onClick={(e) => {
                    e.preventDefault();
                    setLocale(item.code);
                  }}
                  className={`text-xs px-2 py-0.5 rounded-sm border transition-colors ${
                    locale === item.code
                      ? 'bg-accent border-ring text-primary font-medium'
                      : 'border-border bg-card text-muted-foreground hover:text-foreground hover:border-ring'
                  }`}
                >
                  {item.flag} {item.nativeName}
                </a>
              ))}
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
                  href="/downloads/sample-supplier-verification-report-redacted.md"
                  download
                  className="hover:text-foreground transition-colors text-left"
                >
                  Redacted Sample Dossier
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
                <button
                  onClick={() => navigate('/pro-bundle')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  {t.footer.proLink}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} CrossBorderOS. Independent commercial due-diligence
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
