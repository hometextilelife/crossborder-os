import React, { useEffect, useState } from 'react';
import { Navbar, type RoutePath } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { RadarBlueprintPage } from './pages/RadarBlueprintPage';
import { UgcMatrixBlueprintPage } from './pages/UgcMatrixBlueprintPage';
import { OpsFinanceBlueprintPage } from './pages/OpsFinanceBlueprintPage';
import { ComparePage } from './pages/ComparePage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { SkillGeneratorPage } from './pages/SkillGeneratorPage';
import { ProBundlePage } from './pages/ProBundlePage';
import { StackPage } from './pages/StackPage';
import { DisclosurePage } from './pages/DisclosurePage';
import { COMPARISONS } from './data/comparisons';
import { OPS_FINANCE_FAQS, RADAR_FAQS, UGC_MATRIX_FAQS } from './data/blueprints';
import { SITE_CONFIG } from './config/site';
import { initAnalytics, trackPageView } from './utils/analytics';
import { I18nProvider, localizePath, parseLocaleFromPath } from './i18n/I18nContext';
import { TRANSLATIONS, type Locale } from './i18n/translations';

export interface RouteMeta {
  title: string;
  description: string;
  schemaType?: 'WebSite' | 'FAQPage' | 'SoftwareApplication';
  faqs?: { q: string; a: string }[];
}

export const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    title: 'CrossBorderOS — AI Agent Skills, Notion Systems & Cross-Border Playbooks',
    description:
      'Free AI Agent blueprints, SKILL.md playbooks, Notion/ClickUp templates, and profit calculators built for Shopify, TikTok Shop, and Amazon global sellers.',
    schemaType: 'WebSite',
  },
  '/blueprints/notion-ecom-radar-agent': {
    title: 'Notion AI Product Research Radar Blueprint + Free SKILL.md | CrossBorderOS',
    description:
      'Automate winning product scoring, 1-3 star review mining, and Shopify drafts with Notion, Make/n8n, Apify, and Pipiads. Free JSON & SKILL.md included.',
    schemaType: 'FAQPage',
    faqs: RADAR_FAQS,
  },
  '/blueprints/global-ugc-matrix-agent': {
    title: 'Global Multilingual UGC Matrix & beehiiv Retention Agent | CrossBorderOS',
    description:
      'Turn 1 winning product video into native US, Spanish, and German UGC creatives with ElevenLabs, HeyGen, AdsPower, and automated beehiiv email drafts.',
    schemaType: 'FAQPage',
    faqs: UGC_MATRIX_FAQS,
  },
  '/blueprints/crossborder-ops-finance-os': {
    title: 'Cross-Border Multi-Store Support, Review & FX Margin Agent | CrossBorderOS',
    description:
      'Monitor Amazon & Shopify 1-star reviews with Firecrawl, route P0 tasks into ClickUp, and stop bank FX fee leakage with Wise Business.',
    schemaType: 'FAQPage',
    faqs: OPS_FINANCE_FAQS,
  },
  '/compare': {
    title: 'Cross-Border & AI Tool Head-to-Head Comparisons (2026) | CrossBorderOS',
    description:
      'Side-by-side unit economics and workflow tests: Make vs n8n, AdsPower vs Multilogin, Notion vs ClickUp, Apify vs Firecrawl, Wise vs Payoneer & more.',
  },
  '/compare/make-vs-n8n': {
    title: COMPARISONS[0].seoTitle,
    description: COMPARISONS[0].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[0].faqs,
  },
  '/compare/adspower-vs-multilogin': {
    title: COMPARISONS[1].seoTitle,
    description: COMPARISONS[1].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[1].faqs,
  },
  '/compare/notion-vs-clickup': {
    title: COMPARISONS[2].seoTitle,
    description: COMPARISONS[2].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[2].faqs,
  },
  '/compare/apify-vs-firecrawl': {
    title: COMPARISONS[3].seoTitle,
    description: COMPARISONS[3].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[3].faqs,
  },
  '/compare/wise-vs-payoneer': {
    title: COMPARISONS[4].seoTitle,
    description: COMPARISONS[4].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[4].faqs,
  },
  '/compare/beehiiv-vs-klaviyo': {
    title: COMPARISONS[5].seoTitle,
    description: COMPARISONS[5].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[5].faqs,
  },
  '/compare/elevenlabs-vs-heygen': {
    title: COMPARISONS[6].seoTitle,
    description: COMPARISONS[6].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[6].faqs,
  },
  '/compare/helium-10-vs-jungle-scout': {
    title: COMPARISONS[7].seoTitle,
    description: COMPARISONS[7].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[7].faqs,
  },
  '/compare/pipiads-vs-kalodata': {
    title: COMPARISONS[8].seoTitle,
    description: COMPARISONS[8].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[8].faqs,
  },
  '/compare/gumloop-vs-lindy': {
    title: COMPARISONS[9].seoTitle,
    description: COMPARISONS[9].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[9].faqs,
  },
  '/tools/calculators': {
    title: 'Free Cross-Border Profit, Break-Even ROAS & AI Stack Cost Calculator | CrossBorderOS',
    description:
      'Calculate real Shopify/Amazon net margin, break-even ROAS, annual bank FX fee leakage, and compare Make vs Zapier vs self-hosted n8n costs.',
    schemaType: 'SoftwareApplication',
  },
  '/tools/skill-generator': {
    title: 'Free Cross-Border AI SKILL.md Generator (Claude, Cursor & n8n) | CrossBorderOS',
    description:
      'Generate custom production-ready ecommerce SKILL.md files with strict JSON output schemas for Shopify, TikTok Shop, Amazon, Notion, and ClickUp.',
    schemaType: 'SoftwareApplication',
  },
  '/pro-bundle': {
    title: 'CrossBorderOS Pro Bundle — 15+ Ecommerce AI Workflows & SKILL.md Pack ($39)',
    description:
      'One-time purchase: 15+ importable n8n & Make workflows, 10 ecommerce SKILL.md packs, relational Notion + ClickUp OS, and setup walkthrough videos.',
  },
  '/stack': {
    title: 'Curated Cross-Border × AI Tech Stack (23 Tools) | CrossBorderOS',
    description:
      '23 verified productivity, AI automation, scraping, multi-account, and cross-border finance tools powering lean global ecommerce stores.',
  },
  '/disclosure': {
    title: 'FTC Affiliate Disclosure & Privacy Policy | CrossBorderOS',
    description:
      'Transparent FTC 16 CFR Part 255 affiliate disclosure and privacy policy for CrossBorderOS.',
  },
};

