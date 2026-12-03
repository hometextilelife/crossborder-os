"""核心配置：三大刚需品类、货代黑名单、中国核心产业带字典与统一数据模型。"""

from dataclasses import dataclass, field
from typing import Any, Dict, List, Optional


@dataclass
class RawSupplierRecord:
    """跨数据源统一中间实体记录（标准化前的原始合法公开记录）。"""

    raw_name: str
    source_name: str          # 如: US_OPENFDA, BR_ANVISA, BR_ANATEL, EU_EUDAMED
    market_code: str          # 如: US, EU, BR, CL
    core_vertical: str        # medical_beauty | electronics_iot | home_hardware | general
    address_en: str = ""
    city_hint: str = ""
    province_hint: str = ""
    categories: List[str] = field(default_factory=list)
    hs_codes: List[str] = field(default_factory=list)
    compliance_badge: Optional[Dict[str, Any]] = None
    risk_alert: Optional[Dict[str, Any]] = None


# 明显属于国际货代/承运人/报关行的噪音过滤词（剔除非供应商实体）
FREIGHT_NOISE_KEYWORDS = {
    "LOGISTICS",
    "FREIGHT",
    "FORWARDING",
    "FORWARDER",
    "SHIPPING LINE",
    "CONTAINER LINE",
    "CUSTOMS BROKER",
    "EXPRESS COURIER",
    "CARGO SERVICES",
    "AIR CARGO",
    "OCEAN FREIGHT",
    "DHL",
    "FEDEX",
    "UPS SCS",
    "KUEHNE",
    "MAERSK",
    "COSCO SHIPPING",
    "SINOTRANS",
    "EXPEDITORS",
    "PANALPINA",
    "DB SCHENKER",
    "CEVA LOGISTICS",
}

# 英文名客观结构提示词（仅用于展示客观命名特征，不作为“真/假厂”武断定性）
TRADING_INDICATIVE_KEYWORDS = (
    "IMPORT & EXPORT",
    "IMPORT AND EXPORT",
    "IMP & EXP",
    "IMP AND EXP",
    "IMP EXP",
    "TRADING",
    "TRADE CO",
    "INTERNATIONAL TRADE",
    "SUPPLY CHAIN",
    "SOURCING",
    "COMMERCE",
    "MERCHANDISE",
)

MANUFACTURING_INDICATIVE_KEYWORDS = (
    "MANUFACTURING",
    "MANUFACTURER",
    "FACTORY",
    "INDUSTRIAL",
    "INDUSTRY CO",
    "MEDICAL INSTRUMENT",
    "MEDICAL DEVICE",
    "BIOMEDICAL",
    "BIO MEDICAL",
    "ELECTRONICS",
    "OPTOELECTRONICS",
    "METAL PRODUCTS",
    "PLASTIC PRODUCTS",
    "HARDWARE",
    "MACHINERY",
    "APPLIANCE",
    "PHARMACEUTICAL",
    "BIOTECHNOLOGY",
    "INSTRUMENT",
    "EQUIPMENT",
)

