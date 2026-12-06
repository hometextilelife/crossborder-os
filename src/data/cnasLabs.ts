/**
 * 中国外贸、Amazon FBA 及跨境医疗/电子/电池测试报告高频检测实验室与 EU 公告机构（Notified Body）核验知识库
 * 严格遵循 SinoDossier 客观中立原则：仅汇总官方公开核验入口、标准适用范围与防伪核验要点，
 * 不对任何第三方实验室作主观负面信用评价。
 */

export type LabCategory =
  | 'global_tic'
  | 'china_national'
  | 'shenzhen_export_lab'
  | 'eu_notified_body';

export interface TestingLabProfile {
  slug: string;
  name: string;
  shortName: string;
  aliases: string[];
  category: LabCategory;
  categoryLabel: string;
  headquarters: string;
  accreditationFramework: string[];
  typicalStandards: string[];
  officialVerifyUrl: string;
  officialVerifyLabel: string;
  secondaryPortalUrl?: string;
  secondaryPortalLabel?: string;
  overview: string;
  commonBuyerTraps: string[];
  verificationSteps: string[];
  amazonComplianceNote: string;
  faqs: { q: string; a: string }[];
}

export const LAB_CATEGORY_LABELS: Record<LabCategory, string> = {
  global_tic: 'Global TIC Network (China Labs)',
  china_national: 'China National / Listed Testing Group',
  shenzhen_export_lab: 'Shenzhen / PRD Export Compliance Lab',
  eu_notified_body: 'EU Notified Body (NANDO)',
};

