import { inject as injectVercelAnalytics, track as trackVercelEvent } from '@vercel/analytics';
import { SITE_CONFIG } from '../config/site';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

let analyticsInitialized = false;
const ATTRIBUTION_STORAGE_KEY = 'sinodossier_first_touch_utm';

export interface AttributionContext {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  landing_path?: string;
  referrer_host?: string;
}

/** 捕获首次进站 UTM 参数与来源域名，用于归因每一次免费查询与付费询盘 */
export function getAttributionContext(): AttributionContext {
  if (typeof window === 'undefined') return {};
  try {
    const cached = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (cached) {
      return JSON.parse(cached) as AttributionContext;
    }
    const sp = new URLSearchParams(window.location.search);
    let referrerHost = '';
    if (document.referrer) {
      try {
        referrerHost = new URL(document.referrer).hostname;
      } catch {
        referrerHost = '';
      }
    }
    const ctx: AttributionContext = {
      utm_source: sp.get('utm_source') || undefined,
      utm_medium: sp.get('utm_medium') || undefined,
      utm_campaign: sp.get('utm_campaign') || undefined,
      landing_path: window.location.pathname,
      referrer_host: referrerHost || undefined,
    };
    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(ctx));
    return ctx;
  } catch {
    return {};
  }
}

/** 客户端初始化：自动启用 Vercel Analytics，若配置了 VITE_GA_ID 则同时注入 GA4 */
export function initAnalytics() {
  if (analyticsInitialized || typeof window === 'undefined' || typeof document === 'undefined') {
    return;
  }
  analyticsInitialized = true;

  // 1. 记录首次进站来源归因
  getAttributionContext();

  // 2. 启用零配置隐私友好型 Vercel Analytics
  try {
    injectVercelAnalytics();
  } catch {
    // 忽略本地预览或受限环境错误
  }

  // 3. 若配置了 GA4 Measurement ID，则并行加载 gtag
  const gaId = SITE_CONFIG.gaMeasurementId;
  if (!gaId) return;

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
  | 'order_intake_submitted'
  | 'supplier_risk_checklist_copy'
  | 'supplier_risk_to_verification_click'
  | 'supplier_profile_verify_click'
  | 'directory_export_cta_click'
  | 'cert_check_cta_click'
  | 'cert_check_search'
  | 'cert_check_profile_click'
  | 'inquiry_form_start'
  | 'inquiry_optional_expand'
  | 'importyeti_blindspot_search'
  | 'importyeti_check_cta_click'
  | 'free_watchlist_alert_signup'
  | 'lab_directory_cta_click'
  | 'lab_detail_cta_click';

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

  const attr = getAttributionContext();
  const enriched: Record<string, string | number | boolean> = {
    page_path: window.location.pathname,
    ...(attr.utm_source ? { utm_source: attr.utm_source } : {}),
    ...(attr.utm_medium ? { utm_medium: attr.utm_medium } : {}),
    ...(attr.utm_campaign ? { utm_campaign: attr.utm_campaign } : {}),
    ...params,
  };

  try {
    trackVercelEvent(eventName, enriched);
  } catch {
    // 忽略本地非 Vercel 环境上报异常
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, enriched);
  }
}
