// ============================================================================
// 站点全局配置文件（Site Config）
// 正式上线前建议通过 .env 或直接在此处填入正式域名、GA4 ID 与 beehiiv 端点
// ============================================================================

export const SITE_CONFIG = {
  name: 'CrossBorderOS',
  tagline: 'AI Agent Skills, Notion Systems & Cross-Border Ecom Playbooks',
  /** 上线后替换为你的正式域名（不带末尾斜杠） */
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://YOUR_DOMAIN.com',
  contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'hello@YOUR_DOMAIN.com',
  /** Google Analytics 4 衡量 ID（例如 G-XXXXXXXXXX） */
  gaMeasurementId: import.meta.env.VITE_GA_ID || '',
  /**
   * 真实邮箱订阅接口（支持 beehiiv / Formspree / ConvertKit / 自建 Webhook）
   * 留空时前端优雅演示提交成功状态；填入后自动 POST { email, source }
   */
  newsletterEndpoint: import.meta.env.VITE_NEWSLETTER_ENDPOINT || '',
  socials: {
    youtube: 'https://youtube.com/@YOUR_CHANNEL',
    x: 'https://x.com/YOUR_HANDLE',
    pinterest: 'https://pinterest.com/YOUR_HANDLE',
  },
} as const;
