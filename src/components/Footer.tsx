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
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <Radar className="w-5 h-5 text-emerald-400" />
              CrossBorderOS
            </div>
            <p className="text-sm leading-relaxed max-w-md text-slate-400">{t.footer.desc}</p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t.footer.ftcBadge}</span>
            </div>

            {/* Crawl-friendly language switcher bar for global SEO */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 inline-flex items-center gap-1 mr-1">
                <Globe className="w-3.5 h-3.5" /> Languages:
              </span>
              {SUPPORTED_LOCALES.map((item) => (
                <a
                  key={item.code}
                  href={localizePath(currentPath, item.code)}
                  onClick={(e) => {
                    e.preventDefault();
                    setLocale(item.code);
                  }}
                  className={`text-xs px-2.5 py-1 rounded-md border transition-colors ${
                    locale === item.code
                      ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 font-bold'
                      : 'border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {item.flag} {item.nativeName}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">{t.footer.colPlaybooks}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  {t.nav.bp1Title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blueprints/global-ugc-matrix-agent')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  {t.nav.bp2Title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blueprints/crossborder-ops-finance-os')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  {t.nav.bp3Title}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/pro-bundle')}
                  className="text-amber-400 hover:text-amber-300 font-semibold transition-colors cursor-pointer text-left"
                >
                  {t.footer.proLink}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">{t.footer.colTools}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/tools/calculators')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.calcLink}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/tools/skill-generator')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.skillGenLink}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/compare')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.compareLink}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/stack')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.stackLink}
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/disclosure')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer text-left"
                >
                  {t.footer.disclosureLink}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <p className="max-w-lg sm:text-right">{t.footer.affiliateNotice}</p>
        </div>
      </div>
    </footer>
  );
};
