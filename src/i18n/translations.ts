export type Locale = 'en' | 'es' | 'de' | 'fr' | 'ja';

export const SUPPORTED_LOCALES: {
  code: Locale;
  short: string;
  nativeName: string;
  region: string;
  flag: string;
}[] = [
  { code: 'en', short: 'EN', nativeName: 'English', region: 'Global / US', flag: '🇺🇸' },
  { code: 'es', short: 'ES', nativeName: 'Español', region: 'ES / LatAm', flag: '🇪🇸' },
  { code: 'de', short: 'DE', nativeName: 'Deutsch', region: 'DACH', flag: '🇩🇪' },
  { code: 'fr', short: 'FR', nativeName: 'Français', region: 'FR / CA', flag: '🇫🇷' },
  { code: 'ja', short: 'JA', nativeName: '日本語', region: 'Japan', flag: '🇯🇵' },
];

export const NON_DEFAULT_LOCALES: Locale[] = ['es', 'de', 'fr', 'ja'];

export interface UIStrings {
  nav: {
    subtitle: string;
    home: string;
    blueprints: string;
    calculators: string;
    skillBuilder: string;
    comparisons: string;
    techStack: string;
    proBundle: string;
    bp1Title: string;
    bp2Title: string;
    bp3Title: string;
    liveBlueprints: string;
  };
  footer: {
    desc: string;
    ftcBadge: string;
    colPlaybooks: string;
    colTools: string;
    proLink: string;
    calcLink: string;
    skillGenLink: string;
    compareLink: string;
    stackLink: string;
    disclosureLink: string;
    copyright: string;
    affiliateNotice: string;
  };
  home: {
    pill: string;
    h1Start: string;
    h1Highlight: string;
    h1End: string;
    heroSub: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust1: string;
    trust2: string;
    trust3: string;
    bpSectionEyebrow: string;
    bpSectionTitle: string;
    bpSectionDesc: string;
    liveTag: string;
    openBlueprint: string;
    toolBannerEyebrow: string;
    toolBannerTitle: string;
    toolBannerDesc: string;
    launchCalc: string;
    buildSkill: string;
    stackEyebrow: string;
    stackTitle: string;
    viewAllTools: string;
    compareEyebrow: string;
    compareTitle: string;
    allComparisons: string;
    readVerdict: string;
    nlEyebrow: string;
    nlTitle: string;
    nlDesc: string;
    nlPlaceholder: string;
    nlButton: string;
    nlSuccess: string;
    nlNote: string;
  };
  blueprintCommon: {
    disclosurePrefix: string;
    disclosureBody: string;
    readFullDisclosure: string;
    timeSaved: string;
    runningCost: string;
    setupTime: string;
    freeAssets: string;
    btnSetupStack: string;
    btnGrabAssets: string;
    btnEstimateRoi: string;
    step1Eyebrow: string;
    step2Eyebrow: string;
    copySkill: string;
    copied: string;
    downloadMd: string;
    downloadN8n: string;
    downloadMake: string;
    downloadCsv: string;
    faqTitle: string;
    backHome: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  calculators: {
    badge: string;
    title: string;
    subtitle: string;
    tabProfit: string;
    tabStack: string;
    unitEconomics: string;
    retailPrice: string;
    landedCost: string;
    adCpa: string;
    monthlyOrders: string;
    paymentFee: string;
    bankFxMarkup: string;
    breakEvenRoas: string;
    netProfitOrder: string;
    estMonthlyProfit: string;
    fxLeakTitle: string;
    fxSaveCta: string;
    shopifyCta: string;
    pipiadsPromptTitle: string;
    pipiadsCta: string;
    automationVolume: string;
    productsPerMonth: string;
    opsPerProduct: string;
    vaHourly: string;
    recommendedBill: string;
    bestPickMake: string;
    bestPickN8n: string;
  };
  skillGen: {
    badge: string;
    title: string;
    subtitle: string;
    stepPlatform: string;
    stepMission: string;
    stepHub: string;
    stepLang: string;
    stepNiche: string;
    recTitle: string;
    recDesc: string;
    getBlueprint: string;
  };
  compare: {
    badge: string;
    title: string;
    subtitle: string;
    readFull: string;
    allComparisons: string;
    quickVerdict: string;
    pickWhen: string;
    specTableTitle: string;
    criteria: string;
    realWorldTitle: string;
    moreComparisons: string;
    compareBtn: string;
  };
  stack: {
    badge: string;
    title: string;
    subtitle: string;
    filter: string;
    allTools: string;
    catProd: string;
    catAi: string;
    catCross: string;
    startsAt: string;
  };
  pro: {
    badge: string;
    h1Start: string;
    h1Highlight: string;
    h1End: string;
    subtitle: string;
    buyCta: string;
    tryFreeCta: string;
    freeTierTitle: string;
    proTierTitle: string;
    bestValue: string;
    exploreFree: string;
    unlockPro: string;
  };
  disclosure: {
    badge: string;
    title: string;
    s1Title: string;
    s2Title: string;
    s3Title: string;
    s4Title: string;
  };
  newsletter: {
    invalidEmail: string;
    networkError: string;
  };
}

export const TRANSLATIONS: Record<Locale, UIStrings> = {
  en: {
    nav: {
      subtitle: 'AI Skills × Ecom Stack',
      home: 'Home',
      blueprints: 'AI Blueprints (3)',
      calculators: 'Calculators',
      skillBuilder: 'SKILL Builder',
      comparisons: 'Comparisons',
      techStack: 'Tech Stack',
      proBundle: 'Pro Bundle ($39)',
      bp1Title: '#01 Notion Product Radar',
      bp2Title: '#02 Global UGC Matrix & beehiiv',
      bp3Title: '#03 Cross-Border Ops & FX OS',
      liveBlueprints: 'Live AI Blueprints',
    },
    footer: {
      desc: 'Practical AI Agent Skills, Notion & ClickUp operating systems, and lean cross-border ecommerce stacks built for Shopify, TikTok Shop, and Amazon global sellers.',
      ftcBadge: 'FTC Compliant · Transparent Affiliate Recommendations',
      colPlaybooks: 'Live AI Playbooks',
      colTools: 'Tools & Compliance',
      proLink: '★ Pro Bundle (15+ Workflows)',
      calcLink: 'ROAS & AI Stack Calculator',
      skillGenLink: 'Free SKILL.md Generator',
      compareLink: 'Tool Comparisons (10 Guides)',
      stackLink: 'Curated Tech Stack (23 Tools)',
      disclosureLink: 'Affiliate Disclosure & Privacy',
      copyright: 'CrossBorderOS. Built for independent global sellers.',
      affiliateNotice:
        'Affiliate Notice: Some links on this site are affiliate links. If you sign up through them, we may earn a commission at no extra cost to you.',
    },
    home: {
      pill: 'Free AI Skills · Notion Systems · Cross-Border Automation',
      h1Start: 'Run Your Global Store on ',
      h1Highlight: 'AI Agents & Notion',
      h1End: ', Not 40-Hour Spreadsheets.',
      heroSub:
        'Download battle-tested SKILL.md playbooks, plug-and-play Make/n8n blueprints, and profit calculators built specifically for Shopify, TikTok Shop, and Amazon sellers.',
      ctaPrimary: 'Explore Notion Radar Blueprint',
      ctaSecondary: 'Open Free Profit & Stack Calculator',
      trust1: '100% Free JSON & SKILL.md Downloads',
      trust2: 'Works with Make.com, n8n & Claude/Cursor',
      trust3: 'No Coding Required',
      bpSectionEyebrow: 'Plug-and-Play Systems',
      bpSectionTitle: 'AI Agent × Cross-Border Blueprints',
      bpSectionDesc:
        'Every playbook combines a productivity hub, an AI automation engine, and proven cross-border tools.',
      liveTag: '● Live',
      openBlueprint: 'Open Blueprint & Downloads',
      toolBannerEyebrow: 'Free Interactive Tools',
      toolBannerTitle: 'Cross-Border Profit, ROAS & AI Stack Cost Calculator',
      toolBannerDesc:
        'Calculate your real break-even ROAS, uncover hidden bank FX fee leakage on USD/EUR payouts, and compare Make.com vs. Zapier vs. self-hosted n8n monthly costs in 30 seconds.',
      launchCalc: 'Launch Calculators',
      buildSkill: 'Build SKILL.md',
      stackEyebrow: 'Verified 3-Layer Stack',
      stackTitle: 'Tools Powering Our Workflows',
      viewAllTools: 'View All Tools',
      compareEyebrow: 'Before You Subscribe',
      compareTitle: 'Head-to-Head Tool Comparisons',
      allComparisons: 'All 10 Comparisons',
      readVerdict: 'Read Verdict',
      nlEyebrow: 'Weekly Cross-Border AI Drop',
      nlTitle: 'Get 1 Battle-Tested AI Skill & Workflow Every Tuesday',
      nlDesc:
        'Zero fluff. Every email includes a copy-paste SKILL.md, a Make/n8n JSON template, and our exact cost breakdown.',
      nlPlaceholder: 'founder@yourstore.com',
      nlButton: 'Send Me Skills',
      nlSuccess: "You're in! Check your inbox for the Notion Radar Setup Checklist.",
      nlNote: 'Free weekly playbooks. Unsubscribe anytime with one click.',
    },
    blueprintCommon: {
      disclosurePrefix: 'Affiliate Disclosure:',
      disclosureBody:
        'This playbook contains affiliate links to tools we actively use in this workflow. If you sign up through our links, we may earn a commission at zero extra cost to you.',
      readFullDisclosure: 'Read full disclosure',
      timeSaved: 'Time Saved',
      runningCost: 'Running Cost',
      setupTime: 'Setup Time',
      freeAssets: 'Free Assets',
      btnSetupStack: '1. Setup Required Tech Stack',
      btnGrabAssets: '2. Grab Free SKILL.md & JSONs',
      btnEstimateRoi: 'Estimate My ROI',
      step1Eyebrow: 'Step 1 · Required 3-Layer Stack',
      step2Eyebrow: 'Step 2 · 100% Free Downloads',
      copySkill: 'Copy SKILL.md',
      copied: 'Copied to Clipboard!',
      downloadMd: 'Download .md',
      downloadN8n: 'Download n8n JSON',
      downloadMake: 'Download Make JSON',
      downloadCsv: 'Download CSV Template',
      faqTitle: 'Frequently Asked Questions',
      backHome: 'Back to Homepage',
      notFoundTitle: 'Blueprint Not Found',
      notFoundDesc:
        'The page you requested does not exist. Explore our free AI Agent blueprints and cross-border calculators instead.',
    },
    calculators: {
      badge: '100% Free Interactive Tools · Runs Locally in Browser',
      title: 'Cross-Border Profit & AI Agent Cost Calculators',
      subtitle:
        'Stress-test your real ecommerce unit economics before launching ads, or compare Zapier vs. Make vs. self-hosted n8n to keep your AI automation bill under $20/mo.',
      tabProfit: 'Profit, Break-Even ROAS & FX Leakage',
      tabStack: 'AI Agent Stack Cost Comparator',
      unitEconomics: 'Store Unit Economics',
      retailPrice: 'Retail Selling Price ($)',
      landedCost: 'Landed Product + Shipping Cost ($)',
      adCpa: 'Target Ad Cost Per Purchase / CPA ($)',
      monthlyOrders: 'Monthly Orders',
      paymentFee: 'Stripe/Shopify Fee (%)',
      bankFxMarkup: 'Traditional Bank FX Conversion Markup (%)',
      breakEvenRoas: 'Break-Even ROAS',
      netProfitOrder: 'Net Profit / Order',
      estMonthlyProfit: 'Est. Monthly Profit',
      fxLeakTitle: 'Hidden Cross-Border FX Fee Leakage:',
      fxSaveCta: 'Save FX Fees with Wise Business',
      shopifyCta: 'Launch Store on Shopify ($1/mo)',
      pipiadsPromptTitle: 'Want Lower CPA & Higher Winning Rate?',
      pipiadsCta: 'Spy Winning Ads (Pipiads)',
      automationVolume: 'Monthly Automation Volume',
      productsPerMonth: 'Products Scraped & Scored / Month',
      opsPerProduct: 'Automation Operations per Product',
      vaHourly: 'Manual VA Hourly Cost ($/hr)',
      recommendedBill: 'Recommended Lean Agent Bill',
      bestPickMake: 'Best Pick: Make.com',
      bestPickN8n: 'Best Pick: Self-Hosted n8n',
    },
    skillGen: {
      badge: 'Free Interactive Builder · Works in Claude Code, Cursor, Antigravity & n8n',
      title: 'Cross-Border AI SKILL.md Generator',
      subtitle:
        'Configure your ecommerce platform, workflow goal, and workspace below to generate a production-ready SKILL.md file with strict JSON contracts in seconds.',
      stepPlatform: '1. Ecommerce Platform',
      stepMission: '2. Agent Mission / Skill Type',
      stepHub: '3. Destination Workspace',
      stepLang: '4. Target Market Languages',
      stepNiche: '5. Store Niche (Optional)',
      recTitle: 'Recommended Stack to Automate This Skill',
      recDesc: 'Connect your generated SKILL.md with these tools to run it hands-free.',
      getBlueprint: 'Get Matching JSON Blueprint',
    },
    compare: {
      badge: 'Honest 2026 Head-to-Head Comparisons',
      title: 'Cross-Border & AI Tool Comparisons',
      subtitle:
        'Side-by-side unit economics, free tier limits, and real workflow benchmarks so you never overpay for automation or ecommerce SaaS.',
      readFull: 'Read Full Comparison & Verdict',
      allComparisons: 'All Comparisons',
      quickVerdict: 'Quick Verdict (TL;DR)',
      pickWhen: 'Pick',
      specTableTitle: 'Head-to-Head Specification Table',
      criteria: 'Criteria',
      realWorldTitle: 'Real Ecommerce Workflow Context',
      moreComparisons: 'More Cross-Border Comparisons',
      compareBtn: 'Compare',
    },
    stack: {
      badge: 'Curated 2026 Stack · Affiliate Disclosure Applies',
      title: 'The Lean Cross-Border × AI Tech Stack',
      subtitle:
        'Every tool listed here is used inside our Notion templates, Make/n8n workflows, or cross-border store operations. Click any card to claim free tiers or trials.',
      filter: 'Filter:',
      allTools: 'All Tools',
      catProd: 'Productivity & Email',
      catAi: 'AI & Automation',
      catCross: 'Cross-Border Ecom',
      startsAt: 'Starts At',
    },
    pro: {
      badge: 'One-Time Purchase · Lifetime Updates · 14-Day Guarantee',
      h1Start: 'The Complete Cross-Border ',
      h1Highlight: 'AI Agent & Ecom OS',
      h1End: ' Bundle',
      subtitle:
        'Skip 40+ hours of wiring webhooks, debugging JSON parsers, and building Notion/ClickUp databases from scratch. Get all 15+ n8n & Make workflows, 10 ecommerce SKILL.md files, and setup videos.',
      buyCta: 'Get Instant Access — $39 One-Time',
      tryFreeCta: 'Try Free Playbook #01 First',
      freeTierTitle: 'Free Forever',
      proTierTitle: 'CrossBorderOS Pro Bundle',
      bestValue: 'BEST VALUE · LAUNCH PRICE',
      exploreFree: 'Explore Free Blueprints',
      unlockPro: 'Unlock Pro Bundle Now ($39)',
    },
    disclosure: {
      badge: 'Transparency & Compliance',
      title: 'FTC Affiliate Disclosure & Privacy Policy',
      s1Title: '1. Affiliate Disclosure',
      s2Title: '2. Editorial Independence',
      s3Title: '3. Privacy & Data Handling',
      s4Title: '4. Earnings Disclaimer',
    },
    newsletter: {
      invalidEmail: 'Please enter a valid email address.',
      networkError: 'Could not connect right now. Please try again in a moment.',
    },
  },

  es: {
    nav: {
      subtitle: 'IA × Ecommerce Global',
      home: 'Inicio',
      blueprints: 'Blueprints IA (3)',
      calculators: 'Calculadoras',
      skillBuilder: 'Generador SKILL',
      comparisons: 'Comparativas',
      techStack: 'Stack SaaS',
      proBundle: 'Pack Pro ($39)',
      bp1Title: '#01 Radar de Productos Notion',
      bp2Title: '#02 Matriz UGC Global + beehiiv',
      bp3Title: '#03 Operaciones & Margen FX',
      liveBlueprints: 'Blueprints IA Activos',
    },
    footer: {
      desc: 'Skills de Agentes IA, sistemas en Notion y ClickUp, y stacks de ecommerce transfronterizo para vendedores globales de Shopify, TikTok Shop y Amazon.',
      ftcBadge: 'Cumplimiento FTC · Recomendaciones Transparentes',
      colPlaybooks: 'Blueprints IA Activos',
      colTools: 'Herramientas y Legal',
      proLink: '★ Pack Pro (15+ Flujos)',
      calcLink: 'Calculadora ROAS y Stack IA',
      skillGenLink: 'Generador Gratis de SKILL.md',
      compareLink: 'Comparativas SaaS (10 Guías)',
      stackLink: 'Stack Recomendado (23 Tools)',
      disclosureLink: 'Aviso de Afiliados y Privacidad',
      copyright: 'CrossBorderOS. Creado para vendedores globales independientes.',
      affiliateNotice:
        'Aviso de afiliados: Algunos enlaces son de afiliado. Si te registras mediante ellos, podemos recibir una comisión sin costo adicional para ti.',
    },
    home: {
      pill: 'Skills IA Gratis · Sistemas Notion · Automatización Ecommerce',
      h1Start: 'Opera tu tienda global con ',
      h1Highlight: 'Agentes IA y Notion',
      h1End: ', sin perder 40 horas en hojas de cálculo.',
      heroSub:
        'Descarga playbooks SKILL.md probados, flujos JSON listos para Make/n8n y calculadoras de margen diseñadas para vendedores de Shopify, TikTok Shop y Amazon.',
      ctaPrimary: 'Ver Blueprint Radar Notion',
      ctaSecondary: 'Abrir Calculadora ROAS y Costos',
      trust1: 'Descargas 100% Gratis (JSON y SKILL.md)',
      trust2: 'Compatible con Make.com, n8n y Claude/Cursor',
      trust3: 'Sin programación requerida',
      bpSectionEyebrow: 'Sistemas Listos para Importar',
      bpSectionTitle: 'Blueprints de Agentes IA × Ecommerce Global',
      bpSectionDesc:
        'Cada guía combina un centro de productividad, un motor de automatización IA y herramientas probadas de comercio internacional.',
      liveTag: '● Activo',
      openBlueprint: 'Abrir Blueprint y Descargas',
      toolBannerEyebrow: 'Herramientas Interactivas Gratis',
      toolBannerTitle: 'Calculadora de Beneficio, ROAS y Costo de Stack IA',
      toolBannerDesc:
        'Calcula tu ROAS de equilibrio real, descubre cuánto pierdes en comisiones bancarias FX y compara el costo mensual de Make, Zapier y n8n autohospedado en 30 segundos.',
      launchCalc: 'Abrir Calculadoras',
      buildSkill: 'Crear SKILL.md',
      stackEyebrow: 'Stack Verificado en 3 Capas',
      stackTitle: 'Herramientas que Impulsan Nuestros Flujos',
      viewAllTools: 'Ver Todas las Herramientas',
      compareEyebrow: 'Antes de Suscribirte',
      compareTitle: 'Comparativas Cara a Cara',
      allComparisons: 'Ver las 10 Comparativas',
      readVerdict: 'Leer Veredicto',
      nlEyebrow: 'Envío Semanal de IA Ecommerce',
      nlTitle: 'Recibe 1 Skill IA y Flujo Automatizado Cada Martes',
      nlDesc:
        'Sin relleno. Cada correo incluye un SKILL.md listo para copiar, una plantilla JSON para Make/n8n y el desglose real de costos.',
      nlPlaceholder: 'fundador@tutienda.com',
      nlButton: 'Enviarme Skills',
      nlSuccess: '¡Suscripción confirmada! Revisa tu bandeja de entrada.',
      nlNote: 'Guías semanales gratis. Cancela con un clic cuando quieras.',
    },
    blueprintCommon: {
      disclosurePrefix: 'Aviso de Afiliados:',
      disclosureBody:
        'Esta guía contiene enlaces de afiliado a herramientas que usamos en este flujo. Si te registras mediante nuestros enlaces, podemos ganar una comisión sin costo extra para ti.',
      readFullDisclosure: 'Leer aviso completo',
      timeSaved: 'Tiempo Ahorrado',
      runningCost: 'Costo Mensual',
      setupTime: 'Configuración',
      freeAssets: 'Recursos Gratis',
      btnSetupStack: '1. Configurar Stack Requerido',
      btnGrabAssets: '2. Descargar SKILL.md y JSONs',
      btnEstimateRoi: 'Calcular Mi ROI',
      step1Eyebrow: 'Paso 1 · Stack de 3 Capas',
      step2Eyebrow: 'Paso 2 · Descargas 100% Gratis',
      copySkill: 'Copiar SKILL.md',
      copied: '¡Copiado al portapapeles!',
      downloadMd: 'Descargar .md',
      downloadN8n: 'Descargar JSON n8n',
      downloadMake: 'Descargar JSON Make',
      downloadCsv: 'Descargar Plantilla CSV',
      faqTitle: 'Preguntas Frecuentes',
      backHome: 'Volver al Inicio',
      notFoundTitle: 'Página no encontrada',
      notFoundDesc:
        'La ruta solicitada no existe. Explora nuestros blueprints de Agentes IA y calculadoras gratuitas.',
    },
    calculators: {
      badge: '100% Gratis · Ejecución Local en tu Navegador',
      title: 'Calculadoras de Margen Ecommerce y Costo de Agentes IA',
      subtitle:
        'Valida tus márgenes antes de invertir en anuncios o compara Zapier vs. Make vs. n8n en VPS para mantener tu stack por debajo de $20/mes.',
      tabProfit: 'Beneficio, ROAS de Equilibrio y Fuga FX',
      tabStack: 'Comparador de Costo de Stack IA',
      unitEconomics: 'Economía Unitaria de la Tienda',
      retailPrice: 'Precio de Venta ($)',
      landedCost: 'Costo de Producto + Envío ($)',
      adCpa: 'CPA Objetivo por Compra ($)',
      monthlyOrders: 'Pedidos Mensuales',
      paymentFee: 'Comisión Pasarela (%)',
      bankFxMarkup: 'Sobrecargo Cambiario Bancario FX (%)',
      breakEvenRoas: 'ROAS de Equilibrio',
      netProfitOrder: 'Beneficio Neto / Pedido',
      estMonthlyProfit: 'Beneficio Mensual Est.',
      fxLeakTitle: 'Fuga Oculta por Comisiones FX:',
      fxSaveCta: 'Ahorrar en FX con Wise Business',
      shopifyCta: 'Crear Tienda Shopify ($1/mes)',
      pipiadsPromptTitle: '¿Quieres bajar tu CPA y encontrar ganadores?',
      pipiadsCta: 'Espiar Anuncios en Pipiads',
      automationVolume: 'Volumen Mensual de Automatización',
      productsPerMonth: 'Productos Analizados / Mes',
      opsPerProduct: 'Operaciones por Producto',
      vaHourly: 'Costo Hora Asistente Manual ($/h)',
      recommendedBill: 'Factura Mensual Recomendada',
      bestPickMake: 'Mejor Opción: Make.com',
      bestPickN8n: 'Mejor Opción: n8n en VPS',
    },
    skillGen: {
      badge: 'Generador Gratis · Compatible con Claude Code, Cursor, Antigravity y n8n',
      title: 'Generador de SKILL.md para Ecommerce Global',
      subtitle:
        'Elige tu plataforma, objetivo y espacio de trabajo para generar al instante un archivo SKILL.md listo para producción con salida JSON estricta.',
      stepPlatform: '1. Plataforma Ecommerce',
      stepMission: '2. Misión del Agente / Skill',
      stepHub: '3. Espacio de Trabajo Destino',
      stepLang: '4. Idiomas Objetivo',
      stepNiche: '5. Nicho de Tienda (Opcional)',
      recTitle: 'Stack Recomendado para Automatizar este Skill',
      recDesc: 'Conecta tu SKILL.md con estas herramientas para ejecutarlo en piloto automático.',
      getBlueprint: 'Ver Blueprint JSON Compatible',
    },
    compare: {
      badge: 'Comparativas Independientes 2026',
      title: 'Comparativas de Herramientas IA y Ecommerce',
      subtitle:
        'Precios reales, límites gratuitos y pruebas de flujos para evitar pagar de más por tus suscripciones SaaS.',
      readFull: 'Leer Comparativa y Veredicto',
      allComparisons: 'Todas las Comparativas',
      quickVerdict: 'Veredicto Rápido (Resumen)',
      pickWhen: 'Elige',
      specTableTitle: 'Tabla Comparativa Cara a Cara',
      criteria: 'Criterio',
      realWorldTitle: 'Escenario Real en Ecommerce',
      moreComparisons: 'Más Comparativas',
      compareBtn: 'Comparar',
    },
    stack: {
      badge: 'Stack 2026 Verificado · Aviso de Afiliados',
      title: 'El Stack Lean de IA × Ecommerce Global',
      subtitle:
        'Todas las herramientas aquí listadas forman parte activa de nuestras plantillas en Notion, flujos de Make/n8n y operaciones internacionales.',
      filter: 'Filtrar:',
      allTools: 'Todas',
      catProd: 'Productividad y Email',
      catAi: 'IA y Automatización',
      catCross: 'Ecommerce Global',
      startsAt: 'Desde',
    },
    pro: {
      badge: 'Pago Único · Actualizaciones de por Vida · Garantía 14 Días',
      h1Start: 'El Pack Completo de ',
      h1Highlight: 'Agentes IA y Ecom OS',
      h1End: ' Transfronterizo',
      subtitle:
        'Ahorra más de 40 horas configurando webhooks y bases de datos. Llévate más de 15 flujos de n8n/Make, 10 archivos SKILL.md avanzados y videos paso a paso.',
      buyCta: 'Acceso Inmediato — $39 Pago Único',
      tryFreeCta: 'Probar Blueprint #01 Gratis',
      freeTierTitle: 'Gratis para Siempre',
      proTierTitle: 'CrossBorderOS Pack Pro',
      bestValue: 'MEJOR VALOR · PRECIO LANZAMIENTO',
      exploreFree: 'Explorar Blueprints Gratis',
      unlockPro: 'Desbloquear Pack Pro ($39)',
    },
    disclosure: {
      badge: 'Transparencia y Cumplimiento',
      title: 'Aviso de Afiliados FTC y Política de Privacidad',
      s1Title: '1. Divulgación de Afiliados',
      s2Title: '2. Independencia Editorial',
      s3Title: '3. Privacidad y Datos',
      s4Title: '4. Descargo de Ingresos',
    },
    newsletter: {
      invalidEmail: 'Introduce un correo electrónico válido.',
      networkError: 'Error de conexión. Inténtalo de nuevo en unos momentos.',
    },
  },

  de: {
    nav: {
      subtitle: 'KI-Skills × E-Commerce',
      home: 'Start',
      blueprints: 'KI-Blueprints (3)',
      calculators: 'Rechner',
      skillBuilder: 'SKILL-Generator',
      comparisons: 'Vergleiche',
      techStack: 'Tech-Stack',
      proBundle: 'Pro-Bundle ($39)',
      bp1Title: '#01 Notion Produkt-Radar',
      bp2Title: '#02 Globale UGC-Matrix & beehiiv',
      bp3Title: '#03 Ops, Reviews & FX-Schutz',
      liveBlueprints: 'Aktive KI-Blueprints',
    },
    footer: {
      desc: 'Praxiserprobte KI-Agenten-Skills, Notion- & ClickUp-Systeme und schlanke E-Commerce-Stacks für globale Shopify-, TikTok-Shop- und Amazon-Händler.',
      ftcBadge: 'FTC-konform · Transparente Affiliate-Empfehlungen',
      colPlaybooks: 'Aktive KI-Playbooks',
      colTools: 'Tools & Rechtliches',
      proLink: '★ Pro-Bundle (15+ Workflows)',
      calcLink: 'ROAS- & KI-Stack-Rechner',
      skillGenLink: 'Kostenloser SKILL.md-Generator',
      compareLink: 'Tool-Vergleiche (10 Guides)',
      stackLink: 'Kuratierter Stack (23 Tools)',
      disclosureLink: 'Affiliate-Hinweis & Datenschutz',
      copyright: 'CrossBorderOS. Entwickelt für globale E-Commerce-Gründer.',
      affiliateNotice:
        'Affiliate-Hinweis: Einige Links sind Affiliate-Links. Bei einer Anmeldung über diese Links erhalten wir ggf. eine Provision ohne Mehrkosten für dich.',
    },
    home: {
      pill: 'Gratis KI-Skills · Notion-Systeme · Cross-Border-Automation',
      h1Start: 'Steuere deinen globalen Shop mit ',
      h1Highlight: 'KI-Agenten & Notion',
      h1End: ' statt 40-Stunden-Tabellen.',
      heroSub:
        'Lade praxiserprobte SKILL.md-Playbooks, fertige Make/n8n-Blueprints und Margenrechner speziell für Shopify-, TikTok-Shop- und Amazon-FBA-Händler herunter.',
      ctaPrimary: 'Notion-Radar-Blueprint öffnen',
      ctaSecondary: 'Gratis Profit- & Stack-Rechner',
      trust1: '100 % kostenlose JSON- & SKILL.md-Downloads',
      trust2: 'Kompatibel mit Make.com, n8n & Claude/Cursor',
      trust3: 'Ohne Programmierkenntnisse',
      bpSectionEyebrow: 'Sofort einsatzbereite Systeme',
      bpSectionTitle: 'KI-Agenten × Cross-Border-Blueprints',
      bpSectionDesc:
        'Jedes Playbook vereint einen Produktivitäts-Hub, eine KI-Automations-Engine und bewährte E-Commerce-Tools.',
      liveTag: '● Live',
      openBlueprint: 'Blueprint & Downloads öffnen',
      toolBannerEyebrow: 'Kostenlose interaktive Tools',
      toolBannerTitle: 'E-Commerce-Profit-, ROAS- & KI-Stack-Kostenrechner',
      toolBannerDesc:
        'Berechne deinen Break-Even-ROAS, decke versteckte Bank-Wechselkursgebühren auf und vergleiche Make.com, Zapier und Self-Hosted n8n in 30 Sekunden.',
      launchCalc: 'Rechner starten',
      buildSkill: 'SKILL.md erstellen',
      stackEyebrow: 'Geprüfter 3-Ebenen-Stack',
      stackTitle: 'Tools hinter unseren Workflows',
      viewAllTools: 'Alle Tools ansehen',
      compareEyebrow: 'Vor dem Abo prüfen',
      compareTitle: 'Direkte Tool-Vergleiche',
      allComparisons: 'Alle 10 Vergleiche',
      readVerdict: 'Fazit lesen',
      nlEyebrow: 'Wöchentlicher KI-E-Commerce-Drop',
      nlTitle: 'Jeden Dienstag 1 erprobter KI-Skill & Workflow',
      nlDesc:
        'Kein Fülltext. Jede Mail enthält eine fertige SKILL.md-Datei, ein Make/n8n-JSON-Template und echte Kostenwerte.',
      nlPlaceholder: 'gruender@deinshop.de',
      nlButton: 'Skills zusenden',
      nlSuccess: 'Geschafft! Prüfe dein Postfach für die Setup-Checkliste.',
      nlNote: 'Kostenlose wöchentliche Playbooks. Jederzeit mit einem Klick abbestellbar.',
    },
    blueprintCommon: {
      disclosurePrefix: 'Affiliate-Hinweis:',
      disclosureBody:
        'Dieser Leitfaden enthält Affiliate-Links zu Tools, die wir aktiv nutzen. Über eine Anmeldung erhalten wir ggf. eine Provision – für dich entstehen keine Mehrkosten.',
      readFullDisclosure: 'Vollständigen Hinweis lesen',
      timeSaved: 'Zeitersparnis',
      runningCost: 'Laufende Kosten',
      setupTime: 'Einrichtung',
      freeAssets: 'Gratis-Downloads',
      btnSetupStack: '1. Benötigten Stack einrichten',
      btnGrabAssets: '2. SKILL.md & JSONs laden',
      btnEstimateRoi: 'Meinen ROI berechnen',
      step1Eyebrow: 'Schritt 1 · 3-Ebenen-Stack',
      step2Eyebrow: 'Schritt 2 · 100 % kostenlose Downloads',
      copySkill: 'SKILL.md kopieren',
      copied: 'In Zwischenablage kopiert!',
      downloadMd: '.md herunterladen',
      downloadN8n: 'n8n JSON laden',
      downloadMake: 'Make JSON laden',
      downloadCsv: 'CSV-Vorlage laden',
      faqTitle: 'Häufig gestellte Fragen',
      backHome: 'Zur Startseite',
      notFoundTitle: 'Seite nicht gefunden',
      notFoundDesc:
        'Die angeforderte Seite existiert nicht. Entdecke stattdessen unsere kostenlosen KI-Blueprints und Rechner.',
    },
    calculators: {
      badge: '100 % gratis · Läuft lokal im Browser',
      title: 'E-Commerce-Margen- & KI-Agenten-Kostenrechner',
      subtitle:
        'Prüfe deine echte Stückmarge vor dem Werbestart oder vergleiche Zapier, Make und n8n-VPS, um unter $20/Monat zu bleiben.',
      tabProfit: 'Gewinn, Break-Even-ROAS & FX-Verlust',
      tabStack: 'KI-Stack-Kostenvergleich',
      unitEconomics: 'Shop-Stückkosten',
      retailPrice: 'Verkaufspreis ($)',
      landedCost: 'Einkauf + Versand ($)',
      adCpa: 'Ziel-CPA pro Kauf ($)',
      monthlyOrders: 'Bestellungen / Monat',
      paymentFee: 'Zahlungsgebühr (%)',
      bankFxMarkup: 'Bank-Wechselkursaufschlag (%)',
      breakEvenRoas: 'Break-Even-ROAS',
      netProfitOrder: 'Nettogewinn / Order',
      estMonthlyProfit: 'Gesch. Monatsgewinn',
      fxLeakTitle: 'Versteckter FX-Gebührenverlust:',
      fxSaveCta: 'Mit Wise Business FX sparen',
      shopifyCta: 'Shopify-Shop starten ($1/Mo)',
      pipiadsPromptTitle: 'Niedrigerer CPA & bessere Gewinner-Ads?',
      pipiadsCta: 'Gewinner-Ads auf Pipiads finden',
      automationVolume: 'Monatliches Automationsvolumen',
      productsPerMonth: 'Gescannte Produkte / Monat',
      opsPerProduct: 'Operationen pro Produkt',
      vaHourly: 'Stundensatz manueller VA ($/h)',
      recommendedBill: 'Empfohlene Monatskosten',
      bestPickMake: 'Empfehlung: Make.com',
      bestPickN8n: 'Empfehlung: Self-Hosted n8n',
    },
    skillGen: {
      badge: 'Gratis-Builder · Für Claude Code, Cursor, Antigravity & n8n',
      title: 'Cross-Border KI SKILL.md-Generator',
      subtitle:
        'Konfiguriere Plattform, Ziel und Workspace, um in Sekunden eine produktionsreife SKILL.md-Datei mit striktem JSON-Schema zu erzeugen.',
      stepPlatform: '1. E-Commerce-Plattform',
      stepMission: '2. Agenten-Aufgabe / Skill-Typ',
      stepHub: '3. Ziel-Workspace',
      stepLang: '4. Zielsprachen',
      stepNiche: '5. Shop-Nische (Optional)',
      recTitle: 'Empfohlener Stack für diesen Skill',
      recDesc: 'Verbinde deine erzeugte SKILL.md mit diesen Tools für den Vollautomatik-Betrieb.',
      getBlueprint: 'Passendes JSON-Blueprint öffnen',
    },
    compare: {
      badge: 'Ehrliche 2026-Vergleiche',
      title: 'Cross-Border- & KI-Tool-Vergleiche',
      subtitle:
        'Preise, Free-Tier-Limits und echte Workflow-Benchmarks im direkten Vergleich – damit du nie zu viel für SaaS zahlst.',
      readFull: 'Vergleich & Fazit lesen',
      allComparisons: 'Alle Vergleiche',
      quickVerdict: 'Kurz-Fazit (TL;DR)',
      pickWhen: 'Wähle',
      specTableTitle: 'Direkte Vergleichstabelle',
      criteria: 'Kriterium',
      realWorldTitle: 'Praxis-Szenario im E-Commerce',
      moreComparisons: 'Weitere Vergleiche',
      compareBtn: 'Vergleichen',
    },
    stack: {
      badge: 'Geprüfter 2026-Stack · Affiliate-Hinweis gilt',
      title: 'Der schlanke Cross-Border × KI Tech-Stack',
      subtitle:
        'Jedes Tool wird aktiv in unseren Notion-Vorlagen, Make/n8n-Workflows oder internationalen Shop-Prozessen eingesetzt.',
      filter: 'Filter:',
      allTools: 'Alle Tools',
      catProd: 'Produktivität & E-Mail',
      catAi: 'KI & Automation',
      catCross: 'Cross-Border E-Com',
      startsAt: 'Ab',
    },
    pro: {
      badge: 'Einmalzahlung · Lebenslange Updates · 14 Tage Garantie',
      h1Start: 'Das komplette Cross-Border ',
      h1Highlight: 'KI-Agenten & Ecom OS',
      h1End: ' Bundle',
      subtitle:
        'Spare 40+ Stunden Setup-Zeit: Erhalte alle 15+ n8n- & Make-Workflows, 10 E-Commerce-SKILL.md-Pakete und Schritt-für-Schritt-Setup-Videos.',
      buyCta: 'Sofortzugang sichern — $39 einmalig',
      tryFreeCta: 'Erst Playbook #01 gratis testen',
      freeTierTitle: 'Dauerhaft kostenlos',
      proTierTitle: 'CrossBorderOS Pro-Bundle',
      bestValue: 'BESTER WERT · STARTPREIS',
      exploreFree: 'Gratis-Blueprints ansehen',
      unlockPro: 'Pro-Bundle freischalten ($39)',
    },
    disclosure: {
      badge: 'Transparenz & Compliance',
      title: 'FTC Affiliate-Hinweis & Datenschutzerklärung',
      s1Title: '1. Affiliate-Offenlegung',
      s2Title: '2. Redaktionelle Unabhängigkeit',
      s3Title: '3. Datenschutz & Datenverarbeitung',
      s4Title: '4. Haftungsausschluss zu Ergebnissen',
    },
    newsletter: {
      invalidEmail: 'Bitte gib eine gültige E-Mail-Adresse ein.',
      networkError: 'Verbindung fehlgeschlagen. Bitte versuche es gleich erneut.',
    },
  },

  fr: {
    nav: {
      subtitle: 'IA × E-commerce Global',
      home: 'Accueil',
      blueprints: 'Blueprints IA (3)',
      calculators: 'Calculateurs',
      skillBuilder: 'Générateur SKILL',
      comparisons: 'Comparatifs',
      techStack: 'Stack SaaS',
      proBundle: 'Pack Pro ($39)',
      bp1Title: '#01 Radar Produits Notion',
      bp2Title: '#02 Matrice UGC & beehiiv',
      bp3Title: '#03 Ops, Avis & Marge FX',
      liveBlueprints: 'Blueprints IA Actifs',
    },
    footer: {
      desc: "Skills d'agents IA, systèmes Notion & ClickUp et stacks e-commerce transfrontaliers conçus pour les vendeurs Shopify, TikTok Shop et Amazon.",
      ftcBadge: 'Conforme FTC · Recommandations Transparentes',
      colPlaybooks: 'Playbooks IA Actifs',
      colTools: 'Outils & Conformité',
      proLink: '★ Pack Pro (15+ Workflows)',
      calcLink: 'Calculateur ROAS & Stack IA',
      skillGenLink: 'Générateur SKILL.md Gratuit',
      compareLink: 'Comparatifs Outils (10 Guides)',
      stackLink: 'Stack Sélectionné (23 Outils)',
      disclosureLink: "Mentions d'Affiliation & Privacité",
      copyright: 'CrossBorderOS. Conçu pour les e-commerçants indépendants.',
      affiliateNotice:
        "Note d'affiliation : Certains liens sont affiliés. En vous inscrivant via ces liens, nous pouvons percevoir une commission sans frais supplémentaires pour vous.",
    },
    home: {
      pill: 'Skills IA Gratuits · Systèmes Notion · Automatisation E-com',
      h1Start: 'Pilotez votre boutique mondiale avec ',
      h1Highlight: 'des Agents IA & Notion',
      h1End: ', pas des tableurs interminables.',
      heroSub:
        'Téléchargez des playbooks SKILL.md éprouvés, des blueprints JSON prêts pour Make/n8n et des calculateurs de marge créés pour Shopify, TikTok Shop et Amazon.',
      ctaPrimary: 'Explorer le Blueprint Notion Radar',
      ctaSecondary: 'Ouvrir le Calculateur Profit & Stack',
      trust1: 'Téléchargements 100 % Gratuits (JSON & SKILL.md)',
      trust2: 'Compatible Make.com, n8n & Claude/Cursor',
      trust3: 'Aucun code requis',
      bpSectionEyebrow: 'Systèmes Prêts à Importer',
      bpSectionTitle: 'Blueprints Agents IA × E-commerce Global',
      bpSectionDesc:
        'Chaque playbook associe un hub de productivité, un moteur IA et des outils transfrontaliers éprouvés.',
      liveTag: '● En ligne',
      openBlueprint: 'Ouvrir le Blueprint & Fichiers',
      toolBannerEyebrow: 'Outils Interactifs Gratuits',
      toolBannerTitle: 'Calculateur de Marge, ROAS & Coût du Stack IA',
      toolBannerDesc:
        'Calculez votre ROAS seuil, détectez les frais de change bancaires cachés et comparez Make, Zapier et n8n auto-hébergé en 30 secondes.',
      launchCalc: 'Lancer les Calculateurs',
      buildSkill: 'Créer un SKILL.md',
      stackEyebrow: 'Stack Vérifié en 3 Couches',
      stackTitle: 'Les Outils de Nos Workflows',
      viewAllTools: 'Voir Tous les Outils',
      compareEyebrow: "Avant de Vous Abonner",
      compareTitle: 'Comparatifs Face à Face',
      allComparisons: 'Les 10 Comparatifs',
      readVerdict: 'Voir le Verdict',
      nlEyebrow: 'Drop IA E-commerce Hebdomadaire',
      nlTitle: 'Recevez 1 Skill IA & Workflow Prêt Chaque Mardi',
      nlDesc:
        'Zéro blabla. Chaque email inclut un SKILL.md prêt à copier, un modèle JSON Make/n8n et le détail exact des coûts.',
      nlPlaceholder: 'fondateur@boutique.com',
      nlButton: 'Recevoir les Skills',
      nlSuccess: 'Inscription confirmée ! Vérifiez votre boîte mail.',
      nlNote: 'Playbooks gratuits chaque semaine. Désinscription en 1 clic.',
    },
    blueprintCommon: {
      disclosurePrefix: 'Affiliation :',
      disclosureBody:
        "Ce guide inclut des liens d'affiliation vers les outils utilisés dans ce workflow. Nous pouvons percevoir une commission sans aucun surcoût pour vous.",
      readFullDisclosure: 'Lire la notice complète',
      timeSaved: 'Temps Gagné',
      runningCost: 'Coût Mensuel',
      setupTime: 'Mise en Place',
      freeAssets: 'Fichiers Gratuits',
      btnSetupStack: '1. Configurer le Stack Requis',
      btnGrabAssets: '2. Télécharger SKILL.md & JSON',
      btnEstimateRoi: 'Estimer Mon ROI',
      step1Eyebrow: 'Étape 1 · Stack 3 Couches',
      step2Eyebrow: 'Étape 2 · Téléchargements 100 % Gratuits',
      copySkill: 'Copier SKILL.md',
      copied: 'Copié !',
      downloadMd: 'Télécharger .md',
      downloadN8n: 'Télécharger JSON n8n',
      downloadMake: 'Télécharger JSON Make',
      downloadCsv: 'Télécharger CSV',
      faqTitle: 'Questions Fréquentes',
      backHome: "Retour à l'Accueil",
      notFoundTitle: 'Page Introuvable',
      notFoundDesc:
        "La page demandée n'existe pas. Explorez nos blueprints d'agents IA et calculateurs gratuits.",
    },
    calculators: {
      badge: '100 % Gratuit · Exécution Locale dans le Navigateur',
      title: 'Calculateurs de Marge E-com & Coût Agents IA',
      subtitle:
        'Testez votre rentabilité avant de lancer vos pubs ou comparez Zapier, Make et n8n auto-hébergé pour rester sous $20/mois.',
      tabProfit: 'Marge, ROAS Seuil & Frais FX',
      tabStack: 'Comparateur Coût Stack IA',
      unitEconomics: 'Rentabilité Unitaire Boutique',
      retailPrice: 'Prix de Vente ($)',
      landedCost: 'Coût Produit + Livraison ($)',
      adCpa: 'CPA Cible par Vente ($)',
      monthlyOrders: 'Commandes / Mois',
      paymentFee: 'Frais Paiement (%)',
      bankFxMarkup: 'Marge de Change Bancaire FX (%)',
      breakEvenRoas: 'ROAS Seuil',
      netProfitOrder: 'Marge Nette / Vente',
      estMonthlyProfit: 'Profit Mensuel Est.',
      fxLeakTitle: 'Perte Cachée en Frais de Change FX :',
      fxSaveCta: 'Économiser avec Wise Business',
      shopifyCta: 'Lancer sur Shopify ($1/mois)',
      pipiadsPromptTitle: 'Besoin d’un CPA plus bas et de pubs gagnantes ?',
      pipiadsCta: 'Espionner les Pubs (Pipiads)',
      automationVolume: "Volume Mensuel d'Automatisation",
      productsPerMonth: 'Produits Analysés / Mois',
      opsPerProduct: 'Opérations par Produit',
      vaHourly: 'Coût Horaire Manuel ($/h)',
      recommendedBill: 'Facture Mensuelle Recommandée',
      bestPickMake: 'Meilleur Choix : Make.com',
      bestPickN8n: 'Meilleur Choix : n8n sur VPS',
    },
    skillGen: {
      badge: 'Générateur Gratuit · Claude Code, Cursor, Antigravity & n8n',
      title: 'Générateur de SKILL.md E-commerce IA',
      subtitle:
        'Choisissez votre plateforme, mission et outil cible pour générer instantanément un fichier SKILL.md prêt pour la production.',
      stepPlatform: '1. Plateforme E-commerce',
      stepMission: "2. Mission de l'Agent / Skill",
      stepHub: '3. Espace de Travail Cible',
      stepLang: '4. Langues des Marchés',
      stepNiche: '5. Niche Boutique (Optionnel)',
      recTitle: 'Stack Recommandé pour Automatiser ce Skill',
      recDesc: 'Associez votre SKILL.md à ces outils pour un fonctionnement autonome.',
      getBlueprint: 'Voir le Blueprint JSON Associé',
    },
    compare: {
      badge: 'Comparatifs Indépendants 2026',
      title: 'Comparatifs Outils IA & E-commerce',
      subtitle:
        'Tarifs réels, plans gratuits et tests concrets pour ne jamais surpayer vos logiciels SaaS.',
      readFull: 'Lire le Comparatif & Verdict',
      allComparisons: 'Tous les Comparatifs',
      quickVerdict: 'Verdict Rapide (TL;DR)',
      pickWhen: 'Choisissez',
      specTableTitle: 'Tableau Comparatif Détaillé',
      criteria: 'Critère',
      realWorldTitle: 'Cas Pratique E-commerce',
      moreComparisons: 'Autres Comparatifs',
      compareBtn: 'Comparer',
    },
    stack: {
      badge: 'Stack 2026 Vérifié · Liens Affiliés',
      title: 'Le Stack Lean IA × E-commerce Global',
      subtitle:
        'Chaque outil listé ici est utilisé dans nos modèles Notion, workflows Make/n8n ou opérations internationales.',
      filter: 'Filtrer :',
      allTools: 'Tous',
      catProd: 'Productivité & Email',
      catAi: 'IA & Automatisation',
      catCross: 'E-commerce Global',
      startsAt: 'À partir de',
    },
    pro: {
      badge: 'Paiement Unique · Mises à Jour à Vie · Garantie 14 Jours',
      h1Start: 'Le Pack Complet ',
      h1Highlight: 'Agents IA & Ecom OS',
      h1End: ' Transfrontalier',
      subtitle:
        'Économisez 40+ heures de configuration : accédez à 15+ workflows n8n/Make, 10 SKILL.md avancés et nos vidéos pas à pas.',
      buyCta: 'Accès Immédiat — $39 Paiement Unique',
      tryFreeCta: 'Tester le Playbook #01 Gratuit',
      freeTierTitle: 'Gratuit à Vie',
      proTierTitle: 'CrossBorderOS Pack Pro',
      bestValue: 'MEILLEURE OFFRE · LANCEMENT',
      exploreFree: 'Voir les Blueprints Gratuits',
      unlockPro: 'Débloquer le Pack Pro ($39)',
    },
    disclosure: {
      badge: 'Transparence & Conformité',
      title: "Mentions d'Affiliation FTC & Confidentialité",
      s1Title: "1. Divulgation d'Affiliation",
      s2Title: '2. Indépendance Éditoriale',
      s3Title: '3. Confidentialité et Données',
      s4Title: '4. Avertissement sur les Revenus',
    },
    newsletter: {
      invalidEmail: 'Veuillez saisir une adresse email valide.',
      networkError: 'Connexion impossible pour le moment. Réessayez bientôt.',
    },
  },

  ja: {
    nav: {
      subtitle: 'AIスキル × 越境ECスタック',
      home: 'ホーム',
      blueprints: 'AI設計図 (3)',
      calculators: '計算ツール',
      skillBuilder: 'SKILL生成',
      comparisons: 'ツール比較',
      techStack: '推奨ツール',
      proBundle: 'Pro版 ($39)',
      bp1Title: '#01 Notion商品リサーチ自動化',
      bp2Title: '#02 多言語UGC×beehiiv自動化',
      bp3Title: '#03 越境CS・レビュー・為替監視',
      liveBlueprints: '公開中のAIブループリント',
    },
    footer: {
      desc: 'Shopify・TikTok Shop・Amazon越境セラー向けに設計された実践的AIエージェントSkill、Notion/ClickUp業務基盤、低コスト自動化スタック。',
      ftcBadge: 'FTC準拠 · 透明なアフィリエイト開示',
      colPlaybooks: '公開プレイブック',
      colTools: 'ツール・規約',
      proLink: '★ Proバンドル (15+ワークフロー)',
      calcLink: 'ROAS＆AIコスト計算機',
      skillGenLink: '無料SKILL.mdジェネレーター',
      compareLink: 'SaaS徹底比較 (10記事)',
      stackLink: '厳選ツール一覧 (23選)',
      disclosureLink: 'アフィリエイト開示・プライバシー',
      copyright: 'CrossBorderOS. 越境EC事業者のための自動化ハブ。',
      affiliateNotice:
        'アフィリエイト表記：当サイトの一部リンクはアフィリエイトリンクです。経由して登録いただいても追加費用は一切かかりません。',
    },
    home: {
      pill: '無料AIスキル · Notionシステム · 越境EC自動化',
      h1Start: '越境EC運営を ',
      h1Highlight: 'AIエージェントとNotion',
      h1End: ' で自動化しよう。',
      heroSub:
        'Shopify・TikTok Shop・Amazonセラー向けの実戦的SKILL.md、Make/n8n用JSON設計図、利益・為替コスト計算ツールを無料でダウンロードできます。',
      ctaPrimary: 'Notion商品レーダー設計図を見る',
      ctaSecondary: '無料ROAS・コスト計算機を開く',
      trust1: 'JSON＆SKILL.md 100%無料ダウンロード',
      trust2: 'Make.com・n8n・Claude/Cursor対応',
      trust3: 'プログラミング不要',
      bpSectionEyebrow: '即導入できる自動化システム',
      bpSectionTitle: 'AIエージェント × 越境ECブループリント',
      bpSectionDesc:
        '生産性ハブ、AI自動化エンジン、定番越境ECツールを3層で組み合わせた実践テンプレート。',
      liveTag: '● 公開中',
      openBlueprint: '設計図と無料ダウンロードへ',
      toolBannerEyebrow: '無料インタラクティブツール',
      toolBannerTitle: '越境EC利益・損益分岐ROAS＆AIコスト計算機',
      toolBannerDesc:
        '広告出稿前の損益分岐ROAS、銀行送金の隠れた為替手数料ロス、Make/Zapier/セルフホストn8nの月額差を30秒で試算できます。',
      launchCalc: '計算ツールを開く',
      buildSkill: 'SKILL.mdを作成',
      stackEyebrow: '検証済み3層スタック',
      stackTitle: '自動化を支える厳選ツール',
      viewAllTools: '全ツールを見る',
      compareEyebrow: '契約前の徹底比較',
      compareTitle: '主要ツール比較ガイド',
      allComparisons: '全10件の比較を見る',
      readVerdict: '結論を読む',
      nlEyebrow: '毎週火曜の越境AI配信',
      nlTitle: '毎週1つ、即戦力のAIスキル＆ワークフローをお届け',
      nlDesc:
        '無駄なし。コピペできるSKILL.md、Make/n8n用JSONテンプレート、リアルな運用コスト内訳を配信します。',
      nlPlaceholder: 'founder@yourstore.com',
      nlButton: '無料で受け取る',
      nlSuccess: '登録完了！セットアップ手順メールをご確認ください。',
      nlNote: '毎週無料配信。ワンクリックでいつでも解除できます。',
    },
    blueprintCommon: {
      disclosurePrefix: 'アフィリエイト開示：',
      disclosureBody:
        '本ガイドには実際にワークフローで使用しているツールへのアフィリエイトリンクが含まれます。経由登録による追加費用は一切発生しません。',
      readFullDisclosure: '開示方針を読む',
      timeSaved: '削減時間',
      runningCost: '月額運用費',
      setupTime: '導入目安',
      freeAssets: '無料素材',
      btnSetupStack: '1. 必要ツールを準備する',
      btnGrabAssets: '2. 無料SKILL.md＆JSONを取得',
      btnEstimateRoi: 'ROIを試算する',
      step1Eyebrow: 'ステップ1 · 3層必須スタック',
      step2Eyebrow: 'ステップ2 · 100%無料ダウンロード',
      copySkill: 'SKILL.mdをコピー',
      copied: 'コピーしました！',
      downloadMd: '.mdをダウンロード',
      downloadN8n: 'n8n JSONを保存',
      downloadMake: 'Make JSONを保存',
      downloadCsv: 'CSVテンプレートを保存',
      faqTitle: 'よくある質問（FAQ）',
      backHome: 'トップへ戻る',
      notFoundTitle: 'ページが見つかりません',
      notFoundDesc:
        'お探しのページは存在しません。無料のAIブループリントや計算ツールをご覧ください。',
    },
    calculators: {
      badge: '完全無料 · ブラウザ内で完結（データ送信なし）',
      title: '越境EC利益・ROAS＆AI自動化コスト計算機',
      subtitle:
        '広告テスト前の利益構造チェックと、Zapier・Make・セルフホストn8nの月額自動化コスト比較を即座に行えます。',
      tabProfit: '利益・損益分岐ROAS・為替ロス',
      tabStack: 'AI自動化スタック月額比較',
      unitEconomics: 'ストア単価・コスト設定',
      retailPrice: '販売価格 ($)',
      landedCost: '仕入れ＋送料原価 ($)',
      adCpa: '目標獲得単価 CPA ($)',
      monthlyOrders: '月間注文数',
      paymentFee: '決済手数料 (%)',
      bankFxMarkup: '銀行の為替上乗せ手数料 (%)',
      breakEvenRoas: '損益分岐ROAS',
      netProfitOrder: '1件あたり純利益',
      estMonthlyProfit: '月間見込み純利益',
      fxLeakTitle: '隠れた年間為替手数料ロス：',
      fxSaveCta: 'Wise Businessで為替コスト削減',
      shopifyCta: 'Shopifyストアを開設 ($1/月)',
      pipiadsPromptTitle: 'CPAを下げて勝ちクリエイティブを探すには？',
      pipiadsCta: 'Pipiadsで勝ち広告を分析',
      automationVolume: '月間自動化ボリューム',
      productsPerMonth: '月間リサーチ商品数',
      opsPerProduct: '1商品あたりの実行ステップ数',
      vaHourly: '外注スタッフ時給 ($/h)',
      recommendedBill: '推奨AIスタック月額',
      bestPickMake: 'おすすめ：Make.com',
      bestPickN8n: 'おすすめ：VPS版n8n',
    },
    skillGen: {
      badge: '無料ビルダー · Claude Code / Cursor / Antigravity / n8n対応',
      title: '越境EC専用 SKILL.md ジェネレーター',
      subtitle:
        'プラットフォーム・自動化目的・連携先を選ぶだけで、厳密なJSON出力仕様つきのSKILL.mdを数秒で自動生成します。',
      stepPlatform: '1. ECプラットフォーム',
      stepMission: '2. AIエージェントの役割',
      stepHub: '3. 出力・連携先ワークスペース',
      stepLang: '4. 対象マーケット言語',
      stepNiche: '5. ストアジャンル（任意）',
      recTitle: 'このスキルを自動化する推奨スタック',
      recDesc: '生成したSKILL.mdを以下のツールと繋ぐことで完全自動化できます。',
      getBlueprint: '対応JSONブループリントを見る',
    },
    compare: {
      badge: '2026年版・実戦ツール比較',
      title: '越境EC＆AIツール徹底比較',
      subtitle:
        '料金体系・無料枠・実際の自動化運用コストを並べて比較し、最適なSaaS選定をサポートします。',
      readFull: '比較記事と結論を読む',
      allComparisons: '比較一覧へ',
      quickVerdict: '結論まとめ（TL;DR）',
      pickWhen: 'おすすめ：',
      specTableTitle: '項目別スペック比較表',
      criteria: '比較項目',
      realWorldTitle: '実際の越境EC運用シナリオ',
      moreComparisons: 'その他の比較ガイド',
      compareBtn: '比較を見る',
    },
    stack: {
      badge: '2026年厳選スタック · アフィリエイト表記あり',
      title: '越境EC × AI 厳選テックスタック',
      subtitle:
        'NotionテンプレートやMake/n8nワークフローで実際に運用している23ツールを厳選。各カードから無料枠・トライアルを利用できます。',
      filter: '絞り込み：',
      allTools: 'すべて',
      catProd: '生産性・メール',
      catAi: 'AI・自動化',
      catCross: '越境ECツール',
      startsAt: '料金目安',
    },
    pro: {
      badge: '買い切り · 永久アップデート · 14日間返金保証',
      h1Start: '越境EC向け ',
      h1Highlight: 'AIエージェント＆業務OS',
      h1End: ' 完全パック',
      subtitle:
        '40時間以上の初期構築を短縮。15種以上のn8n/Makeワークフロー、10種の特化SKILL.md、Notion/ClickUp連携基盤と設定動画を一括入手できます。',
      buyCta: '今すぐ入手 — $39 買い切り',
      tryFreeCta: 'まずは無料版 #01 を試す',
      freeTierTitle: 'ずっと無料',
      proTierTitle: 'CrossBorderOS Proバンドル',
      bestValue: '最もお得 · ローンチ価格',
      exploreFree: '無料ブループリントを見る',
      unlockPro: 'Proバンドルを入手 ($39)',
    },
    disclosure: {
      badge: '透明性・コンプライアンス',
      title: 'FTCアフィリエイト開示＆プライバシーポリシー',
      s1Title: '1. アフィリエイト開示について',
      s2Title: '2. 編集の独立性',
      s3Title: '3. プライバシーとデータ取り扱い',
      s4Title: '4. 収益に関する免責事項',
    },
    newsletter: {
      invalidEmail: '有効なメールアドレスを入力してください。',
      networkError: '通信エラーが発生しました。少し待ってから再度お試しください。',
    },
  },
};
