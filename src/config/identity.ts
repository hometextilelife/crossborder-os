/**
 * 运营主体与可核验身份配置（How to Verify SinoDossier）
 * 严格遵循“绝不伪造主体信息”原则：未配置环境变量时展示可公开核验的站点通道与透明状态；
 * 当你填入真实公司主体、办公城市、创始人 LinkedIn、Calendly 或 WhatsApp 后，
 * About 页、页脚、询价页与标准 NDA 区块会自动同步展示。
 */
export const OPERATOR_IDENTITY = {
  /** 法定运营主体名称（如香港/美国/内地公司全称），留空则按“按单签约主体见发票/NDA”显示 */
  legalEntityName: import.meta.env.VITE_LEGAL_ENTITY_NAME || '',
  /** 主体注册地 / 办公城市（例如：Shenzhen, China / Hong Kong SAR / Delaware, USA） */
  jurisdictionCity: import.meta.env.VITE_ENTITY_JURISDICTION || '',
  /** 商业登记号 / 统一社会信用代码（可选公开，供买家反查） */
  registrationNumber: import.meta.env.VITE_ENTITY_REG_NO || '',
  /** 创始人 / 首席尽调分析师姓名 */
  founderName: import.meta.env.VITE_FOUNDER_NAME || '',
  /** 创始人头衔 */
  founderTitle: import.meta.env.VITE_FOUNDER_TITLE || 'Founder & Lead Supply Chain Analyst',
  /** 创始人真实 LinkedIn 主页 URL */
  founderLinkedIn: import.meta.env.VITE_FOUNDER_LINKEDIN || '',
  /** 15 分钟免费初诊预约链接（如 Calendly / Cal.com） */
  bookingUrl: import.meta.env.VITE_BOOKING_URL || '',
  /** WhatsApp Business 即时沟通链接（如 https://wa.me/...） */
  whatsappUrl: import.meta.env.VITE_WHATSAPP_URL || '',
  /** 标准双向保密协议（PDF）下载路径 */
  standardNdaPdfPath: '/downloads/SinoDossier-Standard-Mutual-NDA.pdf',
} as const;

export const HAS_PUBLIC_OPERATOR_ENTITY = Boolean(
  OPERATOR_IDENTITY.legalEntityName && OPERATOR_IDENTITY.jurisdictionCity
);
