/**
 * 运营主体与数据控制者统一披露配置（Single Source of Truth）
 * 严格遵循“绝不伪造主体信息”原则；支持通过 Vercel 环境变量 VITE_LEGAL_ENTITY_NAME /
 * VITE_ENTITY_ADDRESS / VITE_ENTITY_REG_NO / VITE_GOVERNING_LAW 与 Creem KYC 主体一键同步。
 */
export const OPERATOR_IDENTITY = {
  /** 运营主体名称（与 Creem 个人 KYC 保持一致，不暴露家庭门牌号） */
  legalEntityName:
    import.meta.env.VITE_LEGAL_ENTITY_NAME ||
    'SinoDossier (Operated by Wei Zhou, Independent Individual Operator)',
  /** 公开展示的运营城市与国家/地区（不含个人家庭街道门牌号） */
  registeredAddress:
    import.meta.env.VITE_ENTITY_ADDRESS ||
    'Nantong, Jiangsu Province, People’s Republic of China',
  /** 个人隐私保护与合规备案地址说明 */
  addressDisclosureNote:
    'Full service address is verified on file with our Merchant of Record (Waffo Pancake / Waffo.com Limited) and available to contracting B2B clients upon verified compliance or NDA request.',
  /** 国家/地区 */
  jurisdictionCountry:
    import.meta.env.VITE_ENTITY_COUNTRY || 'People’s Republic of China',
  /** 办公/运营司法辖区简写（兼容旧引用） */
  jurisdictionCity:
    import.meta.env.VITE_ENTITY_JURISDICTION ||
    'Nantong, Jiangsu Province, People’s Republic of China',
  /** 商业登记号 / 统一社会信用代码 / 税号（可选公开，个人 KYC 留空） */
  registrationNumber: import.meta.env.VITE_ENTITY_REG_NO || '',
  /** 数据控制者名称（用于 Privacy Policy） */
  dataControllerName:
    import.meta.env.VITE_DATA_CONTROLLER ||
    import.meta.env.VITE_LEGAL_ENTITY_NAME ||
    'Wei Zhou (Independent Individual Operator, SinoDossier)',
  /** 明确管辖法律（用于 Terms 与 Standard Mutual NDA） */
  governingLaw:
    import.meta.env.VITE_GOVERNING_LAW ||
    'Laws of the People’s Republic of China',
  /** 运营者姓名 */
  founderName: import.meta.env.VITE_FOUNDER_NAME || 'Wei Zhou',
  /** 运营者头衔 */
  founderTitle: import.meta.env.VITE_FOUNDER_TITLE || 'Founder & Independent Compliance Analyst',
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
  import.meta.env.VITE_LEGAL_ENTITY_NAME && import.meta.env.VITE_ENTITY_ADDRESS
);