export const TESTING_LABS: TestingLabProfile[] = [
  {
    slug: 'sgs-cstc-china',
    name: 'SGS-CSTC Standards Technical Services Co., Ltd.',
    shortName: 'SGS-CSTC China',
    aliases: ['SGS', 'SGS China', 'SGS-CSTC', 'SGS Shenzhen', 'SGS Shanghai', 'SGS Ningbo'],
    category: 'global_tic',
    categoryLabel: LAB_CATEGORY_LABELS.global_tic,
    headquarters: 'Shanghai / Shenzhen / Guangzhou / Ningbo (China)',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'CPSC Accepted', 'ILAC-MRA'],
    typicalStandards: ['RoHS / REACH', 'LFGB / FDA Food Contact', 'ASTM F963 / EN 71', 'CE LVD / EMC', 'UL / IEC Safety', 'UN38.3'],
    officialVerifyUrl: 'https://www.sgs.com/en/certified-clients-and-products',
    officialVerifyLabel: 'SGS Official Document & Certificate Verification',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Accredited Lab Portal',
    overview:
      'SGS-CSTC is one of the most widely recognized testing networks in China—and precisely because buyers trust the SGS logo, Photoshopped or date-altered SGS PDFs are among the most frequently forged documents in cross-border sourcing.',
    commonBuyerTraps: [
      'Recycled 3-year-old SGS RoHS/REACH material report where a supplier edited the issue date or swapped the applicant name in Adobe Acrobat.',
      'Genuine SGS report issued to an unrelated upstream raw-material factory rather than the contracting supplier on your Proforma Invoice.',
      'Fake QR code pointing to a lookalike domain (e.g., sgs-verify-cn[.]com) instead of an official sgs.com / sgsgroup.com.cn verification portal.',
    ],
    verificationSteps: [
      'Check the exact report number format (e.g., CANEC / SZXEC / SHAEC / NGBEC prefixes) and verify it directly through SGS official verification channels.',
      'Inspect the QR code destination URL before trusting a "VALID" badge—never rely on a screenshot sent by the supplier.',
      'Match the exact sample photo, model SKU, and applicant legal name against your contracting factory and commercial invoice.',
    ],
    amazonComplianceNote:
      'Amazon accepts genuine SGS ISO 17025 reports when the specific issuing branch holds active accreditation for the required standard (e.g., CPSC-accepted lab ID for children’s products).',
    faqs: [
      {
        q: 'How can I verify if an SGS China test report PDF is real or Photoshopped?',
        a: 'Never trust the PDF layout alone. Confirm the report serial number and verification code directly on official SGS portals (sgs.com / sgsgroup.com.cn) and verify that the applicant name, issue date, and sample photos match the exact record held by SGS.',
      },
      {
        q: 'Does an SGS RoHS material report prove my finished product is CE compliant?',
        a: 'No. A single material-level RoHS test report does not substitute for full finished-product CE EMC/LVD safety testing, an EU Declaration of Conformity, or EU GPSR traceability.',
      },
    ],
  },
  {
    slug: 'tuv-rheinland-china',
    name: 'TÜV Rheinland (China / Greater China · NB 0197)',
    shortName: 'TÜV Rheinland',
    aliases: ['TUV Rheinland', 'TÜV Rheinland', 'NB 0197', 'CE 0197', 'TUV-R', 'TUV Rheinland Shenzhen'],
    category: 'global_tic',
    categoryLabel: LAB_CATEGORY_LABELS.global_tic,
    headquarters: 'Shenzhen / Shanghai / Guangzhou / Hong Kong',
    accreditationFramework: ['EU Notified Body 0197', 'CNAS ISO/IEC 17025', 'OSHA NRTL', 'CBTL'],
    typicalStandards: ['CE MDR / IVDR', 'CE LVD / EMC / RED', 'GS Mark', 'UL / CSA Safety', 'IEC 62368-1', 'Photovoltaic / Solar Inverters'],
    officialVerifyUrl: 'https://www.certipedia.com/',
    officialVerifyLabel: 'TÜV Rheinland Certipedia Official Lookup',
    secondaryPortalUrl: 'https://webgate.ec.europa.eu/single-market-compliance-space/#/notified-bodies',
    secondaryPortalLabel: 'EU Commission NANDO (NB 0197)',
    overview:
      'TÜV Rheinland operates major accredited labs across China and serves as EU Notified Body 0197 (TÜV Rheinland LGA Products GmbH). Importers frequently encounter expired Certipedia IDs or "Certificate of Conformity" PDFs that do not cover the exact SKU being shipped.',
    commonBuyerTraps: [
      'Supplier sends a genuine TÜV Rheinland certificate belonging to a different power adapter or inverter model series than the SKU quoted on the PI.',
      'Certificate status is withdrawn, suspended, or expired in Certipedia, while the PDF still displays historical dates.',
      'Trading company borrows a factory’s TÜV Certipedia ID without a valid OEM/OBL co-licensing arrangement.',
    ],
    verificationSteps: [
      'Enter the 10-digit Certipedia ID or certificate number directly on certipedia.com to confirm active status and exact covered model numbers.',
      'Confirm the license holder matches your manufacturer or documented parent plant in China SAMR.',
      'For EU medical devices (CE 0197), verify scope under MDR/IVDR and check EU EUDAMED actor registration.',
    ],
    amazonComplianceNote:
      'Genuine active TÜV Rheinland test reports and NRTL/CE certificates carry high acceptance across Amazon US, EU, and UK safety reviews—provided the model number and holder match your listing.',
    faqs: [
      {
        q: 'Where do I verify a TÜV Rheinland certificate number from a Chinese factory?',
        a: 'Search the certificate number or ID directly on TÜV Rheinland’s official Certipedia database (certipedia.com) and confirm the status is Active and the exact model SKU is listed.',
      },
      {
        q: 'What does CE 0197 mean on a medical or electrical certificate?',
        a: '0197 is the 4-digit EU Notified Body identifier for TÜV Rheinland LGA Products GmbH. Always verify in EU NANDO and Certipedia that the certificate is valid for the applicable EU regulation.',
      },
    ],
  },
  {
    slug: 'tuv-sud-china',
    name: 'TÜV SÜD Certification and Testing (China · NB 0123)',
    shortName: 'TÜV SÜD China',
    aliases: ['TUV SUD', 'TÜV SÜD', 'NB 0123', 'CE 0123', 'TUV PS', 'TUV SUD Shenzhen'],
    category: 'global_tic',
    categoryLabel: LAB_CATEGORY_LABELS.global_tic,
    headquarters: 'Shanghai / Shenzhen / Guangzhou / Xiamen',
    accreditationFramework: ['EU Notified Body 0123', 'CNAS ISO/IEC 17025', 'OSHA NRTL', 'CPSC Accepted'],
    typicalStandards: ['EU MDR (NB 0123)', 'ISO 13485', 'CE LVD / EMC / RED', 'EN 71 / ASTM F963', 'IEC 60601 Medical', 'UN38.3'],
    officialVerifyUrl: 'https://www.tuvsud.com/en/services/product-certification/ps-cert',
    officialVerifyLabel: 'TÜV SÜD Certificate Finder',
    secondaryPortalUrl: 'https://webgate.ec.europa.eu/single-market-compliance-space/#/notified-bodies',
    secondaryPortalLabel: 'EU Commission NANDO (NB 0123)',
    overview:
      'TÜV SÜD Product Service GmbH (NB 0123) is a flagship EU medical device and consumer product certifier with extensive China laboratories. Because CE 0123 carries major commercial weight in medical and beauty-tech exports, forged or expired MDD-era PDFs are common.',
    commonBuyerTraps: [
      'Expired EU MDD (93/42/EEC) certificates presented as valid without verifying MDR transition eligibility or Notified Body confirmation letters.',
      'Altered PDF headers copying TÜV SÜD’s octagon logo onto unaccredited test summaries.',
      'Mismatch between the ISO 13485 certificate address and the actual manufacturing plant.',
    ],
    verificationSteps: [
      'Query the certificate number directly in TÜV SÜD’s official Certificate Finder (tuvsud.com) and confirm active validity.',
      'For medical devices citing CE 0123, verify whether the certificate is MDR-issued or under valid MDD transitional provisions.',
      'Cross-check the Chinese manufacturer’s address against SAMR/GSXT and EU EUDAMED.',
    ],
    amazonComplianceNote:
      'Widely accepted across Amazon US/EU/UK, EU customs, and medical distributors once authenticity, active validity, and SKU coverage are verified.',
    faqs: [
      {
        q: 'How do I check if a TÜV SÜD CE 0123 certificate is genuine?',
        a: 'Look up the exact certificate number in TÜV SÜD’s official PS-Cert online database and verify the holder name, manufacturing site, and expiration date match your supplier’s PDF.',
      },
    ],
  },
  {
    slug: 'intertek-china',
    name: 'Intertek Testing Services (China · ETL / SEMKO)',
    shortName: 'Intertek China',
    aliases: ['Intertek', 'ITS', 'ETL Listed', 'Intertek Shenzhen', 'Intertek Shanghai', 'Intertek Guangzhou'],
    category: 'global_tic',
    categoryLabel: LAB_CATEGORY_LABELS.global_tic,
    headquarters: 'Shanghai / Shenzhen / Guangzhou / Hangzhou',
    accreditationFramework: ['OSHA NRTL (ETL)', 'CNAS ISO/IEC 17025', 'CMA', 'CPSC Accepted'],
    typicalStandards: ['UL / ETL Safety (US/CA)', 'FCC / IC RF', 'ASTM F963 / CPSIA', 'CE LVD / EMC', 'FDA / LFGB Food Contact'],
    officialVerifyUrl: 'https://ramuk.intertekconnect.com/webclients/its/dlp/products.nsf/$$search',
    officialVerifyLabel: 'Intertek ETL Listed Mark Directory',
    secondaryPortalUrl: 'https://www.intertek.com/directories/',
    secondaryPortalLabel: 'Intertek Official Directories',
    overview:
      'Intertek operates major China labs and issues the OSHA-recognized ETL Listed mark—frequently used by Chinese appliance, lighting, and charger factories as an alternative to UL Listing for Amazon US compliance.',
    commonBuyerTraps: [
      'Supplier claims "ETL Certified" by showing a generic test report instead of an active ETL Listed Directory control number.',
      'Control number exists in the Intertek Directory, but belongs to a different factory or does not cover the quoted model number.',
      'PDF test report only tested a sub-component (like a power cord) rather than the finished appliance.',
    ],
    verificationSteps: [
      'Search the ETL Control Number (typically 7 digits) or applicant name in Intertek’s ETL Listed Mark Directory.',
      'Confirm the exact model number and UL/CSA standard (e.g., UL 1082, UL 62368-1) are explicitly listed.',
      'Verify that the listed manufacturer aligns with the contracting Chinese factory or authorized OEM.',
    ],
    amazonComplianceNote:
      'Active ETL listings and Intertek ISO 17025 reports are strongly recognized by Amazon US/CA safety teams, provided the control number and model match.',
    faqs: [
      {
        q: 'Is an Intertek test report the same as being ETL Listed?',
        a: 'No. One-time testing without ongoing factory follow-up inspection does not grant ETL Listing rights. Always confirm the 7-digit Control Number in the official Intertek ETL Directory.',
      },
    ],
  },
  {
    slug: 'bureau-veritas-china',
    name: 'Bureau Veritas Consumer Products Services (China)',
    shortName: 'Bureau Veritas',
    aliases: ['BV', 'Bureau Veritas', 'BV CPS', 'Bureau Veritas Shenzhen', 'Bureau Veritas Shanghai'],
    category: 'global_tic',
    categoryLabel: LAB_CATEGORY_LABELS.global_tic,
    headquarters: 'Shanghai / Shenzhen / Dongguan / Ningbo',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'CPSC Accepted', 'FCC Accredited'],
    typicalStandards: ['CPSIA / ASTM F963', 'EN 71 Toys', 'CE EMC / RED', 'FCC RF / SAR', 'Textiles / Apparel / Hardlines', 'Social Compliance Audits'],
    officialVerifyUrl: 'https://www.bureauveritas.com/',
    officialVerifyLabel: 'Bureau Veritas Official Portal',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'Bureau Veritas (BV) is a major global testing and inspection group heavily used by US/EU retail chains and Amazon brands for toys, apparel, hardlines, and RF electronics.',
    commonBuyerTraps: [
      'Supplier presents an outdated BV factory audit summary or another buyer’s redacted test report.',
      'Report covers a different SKU colorway/material batch than the production run being shipped.',
    ],
    verificationSteps: [
      'Verify the BV report number and issue date directly through Bureau Veritas client verification channels.',
      'For children’s products, confirm the issuing BV China branch appears on the US CPSC-Accepted Testing Laboratories list for the cited ASTM/CPSIA rules.',
    ],
    amazonComplianceNote:
      'High acceptance across Amazon, Walmart, and Target compliance portals when report authenticity and exact SKU match are confirmed.',
    faqs: [
      {
        q: 'How do I check if a Bureau Veritas China lab is CPSC-accepted for toys?',
        a: 'Search the exact BV China branch name on cpsc.gov’s CPSC-Accepted Testing Laboratories database and verify the specific ASTM F963 / lead / phthalate test scopes.',
      },
    ],
  },
  {
    slug: 'ul-solutions-china',
    name: 'UL Solutions / UL-CCIC Company Limited (China)',
    shortName: 'UL Solutions China',
    aliases: ['UL', 'UL-CCIC', 'UL Solutions', 'UL Suzhou', 'UL Guangzhou', 'UL Shenzhen', 'UL LLC'],
    category: 'global_tic',
    categoryLabel: LAB_CATEGORY_LABELS.global_tic,
    headquarters: 'Suzhou / Guangzhou / Shenzhen / Shanghai',
    accreditationFramework: ['OSHA NRTL', 'CNAS ISO/IEC 17025', 'CBTL', 'ILAC-MRA'],
    typicalStandards: ['UL 2054 / UL 2056 Power Banks', 'UL 2272 / UL 2849 E-Mobility', 'UL 62368-1 IT/AV', 'UL 1642 Lithium Cells', 'UL 94 Plastics'],
    officialVerifyUrl: 'https://productiq.ulprospector.com/',
    officialVerifyLabel: 'UL Product iQ Official Certification Lookup',
    overview:
      'UL Solutions (and its China joint venture UL-CCIC) is the benchmark authority for US electrical and lithium-battery safety. Amazon strictly enforces UL test reports for chargers, power banks, e-bikes, and battery-powered electronics—leading to widespread confusion between "UL Listed" and "tested to UL standard by a third-party lab."',
    commonBuyerTraps: [
      'Factory claims "UL Certified" while only holding a UL File Number (E-number) for a bare lithium cell or internal plastic resin, not the finished consumer device.',
      'Photoshopped UL Certificate of Compliance with an E-number belonging to a completely different company in UL Product iQ.',
      'Confusion between UL Listing (Product iQ) vs. an ISO 17025 test report conducted to a UL standard.',
    ],
    verificationSteps: [
      'Look up the UL File Number (e.g., E123456 / MH12345) directly in UL Product iQ (productiq.ulprospector.com).',
      'Check the CCN (Category Control Number) to verify whether the listing covers the finished product or only a raw component.',
      'Match the applicant legal name and Chinese factory location against your supplier’s SAMR record.',
    ],
    amazonComplianceNote:
      'For high-risk categories (power banks, button batteries, e-bikes, heaters), Amazon requires either verifiable UL/NRTL certification or an ISO 17025 accredited test report covering the exact UL standard.',
    faqs: [
      {
        q: 'My Chinese supplier gave me a UL E-number—does that mean the finished product is UL Listed?',
        a: 'Not automatically. Many factories share the UL E-number of an internal wire, PCB, or battery cell. Check the CCN category in UL Product iQ to confirm whether the finished product itself is listed.',
      },
    ],
  },
  {
    slug: 'dekra-china',
    name: 'DEKRA Testing and Certification (China · NB 0344)',
    shortName: 'DEKRA China',
    aliases: ['DEKRA', 'DEKRA Certification', 'NB 0344', 'DEKRA Shanghai', 'DEKRA Guangzhou', 'DEKRA Suzhou'],
    category: 'global_tic',
    categoryLabel: LAB_CATEGORY_LABELS.global_tic,
    headquarters: 'Shanghai / Guangzhou / Suzhou / Shenzhen',
    accreditationFramework: ['EU Notified Body 0344', 'CNAS ISO/IEC 17025', 'CBTL', 'FCC Recognized'],
    typicalStandards: ['EU MDR (NB 0344)', 'CE EMC / LVD / RED', 'Automotive EMC', 'Lighting & EV Chargers', 'ENEC / KEMA-KEUR'],
    officialVerifyUrl: 'https://www.dekra-product-safety.com/en/certified-organizations-and-products',
    officialVerifyLabel: 'DEKRA Certified Products Database',
    secondaryPortalUrl: 'https://webgate.ec.europa.eu/single-market-compliance-space/#/notified-bodies',
    secondaryPortalLabel: 'EU Commission NANDO (NB 0344)',
    overview:
      'DEKRA operates major testing hubs across China for medical devices, EV chargers, lighting, and wireless products, and is designated as EU Notified Body 0344 (DEKRA Certification B.V.).',
    commonBuyerTraps: [
      'Expired legacy MDD certificates or KEMA-KEUR marks copied from an older generation SKU.',
      'Misrepresenting a voluntary DEKRA test summary as a full EU Notified Body Type Examination certificate.',
    ],
    verificationSteps: [
      'Verify the certificate number in DEKRA’s online certified products/organizations portal.',
      'Confirm the scope, standard edition, and legal manufacturer address match your purchase order.',
    ],
    amazonComplianceNote:
      'Strong EU/UK and Amazon compliance acceptance once active status and model matching are confirmed.',
    faqs: [
      {
        q: 'How do I confirm a DEKRA NB 0344 certificate is active?',
        a: 'Query the certificate number on DEKRA’s official certification database and verify NB 0344’s active designation for the directive in EU NANDO.',
      },
    ],
  },
  {
    slug: 'eurofins-china',
    name: 'Eurofins Product Testing (China)',
    shortName: 'Eurofins China',
    aliases: ['Eurofins', 'Eurofins Shenzhen', 'Eurofins Shanghai', 'Eurofins Hangzhou', 'Eurofins MTS'],
    category: 'global_tic',
    categoryLabel: LAB_CATEGORY_LABELS.global_tic,
    headquarters: 'Shanghai / Shenzhen / Hangzhou / Suzhou',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'CPSC Accepted', 'ILAC-MRA'],
    typicalStandards: ['LFGB / FDA Food Contact', 'REACH / RoHS / PFAS', 'ASTM F963 / EN 71', 'Cosmetics / Microbial Testing', 'CE EMC / Safety'],
    officialVerifyUrl: 'https://www.eurofins.com/',
    officialVerifyLabel: 'Eurofins Official Portal',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'Eurofins is a major global laboratory network widely used by EU/US importers for food-contact testing (LFGB/FDA), cosmetics, toys, and chemical compliance.',
    commonBuyerTraps: [
      'Food-contact report tests only bare stainless steel while omitting coated linings, silicone gaskets, or plastic lids.',
      'Supplier forwards an outdated Eurofins chemical report from a prior material vendor.',
    ],
    verificationSteps: [
      'Verify report authenticity directly with the issuing Eurofins China laboratory branch.',
      'Review the bill of tested components to ensure all food-contact or skin-contact materials on your SKU were tested.',
    ],
    amazonComplianceNote:
      'Widely accepted for Amazon US/EU food-contact, toy, and chemical compliance audits when authenticity and material coverage are complete.',
    faqs: [
      {
        q: 'Why do Amazon EU compliance teams reject genuine-looking LFGB reports?',
        a: 'Even when a lab is accredited, reports are rejected if they only test one material component (e.g., steel body) while missing silicone seals, paint coatings, or plastic spouts that contact food.',
      },
    ],
  },
  {
    slug: 'cti-centre-testing',
    name: 'CTI Centre Testing International Group Co., Ltd. (华测检测)',
    shortName: 'CTI (华测检测)',
    aliases: ['CTI', 'Centre Testing International', 'CTI Shenzhen', 'CTI Suzhou', '华测检测'],
    category: 'china_national',
    categoryLabel: LAB_CATEGORY_LABELS.china_national,
    headquarters: 'Shenzhen (Listed: 300012.SZ · Nationwide China Labs)',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'CPSC Accepted', 'FCC Accredited', 'CBTL'],
    typicalStandards: ['RoHS / REACH', 'CPSIA / ASTM F963 / EN 71', 'FCC / CE EMC & LVD', 'UN38.3 / MSDS', 'FDA / LFGB Food Contact', 'UL Safety Standards'],
    officialVerifyUrl: 'https://www.cti-cert.com/',
    officialVerifyLabel: 'CTI Official Report Verification Portal',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Accredited Lab Portal',
    overview:
      'CTI (Centre Testing International) is China’s largest publicly listed private TIC group (SZSE: 300012), with dozens of CNAS-accredited laboratories nationwide. Because CTI reports are heavily used across Amazon FBA categories, forged CTI PDFs and edited report dates appear frequently in supplier quotes.',
    commonBuyerTraps: [
      'Altered PDF dates or model numbers on an older CTI report—which immediately fail when checked against CTI’s official online verification code.',
      'Wrong branch scope: confirming that the specific CTI subsidiary on the report header holds active CNAS/CPSC scope for your exact standard.',
    ],
    verificationSteps: [
      'Verify the report number and verification code directly on cti-cert.com (avoid clicking unverified links embedded in a PDF).',
      'Confirm the issuing CTI branch’s CNAS L-number and CPSC lab ID (for US children’s products).',
      'Cross-check the applicant entity against your Proforma Invoice and Chinese SAMR record.',
    ],
    amazonComplianceNote:
      'Genuine CTI reports from appropriately accredited branches are widely accepted by Amazon US/EU/UK compliance teams.',
    faqs: [
      {
        q: 'Is CTI (Centre Testing International) accepted by Amazon for CPC and UL/CE reports?',
        a: 'Yes, CTI operates numerous CNAS ISO 17025 and CPSC-accepted labs across China. However, you must verify the specific report serial number on CTI’s official site and confirm the exact issuing branch covers your required standard.',
      },
    ],
  },
  {
    slug: 'cvc-vkan-china',
    name: 'CVC Testing Technology Co., Ltd. (威凯检测 · Vkan)',
    shortName: 'CVC / Vkan (威凯)',
    aliases: ['CVC', 'Vkan', 'CVC Testing', '威凯检测', 'CVC Guangzhou'],
    category: 'china_national',
    categoryLabel: LAB_CATEGORY_LABELS.china_national,
    headquarters: 'Guangzhou, Guangdong',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'CBTL', 'CCC Designated Lab'],
    typicalStandards: ['Home Appliances (IEC 60335 / UL)', 'Lithium Batteries (UN38.3 / IEC 62133)', 'CCC China Compulsory', 'CE LVD / EMC', 'Photovoltaic & Energy Storage'],
    officialVerifyUrl: 'https://www.cvc.org.cn/',
    officialVerifyLabel: 'CVC Official Verification Portal',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'CVC (Vkan) is a major state-backed Chinese electrical appliance, battery, and energy-storage testing authority based in Guangzhou, serving as an IECEE CBTL and China CCC designated laboratory.',
    commonBuyerTraps: [
      'Supplier shares a China domestic CCC/GB report from CVC and represents it as sufficient for US UL or EU CE electrical compliance without corresponding IEC/UL/EN test coverage.',
      'Battery cell test report substituted for a finished battery pack report.',
    ],
    verificationSteps: [
      'Confirm report authenticity via CVC’s official verification portal (cvc.org.cn).',
      'Verify the tested standards are destination-market standards (UL/EN/IEC/UN38.3), not solely domestic Chinese GB standards.',
    ],
    amazonComplianceNote:
      'Strong credibility for appliances, batteries, and CB-scheme testing when the report cites the required destination-market standard.',
    faqs: [
      {
        q: 'Can I use a Chinese GB/CCC report from CVC for Amazon US or EU?',
        a: 'No. Amazon US/EU requires test reports written to applicable US (UL/FCC/ASTM) or EU (EN/IEC) standards, even if the issuing Chinese lab is highly reputable.',
      },
    ],
  },
  {
    slug: 'ccic-china',
    name: 'CCIC — China Certification & Inspection Group (中检集团)',
    shortName: 'CCIC (中检)',
    aliases: ['CCIC', 'China Certification & Inspection', '中检集团', 'CCIC Shenzhen', 'CCIC Ningbo'],
    category: 'china_national',
    categoryLabel: LAB_CATEGORY_LABELS.china_national,
    headquarters: 'Beijing (Nationwide & Overseas Branches)',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'CNCA Approved', 'ISO 17020 Inspection'],
    typicalStandards: ['Pre-Shipment Inspection (PSI)', 'Certificate of Origin / Conformity', 'Food & Consumer Testing', 'Electrical Safety (via UL-CCIC)'],
    officialVerifyUrl: 'https://www.ccic.com/',
    officialVerifyLabel: 'CCIC Official Portal',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'CCIC is China’s flagship state-owned inspection and certification group. Importers encounter CCIC in both pre-shipment inspection certificates and laboratory testing (including its UL-CCIC joint venture).',
    commonBuyerTraps: [
      'Confusing a CCIC pre-shipment quantity inspection certificate with a regulated EU/US product safety lab test report.',
      'Unverified third-party agencies using "CCIC-style" acronyms in English PDFs.',
    ],
    verificationSteps: [
      'Verify the exact branch name, report number, and QR validation on ccic.com.',
      'Confirm whether the document is an inspection record (ISO 17020) or an accredited lab test report (ISO 17025).',
    ],
    amazonComplianceNote:
      'Ensure you distinguish inspection certificates from laboratory test reports when submitting compliance documentation to Amazon.',
    faqs: [
      {
        q: 'Does a CCIC inspection certificate satisfy Amazon product safety testing?',
        a: 'No. Pre-shipment inspection verifies cargo quantity/visual quality, whereas Amazon safety compliance requires ISO 17025 laboratory test reports to specific safety standards.',
      },
    ],
  },
  {
    slug: 'cqc-china',
    name: 'CQC — China Quality Certification Centre (中国质量认证中心)',
    shortName: 'CQC (中国质量认证中心)',
    aliases: ['CQC', 'China Quality Certification Centre', 'CCC Certificate', '中国质量认证中心'],
    category: 'china_national',
    categoryLabel: LAB_CATEGORY_LABELS.china_national,
    headquarters: 'Beijing (Nationwide China)',
    accreditationFramework: ['CNCA Designated', 'IECEE NCB (CB Scheme)', 'CCC Certification Body'],
    typicalStandards: ['China CCC Compulsory', 'CQC Voluntary Safety Mark', 'IECEE CB Test Certificates', 'ISO 9001 / ISO 14001'],
    officialVerifyUrl: 'https://www.cqc.com.cn/',
    officialVerifyLabel: 'CQC Official Certificate Query',
    secondaryPortalUrl: 'https://cx.cnca.cn/',
    secondaryPortalLabel: 'China CNCA National Certification Portal',
    overview:
      'CQC is China’s primary national certification body for CCC (China Compulsory Certification), ISO management systems, and IECEE CB certificates. Checking a supplier’s CCC/ISO 9001 certificate on CNCA/CQC is also one of the fastest ways to verify whether a Chinese company is an actual manufacturing plant rather than a trading broker.',
    commonBuyerTraps: [
      'Supplier edits the applicant name on an ISO 9001 or CCC PDF—which is instantly exposed on China’s official CNCA portal (cx.cnca.cn).',
      'Presenting a domestic CCC certificate as proof of US UL or EU CE compliance.',
    ],
    verificationSteps: [
      'Search the certificate number on both cqc.com.cn and China’s official CNCA database (cx.cnca.cn).',
      'Compare the listed "Production Enterprise (生产企业)" address against the contracting entity on your Proforma Invoice—this reveals OEM outsourcing immediately.',
    ],
    amazonComplianceNote:
      'CQC CB certificates can support international conversions, while domestic CCC/ISO 9001 certificates are powerful factory-authenticity proof (not substitutes for US/EU product safety reports).',
    faqs: [
      {
        q: 'How does checking a CQC / CCC certificate help detect a trading company?',
        a: 'Official CNCA/CQC records list both the Certificate Holder and the actual Production Enterprise (manufacturing site). If the production site belongs to an unrelated third-party factory, your supplier is likely outsourcing or brokering.',
      },
    ],
  },
  {
    slug: 'pony-testing-china',
    name: 'Pony Testing International Group (谱尼测试)',
    shortName: 'Pony Testing (谱尼)',
    aliases: ['Pony', 'Pony Testing', 'PONY', '谱尼测试', 'Pony Shenzhen', 'Pony Beijing'],
    category: 'china_national',
    categoryLabel: LAB_CATEGORY_LABELS.china_national,
    headquarters: 'Beijing (Listed: 300887.SZ · Nationwide China)',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'CPSC Accepted', 'UN38.3 / Air-Sea Transport'],
    typicalStandards: ['UN38.3 & MSDS Lithium Batteries', 'RoHS / REACH', 'Food Contact (FDA/LFGB)', 'Cosmetics & Medical', 'CPSIA / ASTM F963'],
    officialVerifyUrl: 'https://www.ponytest.com/',
    officialVerifyLabel: 'Pony Testing Official Report Query',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'Pony Testing (SZSE: 300887) is a major listed Chinese laboratory group especially ubiquitous in lithium-battery UN38.3 reports, air/sea transport appraisals, RoHS/REACH, and food/cosmetic testing.',
    commonBuyerTraps: [
      'UN38.3 air/sea transport identification reports are only valid for the calendar year issued—expired prior-year PDFs get cargo rejected by airlines and Amazon FBA Hazmat.',
      'Cell-level Pony UN38.3 report submitted for a multi-cell finished battery pack.',
    ],
    verificationSteps: [
      'Verify the report number and anti-counterfeit code directly on ponytest.com.',
      'Check the rated capacity (mAh / Wh), battery model, and calendar-year validity for transport reports.',
    ],
    amazonComplianceNote:
      'Commonly accepted for Amazon Hazmat (UN38.3 / SDS) and chemical/toy testing when verified genuine and matched to the exact battery pack model.',
    faqs: [
      {
        q: 'Why did Amazon FBA Hazmat reject my supplier’s Pony UN38.3 summary?',
        a: 'Common reasons include mismatched Wh rating or model number versus the product label, submitting a bare-cell UN38.3 instead of a pack-level report, or missing the required UN38.3 Test Summary format.',
      },
    ],
  },
  {
    slug: 'grgtest-china',
    name: 'GRG Metrology & Test Group Co., Ltd. (广电计量)',
    shortName: 'GRGTest (广电计量)',
    aliases: ['GRGTest', 'GRG Metrology', '广电计量', 'GRGT'],
    category: 'china_national',
    categoryLabel: LAB_CATEGORY_LABELS.china_national,
    headquarters: 'Guangzhou (Listed: 002967.SZ · Nationwide China)',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'FCC Accredited', 'Automotive / Aerospace EMC'],
    typicalStandards: ['EMC / Reliability / Environmental', 'FCC / CE RF & EMC', 'Automotive Electronics', 'Medical Device EMC (IEC 60601-1-2)', 'Food & Chemical'],
    officialVerifyUrl: 'https://www.grgtest.com/',
    officialVerifyLabel: 'GRGTest Official Verification Portal',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'GRG Metrology & Test (SZSE: 002967) is a large state-backed Chinese listed testing group known for EMC, reliability, medical-device electromagnetic compatibility, and industrial electronics testing.',
    commonBuyerTraps: [
      'Internal reliability or environmental test report mischaracterized as a full FCC/CE regulatory compliance report.',
      'Branch CNAS scope verification needed for specific US/EU safety standards.',
    ],
    verificationSteps: [
      'Verify report serial number on grgtest.com and confirm the issuing branch’s active CNAS L-number scope.',
      'Match applicant legal name and device model against your commercial invoice.',
    ],
    amazonComplianceNote:
      'Reputable accredited lab when the report covers the exact destination-market compliance standard required by Amazon or regulators.',
    faqs: [
      {
        q: 'How do I check if a GRGTest branch is CNAS accredited for my specific standard?',
        a: 'Look up the CNAS L-code shown on the report cover in China’s official CNAS portal (las.cnas.org.cn) and inspect the accredited standards schedule.',
      },
    ],
  },
  {
    slug: 'dgm-china-battery',
    name: 'DGM China — Dangerous Goods Management (迪捷姆中国)',
    shortName: 'DGM China (锂电鉴定)',
    aliases: ['DGM', 'DGM China', 'DGM Shenzhen', 'DGM Shanghai', 'DGM Beijing', 'UN38.3 DGM'],
    category: 'china_national',
    categoryLabel: LAB_CATEGORY_LABELS.china_national,
    headquarters: 'Beijing / Shanghai / Shenzhen / Guangzhou',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'IATA / CAAC Recognized Appraisal'],
    typicalStandards: ['UN38.3 Lithium Battery Testing', 'Air & Sea Transport Identification Reports', 'MSDS / SDS (GHS)', '1.2m Drop Test'],
    officialVerifyUrl: 'https://www.dgmchina.com.cn/',
    officialVerifyLabel: 'DGM China Official Report Verification',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'DGM China is one of the most widely recognized dangerous-goods and lithium-battery transport appraisal authorities for cargo departing Chinese airports and seaports.',
    commonBuyerTraps: [
      'Supplier forwards a prior-year DGM air-transport appraisal—freight forwarders and airlines reject expired calendar-year DGM reports at the airport.',
      'Edited product photo or battery weight/Wh specs inside a DGM PDF.',
    ],
    verificationSteps: [
      'Verify the DGM report ID and QR code directly on dgmchina.com.cn.',
      'Confirm the battery model, Watt-hour (Wh) rating, and UN38.3 test summary match your exact shipment.',
    ],
    amazonComplianceNote:
      'Essential for smooth lithium-battery air/sea freight clearance and Amazon FBA Dangerous Goods review when paired with a valid UN38.3 Test Summary and 16-section SDS.',
    faqs: [
      {
        q: 'How long is a DGM China lithium-battery air transport report valid?',
        a: 'Chinese air/sea transport identification reports are generally valid for the calendar year of issuance and must be renewed each year under updated IATA DGR rules.',
      },
    ],
  },
  {
    slug: 'emtek-shenzhen',
    name: 'EMTEK (Shenzhen) Co., Ltd. (信测标准)',
    shortName: 'EMTEK Shenzhen (信测)',
    aliases: ['EMTEK', 'EMTEK Shenzhen', 'EMTEK Dongguan', '信测标准', 'CNAS L2291'],
    category: 'shenzhen_export_lab',
    categoryLabel: LAB_CATEGORY_LABELS.shenzhen_export_lab,
    headquarters: 'Shenzhen, Guangdong (Listed: 300938.SZ)',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'FCC Accredited', 'CPSC Accepted', 'CBTL'],
    typicalStandards: ['FCC ID / SDoC', 'CE EMC / LVD / RED', 'UL / IEC 62368-1', 'RoHS / REACH', 'UN38.3', 'ASTM F963 / EN 71'],
    officialVerifyUrl: 'https://www.emtek.com.cn/',
    officialVerifyLabel: 'EMTEK Official Report Query',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Accredited Lab Portal',
    overview:
      'EMTEK (SZSE: 300938) is a publicly listed Shenzhen testing laboratory widely used by Pearl River Delta electronics, lighting, and consumer-goods exporters for FCC, CE, and UL-standard safety reports.',
    commonBuyerTraps: [
      'Supplier sends a 1-page "Certificate of Verification (VoC)" cover sheet without the full underlying multi-page test report and test photos.',
      'FCC ID test report belongs to an older Bluetooth/Wi-Fi module revision rather than the finished SKU.',
    ],
    verificationSteps: [
      'Request the complete multi-page test report (not just a 1-page cover certificate) and authenticate the report serial on emtek.com.cn.',
      'Cross-check the CNAS accreditation schedule on las.cnas.org.cn for the exact UL/EN/IEC standard cited.',
      'Verify any cited FCC ID directly in the US FCC OET EAS database.',
    ],
    amazonComplianceNote:
      'Amazon compliance review depends on verifying both report authenticity and that the issuing branch holds active ISO 17025 / FCC / CPSC scope for the exact required standard.',
    faqs: [
      {
        q: 'Why is a 1-page CE "Verification of Conformity" from a Shenzhen lab not enough for Amazon?',
        a: 'Amazon compliance teams routinely demand the complete ISO 17025 test report (including lab accreditation number, sample photos, and measured test data) plus a properly signed manufacturer EU Declaration of Conformity.',
      },
    ],
  },
  {
    slug: 'shenzhen-lcs-compliance',
    name: 'Shenzhen LCS Compliance Testing Laboratory Ltd. (立讯检测)',
    shortName: 'Shenzhen LCS (立讯检测)',
    aliases: ['LCS', 'Shenzhen LCS', 'LCS Compliance', '立讯检测'],
    category: 'shenzhen_export_lab',
    categoryLabel: LAB_CATEGORY_LABELS.shenzhen_export_lab,
    headquarters: 'Shenzhen, Guangdong',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'FCC Accredited', 'CPSC Accepted'],
    typicalStandards: ['FCC ID / SDoC (RF/Wireless)', 'CE EMC / RED / LVD', 'UL 62368-1 / UL 2054 Reports', 'RoHS / REACH', 'UN38.3'],
    officialVerifyUrl: 'https://www.lcs-cert.com/',
    officialVerifyLabel: 'LCS Official Report Verification',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'Shenzhen LCS is one of the highest-volume export compliance labs appearing on Amazon FBA wireless electronics, chargers, LED lighting, and consumer-tech test reports from Guangdong factories.',
    commonBuyerTraps: [
      'Supplier provides an LCS "Certificate of Conformity" summary page without the full test report or without matching model/applicant names.',
      'Reusing an older report after changing the power supply PCB, battery cell, or wireless chipset.',
      'Always verify whether a specific lab holds active FCC recognition and CNAS scope at the time of testing—accreditation statuses can change.',
    ],
    verificationSteps: [
      'Authenticate the exact LCS report number directly via lcs-cert.com and confirm it matches the PDF applicant, model, and issue date.',
      'Check active CNAS ISO 17025 scope on las.cnas.org.cn and FCC OET accredited test firm status for RF reports.',
      'Confirm the report applicant matches your contracting factory or verified parent plant.',
    ],
    amazonComplianceNote:
      'Always verify live lab accreditation status (CNAS / FCC / CPSC) and exact standard coverage before shipping inventory to Amazon FBA.',
    faqs: [
      {
        q: 'How do I check if a Shenzhen LCS FCC or UL test report is valid for Amazon?',
        a: 'Confirm three items: (1) the report serial is authentic on LCS’s official portal, (2) the lab’s active CNAS/FCC/CPSC scope covers your exact standard as of the test date, and (3) the product photos and applicant match your actual SKU and supplier.',
      },
    ],
  },
  {
    slug: 'shenzhen-bctc-testing',
    name: 'Shenzhen BCTC Testing Co., Ltd. (倍测检测)',
    shortName: 'Shenzhen BCTC (倍测)',
    aliases: ['BCTC', 'Shenzhen BCTC', '倍测检测'],
    category: 'shenzhen_export_lab',
    categoryLabel: LAB_CATEGORY_LABELS.shenzhen_export_lab,
    headquarters: 'Shenzhen, Guangdong',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'FCC Recognized Test Firm', 'CPSC Accepted'],
    typicalStandards: ['FCC Part 15 / Wireless', 'CE EMC / RED / LVD', 'UL Safety Reports', 'CPSIA / ASTM F963', 'RoHS / REACH'],
    officialVerifyUrl: 'https://www.bctc-lab.com/',
    officialVerifyLabel: 'BCTC Official Report Query',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'Shenzhen BCTC frequently appears on test reports submitted by Shenzhen and Dongguan consumer-electronics, smart-home, and Amazon FBA suppliers.',
    commonBuyerTraps: [
      'Suppliers forwarding a generic 1-page CE attestation instead of the full accredited test report.',
      'Borrowed reports where the tested sample photo visibly differs from the product you are buying.',
      'Not checking whether the exact UL/EN/ASTM standard on the report falls inside the lab’s active CNAS or CPSC scope.',
    ],
    verificationSteps: [
      'Verify the report number directly through BCTC’s official website and check the QR code URL.',
      'Cross-verify active CNAS ISO 17025 and CPSC/FCC scope in official government portals.',
      'Verify the applicant company against Chinese SAMR records and your Proforma Invoice.',
    ],
    amazonComplianceNote:
      'Do not rely on a 1-page certificate—ensure you hold the full verifiable test report and confirm live accreditation scope for your exact Amazon category.',
    faqs: [
      {
        q: 'What should I check first on a BCTC test report PDF from an Alibaba supplier?',
        a: 'Check the report serial on BCTC’s official portal, inspect the internal/external sample photos against your actual product, and verify the lab’s active CNAS/CPSC/FCC scope for the cited standard.',
      },
    ],
  },
  {
    slug: 'shenzhen-agc-attestation',
    name: 'Attestation of Global Compliance (Shenzhen) Co., Ltd. (AGC · 鑫宇环)',
    shortName: 'AGC Shenzhen (鑫宇环)',
    aliases: ['AGC', 'Attestation of Global Compliance', 'AGC Shenzhen', '鑫宇环'],
    category: 'shenzhen_export_lab',
    categoryLabel: LAB_CATEGORY_LABELS.shenzhen_export_lab,
    headquarters: 'Shenzhen, Guangdong',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'CPSC Accepted', 'FCC Accredited'],
    typicalStandards: ['FCC RF / EMC', 'CE RED / EMC / LVD', 'ASTM F963 / EN 71 / CPSIA', 'RoHS / REACH', 'Battery Safety & UN38.3'],
    officialVerifyUrl: 'https://www.agc-cert.com/',
    officialVerifyLabel: 'AGC Official Report Verification',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'AGC (Attestation of Global Compliance) is a well-known Shenzhen testing laboratory regularly seen on wireless electronics, toy, and chemical compliance reports for US and EU importers.',
    commonBuyerTraps: [
      'Outdated test standards (e.g., citing superseded EN or ASTM editions that Amazon no longer accepts).',
      'Applicant mismatch when a trading broker reuses an OEM factory’s AGC report without authorization.',
    ],
    verificationSteps: [
      'Confirm report authenticity via agc-cert.com using the report number and verification code.',
      'Verify the cited standard edition is current and covered by the lab’s active CNAS/CPSC/FCC scope.',
    ],
    amazonComplianceNote:
      'Verify current standard edition (e.g., ASTM F963-23 for US toys) and exact applicant/SKU alignment prior to Amazon submission.',
    faqs: [
      {
        q: 'Why would a genuine Shenzhen lab report still fail Amazon compliance review?',
        a: 'Common causes include citing an outdated standard version, missing required product tracking-label photos, mismatched brand/model numbers, or an applicant entity unconnected to the seller’s supply chain.',
      },
    ],
  },
  {
    slug: 'shenzhen-sts-test',
    name: 'Shenzhen STS Test Services Co., Ltd. (德普华检测)',
    shortName: 'Shenzhen STS (德普华)',
    aliases: ['STS', 'Shenzhen STS', 'STS Test Services', '德普华'],
    category: 'shenzhen_export_lab',
    categoryLabel: LAB_CATEGORY_LABELS.shenzhen_export_lab,
    headquarters: 'Shenzhen, Guangdong',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'FCC Recognized'],
    typicalStandards: ['FCC Part 15 / RF', 'CE EMC / RED / LVD', 'UL / IEC Safety Reports', 'RoHS / Battery Reports'],
    officialVerifyUrl: 'https://www.stsapp.com/',
    officialVerifyLabel: 'STS Official Report Query',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'Shenzhen STS Test Services frequently appears on Bluetooth, Wi-Fi, charger, and consumer-electronics compliance PDFs provided by Guangdong suppliers.',
    commonBuyerTraps: [
      'Relying solely on a 1-page CE or FCC SDoC summary sheet without verifying the complete multi-page report.',
      'Failing to confirm live accreditation status on official CNAS and FCC OET test-firm registries.',
    ],
    verificationSteps: [
      'Authenticate the report serial number directly on STS’s official portal.',
      'Check live CNAS ISO 17025 scope on las.cnas.org.cn and FCC OET test firm status for RF filings.',
      'Cross-check FCC ID grantee records directly on apps.fcc.gov.',
    ],
    amazonComplianceNote:
      'Always verify live accreditation scope and cross-check FCC grants directly in the US FCC EAS database before importing RF electronics.',
    faqs: [
      {
        q: 'Does an FCC test report from a Chinese lab replace an FCC ID grant?',
        a: 'For intentional radiators (Bluetooth, Wi-Fi, 2.4GHz), a test report alone is not enough—the device must have an active FCC ID grant searchable in the official FCC OET EAS database.',
      },
    ],
  },
  {
    slug: 'shenzhen-anbotek',
    name: 'Shenzhen Anbotek Compliance Laboratory Limited (安博检测)',
    shortName: 'Anbotek Shenzhen (安博)',
    aliases: ['Anbotek', 'Shenzhen Anbotek', '安博检测'],
    category: 'shenzhen_export_lab',
    categoryLabel: LAB_CATEGORY_LABELS.shenzhen_export_lab,
    headquarters: 'Shenzhen, Guangdong',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'FCC Accredited', 'CPSC Accepted'],
    typicalStandards: ['FCC ID / SDoC', 'CE RED / EMC / LVD', 'Battery UN38.3 / IEC 62133', 'UL Safety Reports', 'CPSIA / EN 71'],
    officialVerifyUrl: 'https://www.anbotek.com/',
    officialVerifyLabel: 'Anbotek Official Report Verification',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'Anbotek is a widely used Shenzhen compliance testing laboratory covering wireless electronics, batteries, chargers, and consumer goods exported to North America and Europe.',
    commonBuyerTraps: [
      'Suppliers editing model lists on an older Anbotek report to add untested variants.',
      'Confusing a voluntary 1-page attestation with a full accredited test report.',
    ],
    verificationSteps: [
      'Verify report authenticity and exact covered models via anbotek.com.',
      'Check active CNAS ISO 17025 and CPSC/FCC scope for the cited standard.',
    ],
    amazonComplianceNote:
      'Confirm exact model match, live accreditation scope, and report serial authenticity before submitting to Amazon compliance portals.',
    faqs: [
      {
        q: 'Can a factory add my new model number to an existing test report without retesting?',
        a: 'Only through an official lab-issued series-model evaluation or update letter documented by the accredited lab—never via manual PDF editing by the supplier.',
      },
    ],
  },
  {
    slug: 'shenzhen-nct-testing',
    name: 'Shenzhen NCT Testing Technology Co., Ltd. (诺测检测)',
    shortName: 'Shenzhen NCT (诺测)',
    aliases: ['NCT', 'Shenzhen NCT', 'NCT Testing', '诺测检测'],
    category: 'shenzhen_export_lab',
    categoryLabel: LAB_CATEGORY_LABELS.shenzhen_export_lab,
    headquarters: 'Shenzhen, Guangdong',
    accreditationFramework: ['CNAS ISO/IEC 17025', 'CMA', 'FCC Recognized'],
    typicalStandards: ['FCC RF / EMC', 'CE EMC / LVD / RED', 'UL Safety Reports', 'RoHS / Battery Testing'],
    officialVerifyUrl: 'https://www.ncttesting.cn/',
    officialVerifyLabel: 'NCT Official Report Verification',
    secondaryPortalUrl: 'https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp',
    secondaryPortalLabel: 'China CNAS Lab Directory',
    overview:
      'Shenzhen NCT Testing Technology appears frequently on Shenzhen electronics, charger, and RF accessory reports quoted to Amazon and DTC sellers.',
    commonBuyerTraps: [
      'Missing CNAS accreditation stamp on the test report cover (indicating the test may fall outside the lab’s CNAS accredited scope).',
      'Model/applicant discrepancy between the test report and the Proforma Invoice.',
    ],
    verificationSteps: [
      'Check whether the report bears an official CNAS / ILAC-MRA mark and verify the lab’s L-number scope on las.cnas.org.cn.',
      'Authenticate the report number directly with the laboratory and verify FCC ID grants on fcc.gov.',
    ],
    amazonComplianceNote:
      'For Amazon safety reviews, always check that the report carries active ISO 17025 / CNAS accreditation for the exact standard required—reports without accredited scope are routinely rejected.',
    faqs: [
      {
        q: 'What does it mean if a real CNAS lab issues a test report WITHOUT the CNAS stamp on the cover?',
        a: 'Under CNAS rules, a lab can only affix the CNAS/ILAC-MRA mark when the specific test standard falls within its active accredited scope. A report missing the CNAS mark often means that particular standard was outside scope.',
      },
    ],
  },
  {
    slug: 'eu-nb-1282-ecm',
    name: 'Ente Certificazione Macchine Srl (ECM · EU NB 1282)',
    shortName: 'ECM (EU NB 1282)',
    aliases: ['ECM', 'NB 1282', 'CE 1282', 'Ente Certificazione Macchine'],
    category: 'eu_notified_body',
    categoryLabel: LAB_CATEGORY_LABELS.eu_notified_body,
    headquarters: 'Valsamoggia (BO), Italy (Frequently Cited on China Export PDFs)',
    accreditationFramework: ['EU Notified Body 1282 (NANDO — Specific Directives Only)'],
    typicalStandards: ['Machinery Directive', 'LVD / EMC Voluntary Reviews', 'PPE / Medical (Verify NANDO Scope!)'],
    officialVerifyUrl: 'https://webgate.ec.europa.eu/single-market-compliance-space/#/notified-bodies',
    officialVerifyLabel: 'EU Commission NANDO Official Scope Check (NB 1282)',
    secondaryPortalUrl: 'https://entecerma.it/en/verify-certificate/',
    secondaryPortalLabel: 'ECM Official Certificate Verification',
    overview:
      'ECM (NB 1282) is an Italian EU Notified Body designated in NANDO for specific directives (such as Machinery). However, in cross-border trade, buyers very frequently encounter voluntary "Certificate of Compliance" documents or misused CE 1282 marks applied to product categories outside NB 1282’s actual NANDO medical/PPE/directive designation.',
    commonBuyerTraps: [
      'Voluntary "Certificate of Compliance" or "Review of Technical File" PDF misinterpreted by buyers as a mandatory EU Notified Body Type-Examination Certificate.',
      'Using NB 1282 for EU medical devices (MDR) or directives where NB 1282 does NOT hold active EU NANDO designation—leading to immediate EU customs detention or Amazon EU rejection.',
      'Fake PDFs copying ECM branding that do not exist in ECM’s own verification database.',
    ],
    verificationSteps: [
      'FIRST check EU NANDO (single-market-compliance-space) for NB 1282 to confirm whether NB 1282 is legally designated for YOUR product’s exact EU directive or regulation.',
      'Verify the certificate serial number on ECM’s official portal and check whether it is a mandatory Notified Body certificate or merely a voluntary document.',
      'Confirm underlying ISO 17025 test reports and a valid EU Responsible Person (GPSR) exist.',
    ],
    amazonComplianceNote:
      'Amazon EU compliance reviewers explicitly verify EU NANDO designation scope. Voluntary certificates or non-designated Notified Body numbers are one of the #1 causes of EU listing suspension.',
    faqs: [
      {
        q: 'Why do EU customs and Amazon reject some CE 1282 certificates from Chinese suppliers?',
        a: 'Because a 4-digit Notified Body can only issue mandatory CE conformity certificates for the exact EU directives listed under its name in EU NANDO. Buyers are often handed voluntary attestations or documents for directives outside a body’s NANDO scope.',
      },
    ],
  },
  {
    slug: 'eu-nb-2797-bsi',
    name: 'BSI Group The Netherlands B.V. (EU NB 2797)',
    shortName: 'BSI (EU NB 2797)',
    aliases: ['BSI', 'NB 2797', 'CE 2797', 'BSI Netherlands', 'BSI Assurance'],
    category: 'eu_notified_body',
    categoryLabel: LAB_CATEGORY_LABELS.eu_notified_body,
    headquarters: 'Amsterdam, Netherlands (Widely Held by Top China Medical & PPE OEMs)',
    accreditationFramework: ['EU Notified Body 2797 (MDR / IVDR / PPE)', 'UKCA Approved Body (0086)'],
    typicalStandards: ['EU MDR (2017/745)', 'EU IVDR (2017/746)', 'ISO 13485', 'EU PPE Regulation (2016/425)'],
    officialVerifyUrl: 'https://www.bsigroup.com/en-GB/validate-bsi-issued-certificates/',
    officialVerifyLabel: 'BSI Official Certificate Directory',
    secondaryPortalUrl: 'https://webgate.ec.europa.eu/single-market-compliance-space/#/notified-bodies',
    secondaryPortalLabel: 'EU Commission NANDO (NB 2797)',
    overview:
      'BSI Group The Netherlands B.V. (NB 2797) is one of the world’s premier EU MDR/IVDR and PPE Notified Bodies. Legitimate tier-1 Chinese medical OEMs often hold genuine CE 2797 certificates—making BSI certificates a prime target for borrowing or PDF tampering by unlinked trading brokers.',
    commonBuyerTraps: [
      'Trading intermediary forwards a genuine Chinese OEM’s BSI CE 2797 certificate without any documented legal-manufacturer or OEM-OBL authorization.',
      'Expired legacy CE 0086 (pre-Brexit UK BSI) or expired MDD certificates represented as active EU MDR certificates.',
    ],
    verificationSteps: [
      'Validate the exact BSI certificate number (e.g., CE xxxxxx / MDR xxxxxx / MD xxxxxx) on bsigroup.com’s official directory.',
      'Cross-check the legal manufacturer’s EU EUDAMED SRN and mainland Chinese SAMR/GSXT corporate ownership.',
    ],
    amazonComplianceNote:
      'Active BSI MDR/PPE certificates carry top-tier EU regulatory credibility once verified on bsigroup.com and matched to the contracting legal manufacturer.',
    faqs: [
      {
        q: 'How do I verify a CE 2797 medical device certificate from a Chinese manufacturer?',
        a: 'Enter the certificate number in BSI’s official online Certificate Directory (bsigroup.com) and confirm active status, exact device scope, and legal manufacturer name match your supplier and EU EUDAMED record.',
      },
    ],
  },
];

