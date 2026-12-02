import { SITE_CONFIG } from '../config/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let gaInitialized = false;

/** 按需动态加载 GA4（仅在配置了 VITE_GA_ID 时注入，零额外开销） */
export function initAnalytics() {
  const gaId = SITE_CONFIG.gaMeasurementId;
  if (!gaId || gaInitialized || typeof document === 'undefined') return;
  gaInitialized = true;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', gaId, { send_page_view: false });
}

export function trackPageView(path: string, title: string) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', {
      page_path: path,
      page_title: title,
    });
  }
}

export function trackEvent(
  eventName:
    | 'affiliate_click'
    | 'blueprint_download'
    | 'skill_copy'
    | 'skill_generate'
    | 'newsletter_subscribe',
  params: Record<string, string | number | boolean>
) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', eventName, params);
  }
}
