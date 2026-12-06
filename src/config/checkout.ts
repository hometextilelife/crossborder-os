import type { VerificationPlanId } from '../pages/SupplierVerificationPage';

/**
 * Creem Merchant of Record (MoR) 官方自助结账配置与唯一产品命名表
 * 首轮审核聚焦 2 个固定输入、固定格式、固定交付物的一次性标准化 PDF 报告 SKU；
 * 可通过 reviewLaunchMode 开关在过审后一键恢复多厂包与月度监控。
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

export const CREEM_CONFIG = {
  /** 首轮 Creem 审核模式：仅对外展示 2 个标准化一次性 PDF 报告 SKU，隐藏订阅/批量/CSV 导出 */
  reviewLaunchMode: true,
  merchantOfRecordName: 'Creem',
  merchantOfRecordUrl: 'https://www.creem.io',
  buyerTermsUrl: 'https://www.creem.io/buyer-terms',
  privacyUrl: 'https://www.creem.io/privacy',
  storeUrl: 'https://www.creem.io/stores/sinodossier',
  customerPortalUrl: 'https://www.creem.io/portal/login',
  orderIntakePath: '/order-intake',
  billingBadge:
    'All prices in USD · One-time digital PDF reports processed by Creem (Merchant of Record) with regional VAT/sales tax calculated at checkout',
  b2bBoundaryNotice:
    'SinoDossier reports are for B2B supplier and compliance due diligence only. They are not consumer reports, people-search services, background checks, lead lists, or personal-data enrichment products. They may not be used for employment, housing, credit, insurance, tenant screening, or eligibility decisions about individuals. We do not provide personal contact details, phone numbers, email lists, or sales prospecting data.',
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
