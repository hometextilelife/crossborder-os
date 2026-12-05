import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { ALL_ROUTES, getBaseRouteMeta, getLocalizedMeta } from './App';
import { SITE_CONFIG } from './config/site';
import { localizePath } from './i18n/I18nContext';
import { type Locale } from './i18n/translations';
import {
  getSupplierBySlug,
  INDUSTRIAL_CLUSTERS,
  TOP_PRERENDER_SUPPLIER_SLUGS,
} from './data/suppliers';
import type { RoutePath } from './components/Navbar';

export { ALL_ROUTES };

/** 仅预渲染并收录真正属于 SinoDossier 供应商商业尽调核心业务的纯英文页面，杜绝伪本地化与旧跨境杂项稀释 SEO 权重 */
export const PUBLIC_SEO_CORE_ROUTES: RoutePath[] = [
  '/',
  '/supplier-verification',
  '/suppliers',
  '/tools/supplier-risk-check',
  '/tools/uscc-decoder',
  '/tools/cert-check',
  '/guides',
  '/guides/verify-chinese-supplier-before-wiring-deposit',
  '/guides/alibaba-verified-supplier-limits-due-diligence',
  '/guides/five-china-supplier-red-flags-before-deposit',
  '/guides/verify-hong-kong-bank-account-china-proforma-invoice',
  '/guides/china-trading-company-vs-factory-how-to-tell',
  '/guides/verify-shenzhen-electronics-medical-oem-factory',
  '/guides/china-checkup-importyeti-vs-sinodossier',
  '/guides/spot-fake-chinese-ce-fda-fcc-test-report',
  '/about',
  '/disclosure',
  '/refund',
  '/privacy',
  '/terms',
];

export interface PrerenderTarget {
  baseRoute: RoutePath;
  locale: Locale;
  urlPath: string;
}

export function getAllPrerenderTargets(): PrerenderTarget[] {
  const targets: PrerenderTarget[] = [];

  // 1. 纯英文核心尽调落地页与 3 篇专业指南
  for (const route of PUBLIC_SEO_CORE_ROUTES) {
    targets.push({ baseRoute: route, locale: 'en', urlPath: route });
  }

  // 2. 英文预渲染所有活跃中国产业带聚合页
  for (const cluster of INDUSTRIAL_CLUSTERS) {
    const route = `/clusters/${cluster.slug}` as RoutePath;
    targets.push({ baseRoute: route, locale: 'en', urlPath: route });
  }

  // 3. 英文全量预渲染 550+ 公开中国出口商档案页
  for (const slug of TOP_PRERENDER_SUPPLIER_SLUGS) {
    const route = `/suppliers/${slug}` as RoutePath;
    targets.push({ baseRoute: route, locale: 'en', urlPath: route });
  }

  return targets;
}

export function renderLocalizedRoute(baseRoute: RoutePath, locale: Locale) {
  const urlPath = localizePath(baseRoute, locale);
  const html = renderToString(<App initialPath={urlPath} />);
  const baseMeta = getBaseRouteMeta(baseRoute);
  const locMeta = getLocalizedMeta(baseRoute, locale);
  const fullUrl = `${SITE_CONFIG.siteUrl}${urlPath === '/' ? '' : urlPath}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImagePath}`;

  // 仅声明纯正英文 canonical，不向搜索引擎输出未翻译的小语种 hreflang
  const hreflangs = [{ lang: 'en', href: fullUrl }];
  const defaultHref = fullUrl;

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
      alternateName: 'SinoDossier China Supplier Verification',
      description: locMeta.description,
      url: fullUrl,
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.siteUrl,
        logo: `${SITE_CONFIG.siteUrl}/favicon.svg`,
        email: SITE_CONFIG.contactEmail,
      },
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
  } else if (baseMeta.schemaType === 'Organization' && baseRoute.startsWith('/suppliers/')) {
    const slug = baseRoute.replace('/suppliers/', '');
    const supplier = getSupplierBySlug(slug);
    if (supplier) {
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: supplier.canonical_name_en,
        alternateName: supplier.aliases,
        url: fullUrl,
        address: {
          '@type': 'PostalAddress',
          streetAddress: supplier.address_en,
          addressLocality: supplier.city || undefined,
          addressRegion: supplier.province || undefined,
          addressCountry: 'CN',
        },
      };
    }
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
