import type { VerificationPlanId } from '../pages/SupplierVerificationPage';

export type PaymentProviderId = 'creem' | 'waffo';

/**
 * 唯一数字报告产品命名表（Single Source of Truth）
 * 首轮审核聚焦 2 个固定输入、固定格式、固定交付物的一次性标准化 PDF 报告 SKU；
 * 无论主用 Creem 还是热切换至备用通道 Waffo Pancake，商品名称、价格、SLA 与交付物保持 100% 一致。
 */
export const DIGITAL_REPORT_CATALOG = {
  'cert-audit': {
    id: 'cert-audit' as const,
    code: 'TIER 01 · ONE-TIME PDF REPORT',
    name: 'China Certificate & CNAS Lab Verification Report',
    shortName: 'China Certificate & CNAS Lab Verification Report',
    priceUsd: 99,
    priceLabel: '$99',
    unitLabel: 'USD · 1 report (one-time)',
    slaLabel: '24 business hours',
    fixedInput: 'Certificate/test report PDF, certificate serial number, or CNAS lab code + supplier name',
    fixedOutput:
      'Standardized PDF Verification Report + timestamped official portal captures archive (SHA-256) + bilingual EN/CN supplier clarification template',
  },
  'pilot-single': {
    id: 'pilot-single' as const,
    code: 'TIER 02 · ONE-TIME PDF DOSSIER',
    name: 'China Supplier Registry & PI Verification Dossier',
    shortName: 'China Supplier Registry & PI Verification Dossier',
    priceUsd: 299,
    priceLabel: '$299',
    unitLabel: 'USD · 1 report (one-time)',
    slaLabel: '48–72 business hours',
    fixedInput: 'Supplier legal/English name, 18-digit USCC, or Proforma Invoice (PI)',
    fixedOutput:
      '3-piece standardized digital report package: PDF Verification Dossier + timestamped official portal captures archive (SHA-256) + bilingual EN/CN verification templates',
  },
} as const;

const rawProvider = String(import.meta.env.VITE_PAYMENT_PROVIDER || 'waffo').toLowerCase();
export const ACTIVE_PAYMENT_PROVIDER: PaymentProviderId =
  rawProvider === 'creem' ? 'creem' : 'waffo';

const PAYMENT_PROVIDER_PRESETS = {
  creem: {
    providerId: 'creem' as const,
    merchantOfRecordName: 'Creem',
    merchantOfRecordDomain: 'creem.io',
    merchantOfRecordUrl: 'https://www.creem.io',
    buyerTermsLabel: 'Creem Buyer Terms',
    buyerTermsUrl: 'https://www.creem.io/buyer-terms',
    privacyUrl: 'https://www.creem.io/privacy',
    storeUrl: 'https://www.creem.io/stores/sinodossier',
    customerPortalLabel: 'Creem Customer Portal',
    customerPortalUrl: 'https://www.creem.io/portal/login',
    billingBadge:
      'All prices in USD · One-time digital PDF reports processed by Creem (Merchant of Record) with regional VAT/sales tax calculated at checkout',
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
  },
  /**
   * 备用 Merchant of Record 通道：Waffo Pancake (https://www.waffo.ai)
   * 店铺 ID: STO_0DTTtfIBJisv3ZoX1QE2TL · Store Slug: sinodossier-8jljb44n
   * 在 Vercel 设置 VITE_PAYMENT_PROVIDER=waffo 即可一键热切换，默认不对外暴露以免影响 Creem 审核。
   */
  waffo: {
    providerId: 'waffo' as const,
    merchantOfRecordName: 'Waffo Pancake (Waffo.com Limited)',
    merchantOfRecordDomain: 'waffo.ai',
    merchantOfRecordUrl: 'https://www.waffo.ai',
    buyerTermsLabel: 'Waffo Buyer Terms',
    buyerTermsUrl: 'https://www.waffo.ai/buyer-terms',
    privacyUrl: 'https://www.waffo.ai/privacy',
    storeUrl: 'https://pancake.waffo.ai/store/sinodossier-8jljb44n',
    customerPortalLabel: 'Waffo Customer Portal',
    customerPortalUrl: 'https://pancake.waffo.ai/store/sinodossier-8jljb44n',
    billingBadge:
      'All prices in USD · One-time digital PDF reports processed by Waffo Pancake (Waffo.com Limited, Merchant of Record) with regional VAT/sales tax calculated at checkout',
    checkoutUrls: {
      'cert-audit':
        import.meta.env.VITE_WAFFO_CHECKOUT_CERT99 ||
        'https://pancake.waffo.ai/store/sinodossier-8jljb44n/product/PROD_7gNSm1OPANgTfXTnjNcKOV?type=onetime&currency=USD',
      'pilot-single':
        import.meta.env.VITE_WAFFO_CHECKOUT_DOSSIER299 ||
        'https://pancake.waffo.ai/store/sinodossier-8jljb44n/product/PROD_6xx2a4SPa4kQrsOIEtpODa?type=onetime&currency=USD',
      'shortlist-3':
        import.meta.env.VITE_WAFFO_CHECKOUT_DOSSIER299 ||
        'https://pancake.waffo.ai/store/sinodossier-8jljb44n/product/PROD_6xx2a4SPa4kQrsOIEtpODa?type=onetime&currency=USD',
      'annual-watch':
        import.meta.env.VITE_WAFFO_CHECKOUT_CERT99 ||
        'https://pancake.waffo.ai/store/sinodossier-8jljb44n/product/PROD_7gNSm1OPANgTfXTnjNcKOV?type=onetime&currency=USD',
      'pilot-plus-monitoring':
        import.meta.env.VITE_WAFFO_CHECKOUT_DOSSIER299 ||
        'https://pancake.waffo.ai/store/sinodossier-8jljb44n/product/PROD_6xx2a4SPa4kQrsOIEtpODa?type=onetime&currency=USD',
    } as Record<VerificationPlanId, string>,
  },
} as const;

const activePreset = PAYMENT_PROVIDER_PRESETS[ACTIVE_PAYMENT_PROVIDER];

export const CREEM_CONFIG = {
  /** 首轮审核模式：仅对外展示 2 个标准化一次性 PDF 报告 SKU，隐藏订阅/批量/CSV 导出 */
  reviewLaunchMode: true,
  ...activePreset,
  orderIntakePath: '/order-intake',
  b2bBoundaryNotice:
    'SinoDossier reports are for B2B supplier and compliance due diligence only. They are not consumer reports, people-search services, background checks, lead lists, or personal-data enrichment products. They may not be used for employment, housing, credit, insurance, tenant screening, or eligibility decisions about individuals. We do not provide personal contact details, phone numbers, email lists, or sales prospecting data.',
  annualRadarCheckoutUrl:
    import.meta.env.VITE_WAFFO_CHECKOUT_DOSSIER299 ||
    'https://pancake.waffo.ai/store/sinodossier-8jljb44n/product/PROD_6xx2a4SPa4kQrsOIEtpODa?type=onetime&currency=USD',
} as const;

export function getCreemCheckoutUrl(plan: VerificationPlanId): string {
  return CREEM_CONFIG.checkoutUrls[plan] || '';
}