const LAB_BY_SLUG = new Map<string, TestingLabProfile>(
  TESTING_LABS.map((lab) => [lab.slug.toLowerCase(), lab])
);

export function getTestingLabBySlug(slug: string): TestingLabProfile | undefined {
  return LAB_BY_SLUG.get((slug || '').toLowerCase());
}

export function searchTestingLabs(query: string, limit = 6): TestingLabProfile[] {
  const q = query.trim().toLowerCase();
  if (!q) return TESTING_LABS.slice(0, limit);
  const tokens = q.split(/[\s,.;:/()-]+/).filter((t) => t.length >= 2);
  const scored: Array<{ score: number; lab: TestingLabProfile }> = [];

  for (const lab of TESTING_LABS) {
    const hay = [
      lab.name,
      lab.shortName,
      ...lab.aliases,
      lab.headquarters,
      ...lab.typicalStandards,
      ...lab.accreditationFramework,
    ]
      .join(' ')
      .toLowerCase();

    let score = 0;
    if (lab.aliases.some((a) => a.toLowerCase() === q) || lab.shortName.toLowerCase() === q) {
      score += 100;
    } else if (hay.includes(q)) {
      score += 50;
    } else if (tokens.length > 0 && tokens.every((tok) => hay.includes(tok))) {
      score += 30 + tokens.length * 5;
    }

    if (score > 0) scored.push({ score, lab });
  }

  scored.sort((a, b) => b.score - a.score || a.lab.name.localeCompare(b.lab.name));
  return scored.slice(0, limit).map((item) => item.lab);
}
