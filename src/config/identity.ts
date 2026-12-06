/**
 * 运营主体与数据控制者统一披露配置（Single Source of Truth）
 * 严格遵循“绝不伪造主体信息”原则；支持通过 Vercel 环境变量 VITE_LEGAL_ENTITY_NAME /
 * VITE_ENTITY_ADDRESS / VITE_ENTITY_REG_NO / VITE_GOVERNING_LAW 与 Creem KYC 主体一键同步。
 */
export const OPERATOR_IDENTITY = {
  /** 法定运营主体名称（公司全称或个体经营者名称，与 Creem KYC 主体保持一致） */
  legalEntityName:
    import.meta.env.VITE_LEGAL_ENTITY_NAME ||
    'SinoDossier (Independent Sole-Proprietor Compliance Research Operator)',
  /** 注册/经营地址（含国家/地区） */
  registeredAddress:
    import.meta.env.VITE_ENTITY_ADDRESS ||
    'Jiangsu Province, People’s Republic of China',
  /** 国家/地区 */
  jurisdictionCountry:
    import.meta.env.VITE_ENTITY_COUNTRY || 'People’s Republic of China',
  /** 办公/运营司法辖区简写（兼容旧引用） */
  jurisdictionCity:
    import.meta.env.VITE_ENTITY_JURISDICTION ||
    'Jiangsu Province, People’s Republic of China',
  /** 商业登记号 / 统一社会信用代码 / 税号（可选公开，与 Creem KYC 一致） */
  registrationNumber: import.meta.env.VITE_ENTITY_REG_NO || '',
  /** 数据控制者名称（用于 Privacy Policy） */
  dataControllerName:
    import.meta.env.VITE_DATA_CONTROLLER ||
    import.meta.env.VITE_LEGAL_ENTITY_NAME ||
    'SinoDossier (Independent Sole-Proprietor Compliance Research Operator)',
  /** 明确管辖法律（用于 Terms 与 Standard Mutual NDA） */
  governingLaw:
    import.meta.env.VITE_GOVERNING_LAW ||
    'Laws of the People’s Republic of China',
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
  import.meta.env.VITE_LEGAL_ENTITY_NAME && import.meta.env.VITE_ENTITY_ADDRESS
);
