import React from 'react';
import { renderToString } from 'react-dom/server';
import App, { ALL_ROUTES, ROUTE_META } from './App';
import { SITE_CONFIG } from './config/site';
import type { RoutePath } from './components/Navbar';

export { ALL_ROUTES };

export function renderRoute(route: RoutePath) {
  const html = renderToString(<App initialPath={route} />);
  const meta = ROUTE_META[route];
  const fullUrl = `${SITE_CONFIG.siteUrl}${route === '/' ? '' : route}`;
  const ogImageUrl = `${SITE_CONFIG.siteUrl}${SITE_CONFIG.ogImagePath}`;

  let jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: meta.title,
    description: meta.description,
    url: fullUrl,
  };

  if (meta.schemaType === 'WebSite') {
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.name,
      description: meta.description,
      url: SITE_CONFIG.siteUrl,
    };
  } else if (meta.schemaType === 'FAQPage' && meta.faqs && meta.faqs.length > 0) {
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    };
  } else if (meta.schemaType === 'SoftwareApplication') {
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: meta.title,
      description: meta.description,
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
    title: meta.title,
    description: meta.description,
    fullUrl,
    ogImageUrl,
    jsonLd: JSON.stringify(jsonLd),
  };
}
