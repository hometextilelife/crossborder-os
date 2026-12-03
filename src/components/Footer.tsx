import React from 'react';
import { Globe, Radar, ShieldCheck } from 'lucide-react';
import { useI18n, localizePath } from '../i18n/I18nContext';
import { SUPPORTED_LOCALES } from '../i18n/translations';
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
          {/* Brand & Compliance (2 cols) */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-foreground font-semibold text-base mb-3">
              <Radar className="w-4 h-4 text-primary" />
              CrossBorderOS
            </div>
            <p className="text-sm leading-relaxed max-w-md text-muted-foreground">
              {t.footer.desc}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-md">
              <ShieldCheck className="w-3.5 h-3.5 text-success-text shrink-0" />
              <span>{t.footer.ftcBadge}</span>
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

          {/* Col 1: Verification & Tools */}
          <div>
            <h4 className="text-foreground font-medium text-sm mb-3">Verification &amp; Tools</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/supplier-verification')}
                  className="text-primary hover:underline font-medium transition-colors cursor-pointer text-left"
                >
                  Supplier Verification ($299)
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
                  onClick={() => navigate('/tools/skill-generator')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  {t.footer.skillGenLink}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/tools/stack-quiz')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  30s Stack Matcher Quiz
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: AI Blueprints */}
          <div>
            <h4 className="text-foreground font-medium text-sm mb-3">{t.footer.colPlaybooks}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  {t.nav.bp1Title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blueprints/global-ugc-matrix-agent')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  {t.nav.bp2Title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blueprints/crossborder-ops-finance-os')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  {t.nav.bp3Title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/pro-bundle')}
                  className="hover:text-foreground font-medium transition-colors cursor-pointer text-left"
                >
                  {t.footer.proLink}
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Research & Legal */}
          <div>
            <h4 className="text-foreground font-medium text-sm mb-3">Research &amp; Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/guides')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  How-To Guides (9)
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
              <li>
                <button
                  onClick={() => navigate('/about')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  About · Submit / Sponsor
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/disclosure')}
                  className="hover:text-foreground transition-colors cursor-pointer text-left"
                >
                  {t.footer.disclosureLink}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <p className="max-w-lg sm:text-right">{t.footer.affiliateNotice}</p>
        </div>
      </div>
    </footer>
  );
};