# 中国核心外贸产业带字典（用于自动识别城市 -> 产业带聚合页）
CHINA_INDUSTRIAL_CLUSTERS = [
    {
        "slug": "shenzhen-medical-electronics-cluster",
        "city_keywords": ["SHENZHEN", "BAOAN", "BAO AN", "LONGHUA", "NANSHAN", "GUANGMING"],
        "city": "Shenzhen",
        "province": "Guangdong",
        "name_en": "Shenzhen Medical Devices, Beauty Tech & Smart Electronics Cluster",
        "name_es": "Clúster de Dispositivos Médicos y Electrónica Inteligente de Shenzhen",
        "name_pt": "Polo de Dispositivos Médicos e Eletrônicos Inteligentes de Shenzhen",
        "core_vertical": "electronics_iot",
        "typical_products": [
            "Patient Monitors & Diagnostics",
            "LED Beauty & Home Therapy Devices",
            "Smart IoT & Security Cameras",
            "Solar Inverters & Portable Power",
        ],
        "structure_note_en": (
            "Shenzhen hosts both R&D-heavy direct factories (Bao'an, Guangming, Longhua) and "
            "office-based tech trading arms (Futian, Nanshan) that subcontract assembly to Dongguan or Huizhou."
        ),
    },
    {
        "slug": "dongguan-smart-hardware-cluster",
        "city_keywords": ["DONGGUAN", "CHANGAN", "SONGSHAN", "HOUJIE"],
        "city": "Dongguan",
        "province": "Guangdong",
        "name_en": "Dongguan Smart Hardware, Mold & Consumer Electronics Cluster",
        "name_es": "Clúster de Hardware Inteligente y Electrónica de Dongguan",
        "name_pt": "Polo de Hardware Inteligente e Eletrônicos de Dongguan",
        "core_vertical": "electronics_iot",
        "typical_products": [
            "Consumer Electronics & Audio",
            "Precision Injection Molding",
            "Smart Pet & Home Appliances",
            "EV Chargers & Power Supplies",
        ],
        "structure_note_en": (
            "Many Shenzhen or Hong Kong sales offices hold equity in or contract directly with "
            "Dongguan manufacturing plants. Checking parent-plant shareholding is critical."
        ),
    },
    {
        "slug": "guangzhou-beauty-medical-cluster",
        "city_keywords": ["GUANGZHOU", "BAIYUN", "PANYU", "HUANGPU"],
        "city": "Guangzhou",
        "province": "Guangdong",
        "name_en": "Guangzhou Beauty Equipment, Cosmetics & Medical Consumables Cluster",
        "name_es": "Clúster de Equipos de Belleza y Consumibles Médicos de Guangzhou",
        "name_pt": "Polo de Equipamentos de Estética e Suprimentos Médicos de Guangzhou",
        "core_vertical": "medical_beauty",
        "typical_products": [
            "Aesthetic & Salon Devices",
            "Dental & Clinic Equipment",
            "Cosmetics & Personal Care",
            "Audio & Lighting",
        ],
        "structure_note_en": (
            "Guangzhou mixes factory workshops in Baiyun/Huangpu with dense trading showrooms near "
            "Canton Fair venues. Always match certificate holder names to the actual workshop entity."
        ),
    },
    {
        "slug": "foshan-shunde-appliances-cluster",
        "city_keywords": ["FOSHAN", "SHUNDE", "NANHAI"],
        "city": "Foshan",
        "province": "Guangdong",
        "name_en": "Foshan & Shunde Home Appliances, Dental & Furniture Cluster",
        "name_es": "Clúster de Electrodomésticos, Dental y Muebles de Foshan y Shunde",
        "name_pt": "Polo de Eletrodomésticos, Odontologia e Móveis de Foshan e Shunde",
        "core_vertical": "home_hardware",
        "typical_products": [
            "Small Kitchen Appliances",
            "Dental Chairs & Handpieces",
            "Furniture & Building Materials",
        ],
        "structure_note_en": (
            "Shunde and Nanhai are core OEM appliance and dental-equipment manufacturing bases. "
            "Legitimate plants frequently invoice through dedicated export subsidiaries."
        ),
    },
    {
        "slug": "suzhou-wuxi-changzhou-medtech-cluster",
        "city_keywords": ["SUZHOU", "KUNSHAN", "WUXI", "CHANGZHOU", "ZHANGJIAGANG", "TAICANG"],
        "city": "Suzhou / Wuxi / Changzhou",
        "province": "Jiangsu",
        "name_en": "Southern Jiangsu Precision Medical, Rehab & Industrial Equipment Cluster",
        "name_es": "Clúster de Equipos Médicos de Precisión del Sur de Jiangsu",
        "name_pt": "Polo de Equipamentos Médicos de Precisão do Sul de Jiangsu",
        "core_vertical": "medical_beauty",
        "typical_products": [
            "Surgical & Orthopedic Instruments",
            "Wheelchairs & Rehab Devices",
            "Solar PV & Industrial Automation",
        ],
        "structure_note_en": (
            "Southern Jiangsu industrial parks contain high concentrations of FDA/CE/ANVISA-registered "
            "ISO 13485 manufacturers supplying Europe, the US, and Latin America."
        ),
    },
    {
        "slug": "ningbo-export-appliances-cluster",
        "city_keywords": ["NINGBO", "CIXI", "YUYAO", "BEILUN", "HAISHU"],
        "city": "Ningbo",
        "province": "Zhejiang",
        "name_en": "Ningbo Small Appliances, Auto Parts & Export Hub",
        "name_es": "Hub de Pequeños Electrodomésticos y Exportación de Ningbo",
        "name_pt": "Polo de Eletroportáteis e Exportação de Ningbo",
        "core_vertical": "home_hardware",
        "typical_products": [
            "Small Home Appliances (Cixi)",
            "Plastic Kitchenware & Moldings (Yuyao)",
            "Auto Parts & Outdoor Gear",
        ],
        "structure_note_en": (
            "Ningbo has one of China's highest ratios of Export Subsidiaries (Structure B) and pure "
            "trading firms (Structure C) representing nearby factories in Cixi, Yuyao, and Yongkang."
        ),
    },
    {
        "slug": "yongkang-jinhua-drinkware-tools-cluster",
        "city_keywords": ["YONGKANG", "WUYI", "JINHUA", "YIWU"],
        "city": "Yongkang / Jinhua",
        "province": "Zhejiang",
        "name_en": "Yongkang & Jinhua Drinkware, Power Tools & Hardware Cluster",
        "name_es": "Clúster de Termos, Herramientas y Ferretería de Yongkang y Jinhua",
        "name_pt": "Polo de Garrafas Térmicas e Ferramentas de Yongkang e Jinhua",
        "core_vertical": "home_hardware",
        "typical_products": [
            "Insulated Stainless Steel Drinkware",
            "Cordless Power Tools & Garden Tools",
            "Outdoor & Fitness Equipment",
        ],
        "structure_note_en": (
            "Yongkang and Wuyi are global source-factory clusters for insulated drinkware and hardware, "
            "while Yiwu specializes in multi-SKU trading consolidation."
        ),
    },
    {
        "slug": "hangzhou-shaoxing-diagnostics-cluster",
        "city_keywords": ["HANGZHOU", "SHAOXING", "TAIZHOU", "WENZHOU"],
        "city": "Hangzhou / Eastern Zhejiang",
        "province": "Zhejiang",
        "name_en": "Hangzhou Diagnostics, Security & Eastern Zhejiang Manufacturing Cluster",
        "name_es": "Clúster de Diagnóstico Médico y Seguridad de Hangzhou",
        "name_pt": "Polo de Diagnóstico Médico e Segurança de Hangzhou",
        "core_vertical": "medical_beauty",
        "typical_products": [
            "IVD Rapid Diagnostics & Lab Consumables",
            "Video Surveillance & Smart Security",
            "Electrical Components & Eyewear",
        ],
        "structure_note_en": (
            "Hangzhou is a leading center for IVD medical diagnostics and video security hardware, "
            "with strong direct-export compliance to EU and US markets."
        ),
    },
    {
        "slug": "shanghai-medtech-export-cluster",
        "city_keywords": ["SHANGHAI", "PUDONG", "MINHANG", "JIADING", "SONGJIANG"],
        "city": "Shanghai",
        "province": "Shanghai",
        "name_en": "Shanghai MedTech, Industrial & International Export Cluster",
        "name_es": "Clúster MedTech e Industrial de Shanghái",
        "name_pt": "Polo MedTech e Industrial de Xangai",
        "core_vertical": "medical_beauty",
        "typical_products": [
            "Medical Imaging & Hospital Devices",
            "Dental & Lab Instruments",
            "Industrial Machinery & Components",
        ],
        "structure_note_en": (
            "Shanghai entities frequently act as headquarters or export arms for manufacturing plants "
            "located across neighboring Jiangsu and Zhejiang industrial parks."
        ),
    },
    {
        "slug": "xiamen-fujian-electronics-sanitary-cluster",
        "city_keywords": ["XIAMEN", "FUZHOU", "QUANZHOU", "ZHANGZHOU"],
        "city": "Xiamen / Fujian",
        "province": "Fujian",
        "name_en": "Xiamen LED Lighting, Smart Health & Sanitary Hardware Cluster",
        "name_es": "Clúster de Iluminación LED y Salud Inteligente de Xiamen",
        "name_pt": "Polo de Iluminação LED e Saúde Inteligente de Xiamen",
        "core_vertical": "electronics_iot",
        "typical_products": [
            "Commercial LED Lighting",
            "Massage Chairs & Home Wellness",
            "Kitchen & Bathroom Sanitary Fittings",
        ],
        "structure_note_en": (
            "Xiamen and nearby Fujian zones are concentrated export hubs for LED lighting, "
            "home massage/wellness equipment, and bathroom hardware."
        ),
    },
    {
        "slug": "qingdao-shandong-consumables-cluster",
        "city_keywords": ["QINGDAO", "WEIFANG", "YANTAI", "ZIBO", "JINAN", "WEIHAI"],
        "city": "Qingdao / Shandong",
        "province": "Shandong",
        "name_en": "Shandong Medical Consumables, Tires & Industrial Equipment Cluster",
        "name_es": "Clúster de Consumibles Médicos e Industria de Shandong",
        "name_pt": "Polo de Consumíveis Médicos e Indústria de Shandong",
        "core_vertical": "medical_beauty",
        "typical_products": [
            "Single-Use Medical Consumables & Gloves",
            "Aesthetic Lasers (Weifang)",
            "Home Appliances & Machinery",
        ],
        "structure_note_en": (
            "Shandong hosts large-scale medical consumables plants (Weihai, Zibo) and aesthetic "
            "laser manufacturers (Weifang) heavily active in Latin America and Europe."
        ),
    },
]

# 智利国家海关（aduana.cl）官方确认的纯进口操作类型代码
CHILE_IMPORT_OPERATION_CODES = {
    "101", "102", "103", "104", "105", "113", "115", "116", "119", "120",
    "121", "122", "123", "129", "130", "134", "142", "151", "152", "165",
    "171", "179", "180",
}

# 重点刚需 HS 章节映射到三大核心品类
HS_CHAPTER_TO_VERTICAL = {
    "90": "medical_beauty",   # 医疗、外科、牙科、美容及精密检测仪器
    "85": "electronics_iot",  # 电机、电气、安防监控、光伏逆变器、无线通信与小家电
    "84": "electronics_iot",  # 机械器具、充电与制冷设备
    "73": "home_hardware",    # 钢铁制品、不锈钢厨具五金
    "82": "home_hardware",    # 贱金属工具、刀具及餐具
    "96": "home_hardware",    # 保温瓶/保温杯（9617）及杂项制品
    "94": "home_hardware",    # 家具、户外装备与照明灯具
}
