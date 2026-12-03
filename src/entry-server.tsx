import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { ALL_ROUTES, ROUTE_META, getLocalizedMeta } from './App';
import { SITE_CONFIG } from './config/site';
import { localizePath } from './i18n/I18nContext';
import { NON_DEFAULT_LOCALES, SUPPORTED_LOCALES, type Locale } from './i18n/translations';
import type { RoutePath } from './components/Navbar';

export { ALL_ROUTES };

/** 小语种重点预渲染的核心高转化路由（每语种 12 页，+ 英文 29 页 = 全站 77 个独立静态 HTML） */
export const LOCALIZED_CORE_ROUTES: RoutePath[] = [
  '/',
  '/blueprints/notion-ecom-radar-agent',
  '/blueprints/global-ugc-matrix-agent',
  '/blueprints/crossborder-ops-finance-os',
  '/guides',
  '/tools/calculators',
  '/tools/skill-generator',
  '/tools/stack-quiz',
  '/tools/supplier-risk-check',
  '/supplier-verification',
  '/compare',
  '/pro-bundle',
  '/stack',
  '/about',
];

export interface PrerenderTarget {
  baseRoute: RoutePath;
  locale: Locale;
  urlPath: string;
}

export function getAllPrerenderTargets(): PrerenderTarget[] {
  const targets: PrerenderTarget[] = [];

  // 英文默认全量 20 页
  for (const route of ALL_ROUTES) {
    targets.push({ baseRoute: route, locale: 'en', urlPath: route });
  }

  // 4 个主流小语种各预渲染 9 个核心落地页
  for (const locale of NON_DEFAULT_LOCALES) {
    for (const route of LOCALIZED_CORE_ROUTES) {
      targets.push({
        baseRoute: route,
        locale,
        urlPath: localizePath(route, locale),
      });
    }
  }

  return targets;
}

export function renderLocalizedRoute(baseRoute: RoutePath, locale: Locale) {
  const urlPath = localizePath(baseRoute, locale);
  const html = renderToString(<App initialPath={urlPath} />);
  const baseMeta = ROUTE_META[baseRoute];
  const locMeta = getLocalizedMeta(baseRoute, locale);
  const fullUrl = `${SITE_CONFIG.siteUrl}${urlPath === '/' ? '' : urlPath}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImagePath}`;

  // 为所有支持的语种生成 hreflang 互链
  const hreflangs = SUPPORTED_LOCALES.map((item) => {
    const p = localizePath(baseRoute, item.code);
    return {
      lang: item.code,
      href: `${SITE_CONFIG.siteUrl}${p === '/' ? '' : p}`,
    };
  });
  const defaultHref = `${SITE_CONFIG.siteUrl}${baseRoute === '/' ? '' : baseRoute}`;

  let jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    inLanguage: locale,
    name: locMeta.title,
    description: locMeta.description,
    url: fullUrl,
  };

  if (baseMeta.schemaType === 'WebSite') {
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      inLanguage: locale,
      name: SITE_CONFIG.name,
      description: locMeta.description,
      url: fullUrl,
    };
  } else if (baseMeta.schemaType === 'FAQPage' && baseMeta.faqs && baseMeta.faqs.length > 0) {
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: locale,
      mainEntity: baseMeta.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    };
  } else if (baseMeta.schemaType === 'SoftwareApplication') {
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      inLanguage: locale,
      name: locMeta.title,
      description: locMeta.description,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web Browser',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      url: fullUrl,
    };
  }

  return {
    html,
    locale,
    urlPath,
    title: locMeta.title,
    description: locMeta.description,
    fullUrl,
    ogImageUrl,
    hreflangs,
    defaultHref,
    // Escape '<' to prevent premature </script> closure inside JSON-LD script tags
    jsonLd: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  };
}
