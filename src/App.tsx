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
import { StackPage } from './pages/StackPage';
import { DisclosurePage } from './pages/DisclosurePage';
import { COMPARISONS } from './data/comparisons';
import { SITE_CONFIG } from './config/site';
import { initAnalytics, trackPageView } from './utils/analytics';

interface RouteMeta {
  title: string;
  description: string;
}

const ROUTE_META: Record<RoutePath, RouteMeta> = {
  '/': {
    title: 'CrossBorderOS — AI Agent Skills, Notion Systems & Cross-Border Playbooks',
    description:
      'Free AI Agent blueprints, SKILL.md playbooks, Notion/ClickUp templates, and profit calculators built for Shopify, TikTok Shop, and Amazon global sellers.',
  },
  '/blueprints/notion-ecom-radar-agent': {
    title: 'Notion AI Product Research Radar Blueprint + Free SKILL.md | CrossBorderOS',
    description:
      'Automate winning product scoring, 1-3 star review mining, and Shopify drafts with Notion, Make/n8n, Apify, and Pipiads. Free JSON & SKILL.md included.',
  },
  '/blueprints/global-ugc-matrix-agent': {
    title: 'Global Multilingual UGC Matrix & beehiiv Retention Agent | CrossBorderOS',
    description:
      'Turn 1 winning product video into native US, Spanish, and German UGC creatives with ElevenLabs, HeyGen, AdsPower, and automated beehiiv email drafts.',
  },
  '/blueprints/crossborder-ops-finance-os': {
    title: 'Cross-Border Multi-Store Support, Review & FX Margin Agent | CrossBorderOS',
    description:
      'Monitor Amazon & Shopify 1-star reviews with Firecrawl, route P0 tasks into ClickUp, and stop bank FX fee leakage with Wise Business.',
  },
  '/compare': {
    title: 'Cross-Border & AI Tool Head-to-Head Comparisons (2026) | CrossBorderOS',
    description:
      'Side-by-side unit economics and workflow tests: Make vs n8n, AdsPower vs Multilogin, Notion vs ClickUp, Apify vs Firecrawl, and Wise vs Payoneer.',
  },
  '/compare/make-vs-n8n': {
    title: COMPARISONS[0].seoTitle,
    description: COMPARISONS[0].subheadline,
  },
  '/compare/adspower-vs-multilogin': {
    title: COMPARISONS[1].seoTitle,
    description: COMPARISONS[1].subheadline,
  },
  '/compare/notion-vs-clickup': {
    title: COMPARISONS[2].seoTitle,
    description: COMPARISONS[2].subheadline,
  },
  '/compare/apify-vs-firecrawl': {
    title: COMPARISONS[3].seoTitle,
    description: COMPARISONS[3].subheadline,
  },
  '/compare/wise-vs-payoneer': {
    title: COMPARISONS[4].seoTitle,
    description: COMPARISONS[4].subheadline,
  },
  '/tools/calculators': {
    title: 'Free Cross-Border Profit, Break-Even ROAS & AI Stack Cost Calculator | CrossBorderOS',
    description:
      'Calculate real Shopify/Amazon net margin, break-even ROAS, annual bank FX fee leakage, and compare Make vs Zapier vs self-hosted n8n costs.',
  },
  '/tools/skill-generator': {
    title: 'Free Cross-Border AI SKILL.md Generator (Claude, Cursor & n8n) | CrossBorderOS',
    description:
      'Generate custom production-ready ecommerce SKILL.md files with strict JSON output schemas for Shopify, TikTok Shop, Amazon, Notion, and ClickUp.',
  },
  '/stack': {
    title: 'Curated Cross-Border × AI Tech Stack (20 Tools) | CrossBorderOS',
    description:
      '20 verified productivity, AI automation, scraping, multi-account, and cross-border finance tools powering lean global ecommerce stores.',
  },
  '/disclosure': {
    title: 'FTC Affiliate Disclosure & Privacy Policy | CrossBorderOS',
    description:
      'Transparent FTC 16 CFR Part 255 affiliate disclosure and privacy policy for CrossBorderOS.',
  },
};

const VALID_ROUTES = Object.keys(ROUTE_META) as RoutePath[];

function resolveRoute(pathname: string): RoutePath | null {
  const normalized = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  return VALID_ROUTES.includes(normalized as RoutePath) ? (normalized as RoutePath) : null;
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

export function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath | null>(() =>
    resolveRoute(window.location.pathname)
  );

  const navigate = (path: RoutePath) => {
    if (path !== currentRoute) {
      window.history.pushState({}, '', path);
      setCurrentRoute(path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const activePath: RoutePath = currentRoute ?? '/';
    const meta = currentRoute
      ? ROUTE_META[currentRoute]
      : { title: 'Page Not Found | CrossBorderOS', description: ROUTE_META['/'].description };

    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);

    // Canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_CONFIG.siteUrl}${activePath === '/' ? '' : activePath}`);

    trackPageView(window.location.pathname, meta.title);
  }, [currentRoute]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const compareSlug =
    currentRoute && currentRoute.startsWith('/compare/')
      ? currentRoute.replace('/compare/', '')
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar currentPath={currentRoute ?? '/'} navigate={navigate} />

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
        {currentRoute === '/stack' && <StackPage />}
        {currentRoute === '/disclosure' && <DisclosurePage />}

        {currentRoute === null && (
          <div className="max-w-xl mx-auto px-4 py-24 text-center">
            <div className="text-5xl font-extrabold text-slate-300 font-mono mb-3">404</div>
            <h1 className="text-2xl font-extrabold text-slate-900 mb-2">Blueprint Not Found</h1>
            <p className="text-sm text-slate-600 mb-6">
              The page you requested does not exist. Explore our free AI Agent blueprints and
              cross-border calculators instead.
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Back to Homepage
            </button>
          </div>
        )}
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}

export default App;
