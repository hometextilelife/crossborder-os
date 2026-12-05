import type { VerificationPlanId } from '../pages/SupplierVerificationPage';

/**
 * Creem Merchant of Record (MoR) 官方自助结账配置
 * 已绑定 SinoDossier Creem 商店（creem.io/stores/sinodossier）全部 5 个活跃数字产品；
 * 同时支持通过 Vercel 环境变量 VITE_CREEM_CHECKOUT_* 随时热覆盖。
 */
export const CREEM_CONFIG = {
  merchantOfRecordName: 'Creem',
  merchantOfRecordUrl: 'https://www.creem.io',
  buyerTermsUrl: 'https://www.creem.io/terms',
  privacyUrl: 'https://www.creem.io/privacy',
  storeUrl: 'https://www.creem.io/stores/sinodossier',
  customerPortalUrl: 'https://www.creem.io/portal/login',
  billingBadge:
    'All prices in USD · Processed by Creem (Merchant of Record) with regional VAT/sales tax calculated at checkout',
  checkoutUrls: {
    'cert-audit':
      import.meta.env.VITE_CREEM_CHECKOUT_CERT99 ||
      'https://www.creem.io/product/prod_rGxLz4PSr43jmlvcDioks',
    'pilot-single':
      import.meta.env.VITE_CREEM_CHECKOUT_DOSSIER299 ||
      'https://www.creem.io/product/prod_1h2XieMWeQ1Nz3Ka6VFwyI',
    'shortlist-3':
      import.meta.env.VITE_CREEM_CHECKOUT_SHORTLIST699 ||
      'https://www.creem.io/product/prod_7VMeFCzYjcDYikRNEXb4oP',
    'annual-watch':
      import.meta.env.VITE_CREEM_CHECKOUT_RADAR_MO49 ||
      'https://www.creem.io/product/prod_5UPkN6wn5yATCc1Gctrsgj',
    'pilot-plus-monitoring':
      import.meta.env.VITE_CREEM_CHECKOUT_RADAR_YR299 ||
      'https://www.creem.io/product/prod_332aP8YIQSJOiegbS8QDTM',
  } as Record<VerificationPlanId, string>,
  annualRadarCheckoutUrl:
    import.meta.env.VITE_CREEM_CHECKOUT_RADAR_YR299 ||
    'https://www.creem.io/product/prod_332aP8YIQSJOiegbS8QDTM',
} as const;

export function getCreemCheckoutUrl(plan: VerificationPlanId): string {
  return CREEM_CONFIG.checkoutUrls[plan] || '';
}
