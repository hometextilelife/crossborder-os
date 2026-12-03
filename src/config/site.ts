// ============================================================================
// 站点全局配置文件（Site Config）
// 正式上线前建议通过 .env 或直接在此处填入正式域名、GA4 ID、beehiiv 与 Pro Bundle 结账链接
// ============================================================================

export const SITE_CONFIG = {
  name: 'CrossBorderOS',
  tagline: 'Independent China Supplier Verification & Ongoing Supply Chain Risk Monitoring',
  /** 上线后替换为你的正式域名（不带末尾斜杠） */
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://crossborder-os.vercel.app',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'hello@crossborder-os.vercel.app',
  /** 供应商公开信息更正与申诉专用邮箱 */
  correctionEmail:
    import.meta.env.VITE_CORRECTION_EMAIL || 'corrections@crossborder-os.vercel.app',
  /** Google Analytics 4 衡量 ID（例如 G-XXXXXXXXXX） */
  gaMeasurementId: import.meta.env.VITE_GA_ID || '',
  /**
   * 真实邮箱订阅接口（支持 beehiiv / Formspree / ConvertKit / 自建 Webhook）
   * 留空时前端优雅演示提交成功状态；填入后自动 POST { email, source }
   */
  newsletterEndpoint: import.meta.env.VITE_NEWSLETTER_ENDPOINT || '',
  /**
   * 供应商核验申请表单接收接口（Formspree / Tally Webhook / 自建端点）
   * 留空时自动回退到 newsletterEndpoint 或提供一键邮件发送备用通道
   */
  verificationEndpoint: import.meta.env.VITE_VERIFICATION_ENDPOINT || '',
  /**
   * 自有数字产品（CrossBorderOS Pro Bundle $39）结账链接（Lemon Squeezy / Gumroad）
   * 修改后运行 `npm run sync:links` 会自动同步到 /go/pro-bundle
   */
  proBundleCheckoutUrl:
    import.meta.env.VITE_PRO_BUNDLE_URL ||
    'https://crossborderos.lemonsqueezy.com/checkout/buy/YOUR_PRO_BUNDLE_ID',
  ogImagePath: '/og-cover.png',
  socials: {
    youtube: 'https://youtube.com/@YOUR_CHANNEL',
    x: 'https://x.com/YOUR_HANDLE',
    pinterest: 'https://pinterest.com/YOUR_HANDLE',
  },
} as const;
