import type { VerificationPlanId } from '../pages/SupplierVerificationPage';

/**
 * Creem Merchant of Record (MoR) 自助结账配置
 * 在 Vercel 环境变量填入各数字产品对应的 Creem Checkout Link（支持 Test Mode 与 Live Mode）后，
 * 全站定价卡片的结账按钮将直接拉起 Creem 官方收银台，并自动处理全球 VAT/销售税与电子发票。
 */
export const CREEM_CONFIG = {
  merchantOfRecordName: 'Creem',
  merchantOfRecordUrl: 'https://www.creem.io',
  billingBadge: 'Creem (Merchant of Record) · Cards, Apple Pay & Automated VAT/Tax Invoice',
  checkoutUrls: {
    'cert-audit': import.meta.env.VITE_CREEM_CHECKOUT_CERT99 || '',
    'pilot-single': import.meta.env.VITE_CREEM_CHECKOUT_DOSSIER299 || '',
    'shortlist-3': import.meta.env.VITE_CREEM_CHECKOUT_SHORTLIST699 || '',
    'annual-watch': import.meta.env.VITE_CREEM_CHECKOUT_RADAR_MO49 || '',
    'pilot-plus-monitoring': import.meta.env.VITE_CREEM_CHECKOUT_RADAR_YR299 || '',
  } as Record<VerificationPlanId, string>,
} as const;

export function getCreemCheckoutUrl(plan: VerificationPlanId): string {
  return CREEM_CONFIG.checkoutUrls[plan] || '';
}
