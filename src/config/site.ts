// ============================================================================
// 站点全局配置文件（Site Config）
// 正式上线前建议通过 .env 或直接在此处填入正式域名、GA4 ID、beehiiv 与 Pro Bundle 结账链接
// ============================================================================

export const SITE_CONFIG = {
  name: 'SinoDossier',
  tagline: 'Independent China Supplier Verification & Ongoing Supply Chain Risk Monitoring',
  /** 上线后替换为你的正式域名（不带末尾斜杠） */
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://www.sinodossier.com',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'hello@sinodossier.com',
  /** 供应商公开信息更正与申诉专用邮箱 */
  correctionEmail:
    import.meta.env.VITE_CORRECTION_EMAIL || 'corrections@sinodossier.com',
  /** Google Analytics 4 衡量 ID（例如 G-XXXXXXXXXX） */
  gaMeasurementId: import.meta.env.VITE_GA_ID || '',
  /**
   * 真实邮箱订阅接口（默认走同源 Vercel Serverless API /api/inquiry）
   */
  newsletterEndpoint: import.meta.env.VITE_NEWSLETTER_ENDPOINT || '/api/inquiry',
  /**
   * 供应商核验申请与咨询接收接口（默认走同源 Vercel Serverless API /api/inquiry）
   */
  verificationEndpoint: import.meta.env.VITE_VERIFICATION_ENDPOINT || '/api/inquiry',
  /**
   * Pro Bundle 保留路由（当前主站聚焦供应商尽调，指向主核验页避免死链）
   */
  proBundleCheckoutUrl:
    import.meta.env.VITE_PRO_BUNDLE_URL || 'https://www.sinodossier.com/supplier-verification',
  ogImagePath: '/og-cover.png',
  socials: {
    youtube: 'https://youtube.com/@YOUR_CHANNEL',
    x: 'https://x.com/YOUR_HANDLE',
    pinterest: 'https://pinterest.com/YOUR_HANDLE',
  },
} as const;