export const ALL_ROUTES = Object.keys(ROUTE_META) as RoutePath[];

export function resolveBaseRoute(basePath: string): RoutePath | null {
  const normalized = basePath.length > 1 && basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
  return ALL_ROUTES.includes(normalized as RoutePath) ? (normalized as RoutePath) : null;
}

export function getLocalizedMeta(route: RoutePath, locale: Locale): { title: string; description: string } {
  const base = ROUTE_META[route];
  if (locale === 'en') return { title: base.title, description: base.description };

  const ui = TRANSLATIONS[locale];
  const suffix = ` | CrossBorderOS (${locale.toUpperCase()})`;
  if (route === '/') {
    return {
      title: `CrossBorderOS — ${ui.home.pill}`,
      description: ui.home.heroSub,
    };
  }
  if (route === '/tools/calculators') {
    return { title: `${ui.calculators.title}${suffix}`, description: ui.calculators.subtitle };
  }
  if (route === '/tools/skill-generator') {
    return { title: `${ui.skillGen.title}${suffix}`, description: ui.skillGen.subtitle };
  }
  if (route === '/compare') {
    return { title: `${ui.compare.title}${suffix}`, description: ui.compare.subtitle };
  }
  if (route === '/stack') {
    return { title: `${ui.stack.title}${suffix}`, description: ui.stack.subtitle };
  }
  if (route === '/pro-bundle') {
    return { title: `${ui.pro.proTierTitle}${suffix}`, description: ui.pro.subtitle };
  }
  if (route === '/disclosure') {
    return { title: `${ui.disclosure.title}${suffix}`, description: base.description };
  }
  return {
    title: `${base.title.replace(' | CrossBorderOS', '')}${suffix}`,
    description: base.description,
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps = {}) {
  const initialRaw =
    initialPath !== undefined
      ? initialPath
      : typeof window !== 'undefined'
      ? window.location.pathname
      : '/';

  const parsedInitial = parseLocaleFromPath(initialRaw);

  const [locale, setLocaleState] = useState<Locale>(parsedInitial.locale);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [currentRoute, setCurrentRoute] = useState<RoutePath | null>(() =>
    resolveBaseRoute(parsedInitial.basePath)
  );

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next === 'dark');
        document.documentElement.style.colorScheme = next;
      }
      try {
        window.localStorage.setItem('crossborderos_theme', next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem('crossborderos_theme');
      if (saved === 'light' || saved === 'dark') {
        setTheme(saved);
        document.documentElement.classList.toggle('dark', saved === 'dark');
        document.documentElement.style.colorScheme = saved;
      } else {
        document.documentElement.classList.add('dark');
        document.documentElement.style.colorScheme = 'dark';
      }
    } catch {
      document.documentElement.classList.add('dark');
    }
  }, []);

  const navigate = (path: RoutePath) => {
    const nextUrl = localizePath(path, locale);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setCurrentRoute(path);
  };

  const setLocale = (nextLocale: Locale) => {
    const targetRoute: RoutePath = currentRoute ?? '/';
    const nextUrl = localizePath(targetRoute, nextLocale);
    setLocaleState(nextLocale);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', nextUrl);
      try {
        window.localStorage.setItem('crossborderos_lang', nextLocale);
      } catch {
        // ignore storage errors
      }
    }
  };

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const activePath: RoutePath = currentRoute ?? '/';
    const meta = currentRoute
      ? getLocalizedMeta(currentRoute, locale)
      : {
          title: `${TRANSLATIONS[locale].blueprintCommon.notFoundTitle} | CrossBorderOS`,
          description: ROUTE_META['/'].description,
        };

    document.documentElement.lang = locale;
    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);

    const localizedUrlPath = localizePath(activePath, locale);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute(
      'href',
      `${SITE_CONFIG.siteUrl}${localizedUrlPath === '/' ? '' : localizedUrlPath}`
    );

    trackPageView(window.location.pathname, meta.title);
  }, [currentRoute, locale]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocaleFromPath(window.location.pathname);
      setLocaleState(parsed.locale);
      setCurrentRoute(resolveBaseRoute(parsed.basePath));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const compareSlug =
    currentRoute && currentRoute.startsWith('/compare/')
      ? currentRoute.replace('/compare/', '')
      : undefined;

  const ui = TRANSLATIONS[locale];

  return (
    <I18nProvider locale={locale} setLocale={setLocale}>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar
          currentPath={currentRoute ?? '/'}
          navigate={navigate}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <main className="flex-1">
          {currentRoute === '/' && <HomePage navigate={navigate} />}
          {currentRoute === '/blueprints/notion-ecom-radar-agent' && (
            <RadarBlueprintPage navigate={navigate} />
          )}
          {currentRoute === '/blueprints/global-ugc-matrix-agent' && (
            <UgcMatrixBlueprintPage navigate={navigate} />
          )}
          {currentRoute === '/blueprints/crossborder-ops-finance-os' && (
            <OpsFinanceBlueprintPage navigate={navigate} />
          )}
          {currentRoute && currentRoute.startsWith('/compare') && (
            <ComparePage slug={compareSlug} navigate={navigate} />
          )}
          {currentRoute === '/tools/calculators' && <CalculatorsPage />}
          {currentRoute === '/tools/skill-generator' && (
            <SkillGeneratorPage navigate={navigate} />
          )}
          {currentRoute === '/pro-bundle' && <ProBundlePage navigate={navigate} />}
          {currentRoute === '/stack' && <StackPage />}
          {currentRoute === '/disclosure' && <DisclosurePage />}

          {currentRoute === null && (
            <div className="max-w-xl mx-auto px-4 py-24 text-center">
              <div className="text-5xl font-extrabold text-slate-300 font-mono mb-3">404</div>
              <h1 className="text-2xl font-extrabold text-slate-900 mb-2">
                {ui.blueprintCommon.notFoundTitle}
              </h1>
              <p className="text-sm text-slate-600 mb-6">{ui.blueprintCommon.notFoundDesc}</p>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                {ui.blueprintCommon.backHome}
              </button>
            </div>
          )}
        </main>

        <Footer currentPath={currentRoute ?? '/'} navigate={navigate} />
      </div>
    </I18nProvider>
  );
}

export default App;
