import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { ALL_ROUTES, getBaseRouteMeta, getLocalizedMeta } from './App';
import { SITE_CONFIG } from './config/site';
import { SITE_METRICS } from './config/metrics';
import { DAILY_GUIDES, GUIDES } from './data/guides';
import { localizePath } from './i18n/I18nContext';
import { type Locale } from './i18n/translations';
import {
  getSupplierBySlug,
  INDUSTRIAL_CLUSTERS,
  TOP_PRERENDER_SUPPLIER_SLUGS,
} from './data/suppliers';
import {
  CPSC_RECALL_RECORDS,
  getExtraPrerenderEntitySlugs,
  getTopPrerenderCertificateSlugs,
} from './data/certRegistry';
import { TESTING_LABS } from './data/cnasLabs';
import type { RoutePath } from './components/Navbar';

export { ALL_ROUTES };

/** 仅预渲染并收录真正属于 SinoDossier 供应商商业尽调核心业务的纯英文页面，杜绝伪本地化与旧跨境杂项稀释 SEO 权重 */
export const PUBLIC_SEO_CORE_ROUTES: RoutePath[] = [
  '/',
  '/supplier-verification',
  '/order-intake',
  '/services/china-certificate-verification',
  '/services/hong-kong-company-verification',
  '/services/pre-payment-due-diligence',
  '/suppliers',
  '/labs',
  '/recalls',
  '/tools/supplier-risk-check',
  '/tools/uscc-decoder',
  '/tools/cert-check',
  '/tools/importyeti-check',
  '/guides',
  '/guides/verify-chinese-supplier-before-wiring-deposit',
  '/guides/alibaba-verified-supplier-limits-due-diligence',
  '/guides/five-china-supplier-red-flags-before-deposit',
  '/guides/verify-hong-kong-bank-account-china-proforma-invoice',
  '/guides/china-trading-company-vs-factory-how-to-tell',
  '/guides/verify-shenzhen-electronics-medical-oem-factory',
  '/guides/china-checkup-importyeti-vs-sinodossier',
  '/guides/spot-fake-chinese-ce-fda-fcc-test-report',
  '/guides/verify-eu-ce-nando-gpsr-china-supplier',
  '/guides/verify-australia-rcm-eess-china-electrical-supplier',
  '/guides/verify-uk-ukca-opss-china-supplier',
  '/guides/verify-brazil-anvisa-anatel-china-oem-factory',
  '/guides/verify-chinese-cnas-lab-report-iso-17025-scope',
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

  // 1. 纯英文核心尽调落地页、核心指南及每日新增产品导向指南
  const seenRoutes = new Set<string>();
  for (const route of PUBLIC_SEO_CORE_ROUTES) {
    seenRoutes.add(route);
    targets.push({ baseRoute: route, locale: 'en', urlPath: route });
  }
  for (const g of DAILY_GUIDES) {
    const route = (`/guides/${g.slug}`) as RoutePath;
    if (!seenRoutes.has(route)) {
      seenRoutes.add(route);
      targets.push({ baseRoute: route, locale: 'en', urlPath: route });
    }
  }

  // 2. 英文预渲染所有活跃中国产业带聚合页
  for (const cluster of INDUSTRIAL_CLUSTERS) {
    const route = `/clusters/${cluster.slug}` as RoutePath;
    targets.push({ baseRoute: route, locale: 'en', urlPath: route });
  }

  // 3. 英文全量预渲染 24 个高频 CNAS / 国际检测实验室与 EU 公告机构核验指南页
  for (const lab of TESTING_LABS) {
    const route = `/labs/${lab.slug}` as RoutePath;
    targets.push({ baseRoute: route, locale: 'en', urlPath: route });
  }

  // 4. 英文全量预渲染 300 条美国 CPSC 中国原产官方召回合规分析页
  for (const recall of CPSC_RECALL_RECORDS) {
    const route = `/recalls/${recall.id}` as RoutePath;
    targets.push({ baseRoute: route, locale: 'en', urlPath: route });
  }

  // 5. 英文预渲染 320 个高搜索意图官方证书/注册号直达核验页（优先 FDA 510(k) 与 EU EUDAMED SRN）
  for (const certSlug of getTopPrerenderCertificateSlugs(320)) {
    const route = `/certificates/${certSlug}` as RoutePath;
    targets.push({ baseRoute: route, locale: 'en', urlPath: route });
  }

  // 6. 英文全量预渲染 601 家深度档案 + 900 家额外高价值跨国监管公开实体（共 1,501 页，且 4,874 家全量支持直达访问）
  const supplierSlugSet = new Set<string>();
  for (const slug of [...TOP_PRERENDER_SUPPLIER_SLUGS, ...getExtraPrerenderEntitySlugs(900)]) {
    if (supplierSlugSet.has(slug)) continue;
    supplierSlugSet.add(slug);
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

  const orgNode = {
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/favicon.svg`,
    email: SITE_CONFIG.contactEmail,
    description:
      'Independent, 100% buyer-funded publisher of standardized B2B China certificate and supplier registry verification PDF reports.',
  };

  const breadcrumbItems: Array<{ '@type': string; position: number; name: string; item: string }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: SITE_CONFIG.siteUrl,
    },
  ];
  if (baseRoute !== '/') {
    if (baseRoute.startsWith('/suppliers/')) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Public Exporter Directory',
        item: `${SITE_CONFIG.siteUrl}/suppliers`,
      });
    } else if (baseRoute.startsWith('/guides/')) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Due-Diligence Guides',
        item: `${SITE_CONFIG.siteUrl}/guides`,
      });
    } else if (baseRoute.startsWith('/labs/')) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'CNAS Testing Lab Directory',
        item: `${SITE_CONFIG.siteUrl}/labs`,
      });
    } else if (baseRoute.startsWith('/recalls/')) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'U.S. CPSC China-Origin Recalls',
        item: `${SITE_CONFIG.siteUrl}/recalls`,
      });
    } else if (baseRoute.startsWith('/certificates/')) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Certificate Reality Check',
        item: `${SITE_CONFIG.siteUrl}/tools/cert-check`,
      });
    } else if (baseRoute.startsWith('/tools/')) {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: 'Free Verification Tools',
        item: `${SITE_CONFIG.siteUrl}/tools/cert-check`,
      });
    }
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: breadcrumbItems.length + 1,
      name: locMeta.title.replace(/\s*\|\s*SinoDossier$/, ''),
      item: fullUrl,
    });
  }

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  };

  let primaryNode: Record<string, unknown> = {
    '@type': 'WebPage',
    inLanguage: locale,
    name: locMeta.title,
    description: locMeta.description,
    url: fullUrl,
    dateModified: SITE_METRICS.lastRegistrySyncDate,
  };

  if (baseRoute.startsWith('/guides/')) {
    const guideSlug = baseRoute.replace('/guides/', '');
    const guide = GUIDES.find((g) => g.slug === guideSlug);
    primaryNode = {
      '@type': 'Article',
      inLanguage: locale,
      headline: guide?.headline || locMeta.title,
      description: locMeta.description,
      url: fullUrl,
      dateModified: SITE_METRICS.regulatoryLastReviewed,
      author: {
        '@type': 'Organization',
        name: 'SinoDossier Due-Diligence Research Desk',
        url: `${SITE_CONFIG.siteUrl}/about`,
      },
      publisher: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
      mainEntityOfPage: fullUrl,
    };
  } else if (baseMeta.schemaType === 'WebSite') {
    primaryNode = {
      '@type': 'WebSite',
      inLanguage: locale,
      name: SITE_CONFIG.name,
      alternateName: 'SinoDossier China Supplier Verification',
      description: locMeta.description,
      url: fullUrl,
      publisher: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
    };
  } else if (baseMeta.schemaType === 'FAQPage' && baseMeta.faqs && baseMeta.faqs.length > 0) {
    primaryNode = {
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
      primaryNode = {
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
    primaryNode = {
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

  const extraNodes: Record<string, unknown>[] = [];
  if (baseRoute.startsWith('/guides/')) {
    const guideSlug = baseRoute.replace('/guides/', '');
    const guide = GUIDES.find((g) => g.slug === guideSlug);
    if (guide?.faqs && guide.faqs.length > 0) {
      extraNodes.push({
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: guide.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.a,
          },
        })),
      });
    }
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [orgNode, breadcrumbNode, primaryNode, ...extraNodes],
  };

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
