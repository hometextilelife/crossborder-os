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

export type AnalyticsEventName =
  | 'affiliate_click'
  | 'blueprint_download'
  | 'skill_copy'
  | 'skill_generate'
  | 'newsletter_subscribe'
  | 'calculator_share'
  | 'quiz_complete'
  | 'tool_submit'
  | 'about_inquiry_submit'
  | 'verification_cta_click'
  | 'verification_tier_select'
  | 'supplier_verification_request'
  | 'supplier_risk_checklist_copy'
  | 'supplier_risk_to_verification_click'
  | 'supplier_profile_verify_click'
  | 'directory_export_cta_click'
  | 'cert_check_cta_click';

let lastEventKey = '';
let lastEventTime = 0;

export function trackEvent(
  eventName: AnalyticsEventName,
  params: Record<string, string | number | boolean>
) {
  if (typeof window === 'undefined') return;

  // Deduplicate identical click events (e.g. component onClick + global document delegation in same click)
  const dedupId =
    eventName === 'affiliate_click'
      ? `aff:${String(params.tool_id ?? '')}`
      : eventName === 'blueprint_download'
      ? `dl:${String(params.file ?? '')}`
      : '';
  const now = Date.now();
  if (dedupId && dedupId === lastEventKey && now - lastEventTime < 250) {
    return;
  }
  if (dedupId) {
    lastEventKey = dedupId;
    lastEventTime = now;
  }

  const enriched = {
    page_path: window.location.pathname,
    ...params,
  };

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, enriched);
  }
}
