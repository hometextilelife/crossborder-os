import type { RoutePath } from '../components/Navbar';

export interface ComparisonRow {
  feature: string;
  toolAValue: string;
  toolBValue: string;
  winner: 'A' | 'B' | 'tie';
}

export interface ComparisonArticle {
  slug: string;
  route: RoutePath;
  seoTitle: string;
  badge: string;
  headline: string;
  subheadline: string;
  toolAId: string;
  toolBId: string;
  /** 可选第三个补充推荐工具（如自托管 Hostinger VPS） */
  bonusToolId?: string;
  quickVerdict: {
    chooseA: string;
    chooseB: string;
    bottomLine: string;
  };
  tableRows: ComparisonRow[];
  realWorldScenario: string;
  relatedBlueprintRoute: RoutePath;
  relatedBlueprintLabel: string;
  faqs: { q: string; a: string }[];
}

export const COMPARISONS: ComparisonArticle[] = [
  {
    slug: 'make-vs-n8n',
    route: '/compare/make-vs-n8n',
    seoTitle: 'Make.com vs Self-Hosted n8n (2026) for Ecommerce AI Agents | CrossBorderOS',
    badge: 'AI Automation Showdown',
    headline: 'Make.com vs. n8n (Cloud & $5 Self-Hosted VPS) for Ecommerce AI Agents',
    subheadline:
      'An honest unit-economics breakdown for Shopify, TikTok Shop, and Amazon sellers deciding where to run daily product scraping, review mining, and AI workflows.',
    toolAId: 'make',
    toolBId: 'n8n',
    bonusToolId: 'hostinger',
    quickVerdict: {
      chooseA:
        'Choose Make.com if you want the fastest zero-code visual setup, run under 10,000 operations/month, and prefer zero server maintenance.',
      chooseB:
        'Choose n8n (Cloud or Self-Hosted on Hostinger VPS) if you scrape hundreds of products daily, need native multi-agent loops, or want unlimited runs for ~$4.99/mo.',
      bottomLine:
        'Start on Make.com Free Tier (1,000 ops/mo) to validate your first workflow in 15 minutes; migrate high-volume scraping agents to self-hosted n8n on a $4.99 Hostinger VPS once you scale.',
    },
    tableRows: [
      {
        feature: 'Entry Pricing',
        toolAValue: '$0/mo (1,000 free ops) -> $9/mo Core',
        toolBValue: '€20/mo Cloud or $4.99/mo Self-Hosted VPS',
        winner: 'tie',
      },
      {
        feature: 'Cost at 50,000 Ops / Month',
        toolAValue: '~$55–$65/mo',
        toolBValue: '$4.99/mo flat (Hostinger KVM VPS)',
        winner: 'B',
      },
      {
        feature: 'Beginner Learning Curve',
        toolAValue: 'Very easy drag-and-drop modules',
        toolBValue: 'Moderate (stronger for JSON & code nodes)',
        winner: 'A',
      },
      {
        feature: 'AI Agent & LLM Tool Calling',
        toolAValue: 'Good via HTTP / OpenAI / Anthropic modules',
        toolBValue: 'Best-in-class native AI Agent & Memory nodes',
        winner: 'B',
      },
      {
        feature: 'Notion & Shopify Integrations',
        toolAValue: 'Native 1-click OAuth modules',
        toolBValue: 'Native Notion + flexible Shopify REST/GraphQL',
        winner: 'A',
      },
      {
        feature: 'Best Blueprint Match',
        toolAValue: 'Playbook #01 (Notion Product Radar)',
        toolBValue: 'Playbook #02 (High-Volume UGC Matrix)',
        winner: 'tie',
      },
    ],
    realWorldScenario:
      'In our Notion Product Research Radar workflow (18 operations per product), scoring 50 products/month takes 900 ops—completely free on Make.com. Once you scale to 500 products/month (9,000+ ops) plus multilingual UGC dubbing, self-hosting our n8n template on a $4.99 Hostinger VPS cuts automation overhead by over 80% vs. Zapier or high-tier cloud plans.',
    relatedBlueprintRoute: '/blueprints/notion-ecom-radar-agent',
    relatedBlueprintLabel: 'Download Both Make & n8n JSON Blueprints in Playbook #01',
    faqs: [
      {
        q: 'Is self-hosting n8n on Hostinger VPS hard for non-developers?',
        a: 'No. Hostinger offers a 1-click n8n KVM VPS template that installs Docker, SSL, and n8n automatically in about 5 minutes—then you just import our .json workflow file.',
      },
      {
        q: 'Can I switch from Make.com to n8n later without rebuilding my stack?',
        a: 'Yes. All three CrossBorderOS playbooks ship with both Make.com and n8n JSON templates using the exact same Notion, ClickUp, Apify, and Shopify fields.',
      },
    ],
  },
  {
    slug: 'adspower-vs-multilogin',
    route: '/compare/adspower-vs-multilogin',
    seoTitle: 'AdsPower vs Multilogin (2026): Best Antidetect Browser for TikTok Shop & Global Matrices',
    badge: 'Cross-Border Multi-Account',
    headline: 'AdsPower vs. Multilogin (2026): Which Antidetect Browser Protects Global Store Matrices Best?',
    subheadline:
      'Comparing browser fingerprint isolation, built-in residential proxies, RPA automation, and monthly pricing for TikTok Shop, Meta Ads, and Amazon multi-region sellers.',
    toolAId: 'adspower',
    toolBId: 'multilogin',
    quickVerdict: {
      chooseA:
        'Choose AdsPower if you are a solo seller or lean matrix team wanting 5 free starter profiles, affordable scaling ($9/mo), and built-in no-code RPA warm-up scripts.',
      chooseB:
        'Choose Multilogin if you run high-spend agency ad accounts or enterprise storefronts and want built-in residential proxy traffic + hardened Mimic/Stealthfox engines out of the box.',
      bottomLine:
        'AdsPower wins on price-to-performance and beginner RPA automation; Multilogin wins for high-stakes ad accounts where built-in proxy hygiene and enterprise stability matter most.',
    },
    tableRows: [
      {
        feature: 'Free Tier / Starter Price',
        toolAValue: '5 Free Profiles Forever -> from $9/mo',
        toolBValue: 'Paid plans from €9–€29/mo (includes proxy GB)',
        winner: 'A',
      },
      {
        feature: 'Built-in Residential Proxies',
        toolAValue: 'Bring your own proxy (flexible)',
        toolBValue: 'Included directly inside subscription plans',
        winner: 'B',
      },
      {
        feature: 'Built-in No-Code RPA Automation',
        toolAValue: 'Yes — visual RPA templates for account warm-up',
        toolBValue: 'API / Selenium / Puppeteer / Playwright focused',
        winner: 'A',
      },
      {
        feature: 'Browser Engines',
        toolAValue: 'SunBrowser (Chromium) & FlowerBrowser (Firefox)',
        toolBValue: 'Mimic (Chromium) & Stealthfox (Firefox)',
        winner: 'tie',
      },
      {
        feature: 'Team Permissions & Cloud Sync',
        toolAValue: 'Granular role controls + Synchronizer',
        toolBValue: 'Enterprise workspaces & audit-ready isolation',
        winner: 'tie',
      },
    ],
    realWorldScenario:
      'When running our Playbook #02 Global UGC Matrix across US, Spain, and Germany, logging into regional TikTok Shop accounts from a normal Chrome window causes instant linkage flags. Starting with AdsPower’s 5 free profiles + clean country-matched residential proxies lets solo sellers test 3 markets safely on day one; agencies managing 50+ high-budget Meta/Google accounts often step up to Multilogin.',
    relatedBlueprintRoute: '/blueprints/global-ugc-matrix-agent',
    relatedBlueprintLabel: 'Open Playbook #02 + Download Multi-Account Tracker CSV',
    faqs: [
      {
        q: 'Do I still need proxies if I use an antidetect browser?',
        a: 'Yes. Antidetect browsers isolate your device fingerprint (Canvas, WebGL, fonts, timezone), while residential proxies provide the clean local IP address for each target country. Multilogin bundles proxy traffic directly; AdsPower lets you plug in any residential proxy provider.',
      },
      {
        q: 'Which is better for TikTok Shop multi-region account warm-up?',
        a: 'AdsPower is especially popular among TikTok Shop sellers thanks to its built-in visual RPA recorder and window synchronizer for routine browsing warm-ups.',
      },
    ],
  },
  {
    slug: 'notion-vs-clickup',
    route: '/compare/notion-vs-clickup',
    seoTitle: 'Notion vs ClickUp for Ecommerce AI Workflows & Cross-Border Teams (2026)',
    badge: 'Productivity Hub Showdown',
    headline: 'Notion vs. ClickUp: Which Command Center Fits Your AI-Powered Ecommerce Store?',
    subheadline:
      'Should your AI Agents write into a flexible Notion Product Radar or route priority support & defect tickets inside ClickUp? Here is how to pick the right hub.',
    toolAId: 'notion',
    toolBId: 'clickup',
    bonusToolId: 'monday',
    quickVerdict: {
      chooseA:
        'Choose Notion if you are a solo founder or content-led DTC brand building a visual Product Research Radar, creative swipe file, and SOP wiki.',
      chooseB:
        'Choose ClickUp if you manage multiple stores, VAs, customer support SLAs, and supplier defect escalations that require strict P0/P1 priorities and due dates.',
      bottomLine:
        'Use Notion as your Creative & Product Research brain (Playbook #01), and use ClickUp (or monday.com) as your high-velocity Ops & Support Ticket board (Playbook #03).',
    },
    tableRows: [
      {
        feature: 'Best Ecommerce Use Case',
        toolAValue: 'Product Radar DB, Ad Swipe File, Brand Wiki',
        toolBValue: 'CS Ticket Triage, Supplier Ops, VA Task SLAs',
        winner: 'tie',
      },
      {
        feature: 'AI Automation API Friendliness',
        toolAValue: 'Clean REST API + native Make/n8n nodes',
        toolBValue: 'Rich task API with priority flags, tags & assignees',
        winner: 'tie',
      },
      {
        feature: 'Database & Visual Aesthetics',
        toolAValue: 'Best-in-class galleries, docs + DB hybrid',
        toolBValue: 'Strong Kanban, List, Gantt & Workload views',
        winner: 'A',
      },
      {
        feature: 'Team Accountability & Priorities',
        toolAValue: 'Basic unless manually configured',
        toolBValue: 'Built-in Urgent/High/Normal flags + time tracking',
        winner: 'B',
      },
      {
        feature: 'Starting Paid Plan',
        toolAValue: 'Free -> $10/seat/mo (Plus)',
        toolBValue: 'Free Forever -> $7/seat/mo (Unlimited)',
        winner: 'B',
      },
    ],
    realWorldScenario:
      'Many scaling cross-border sellers actually pair both: Notion holds evergreen product intelligence, winning hooks, and store SOPs (easy to share and read), while ClickUp runs daily execution where P0 negative review spikes and FX alerts cannot be missed.',
    relatedBlueprintRoute: '/blueprints/crossborder-ops-finance-os',
    relatedBlueprintLabel: 'See ClickUp Live in Playbook #03 (Ops & FX OS)',
    faqs: [
      {
        q: 'Can Make.com and n8n sync directly with both Notion and ClickUp?',
        a: 'Yes. Both platforms have rock-solid APIs and native integrations in Make and n8n. You can even trigger a ClickUp task automatically whenever a Notion Product Radar card moves to "Approved".',
      },
      {
        q: 'When should a team consider monday.com instead?',
        a: 'If your operations revolve around complex multi-warehouse inventory timelines, supplier lead times, and visual executive dashboards, monday.com is a strong alternative to ClickUp.',
      },
    ],
  },
  {
    slug: 'apify-vs-firecrawl',
    route: '/compare/apify-vs-firecrawl',
    seoTitle: 'Apify vs Firecrawl (2026): Best Web Scraping API for Ecommerce AI Agents & MCP',
    badge: 'AI Data & MCP Scraping',
    headline: 'Apify vs. Firecrawl: Which Scraping Layer Should Feed Your Ecommerce AI Agents?',
    subheadline:
      'Comparing structured marketplace Actors (Amazon, TikTok, Shopify) against LLM-ready Markdown extraction for AI review mining, competitor tracking, and GEO audits.',
    toolAId: 'apify',
    toolBId: 'firecrawl',
    quickVerdict: {
      chooseA:
        'Choose Apify when you need pre-built, battle-tested marketplace Actors for Amazon reviews, TikTok trends, Instagram, Google Maps, or large-scale catalog scraping.',
      chooseB:
        'Choose Firecrawl when you want to turn any competitor Shopify page, help center, or blog URL into ultra-clean LLM Markdown in 1 API call (or plug directly into Claude/Cursor via MCP).',
      bottomLine:
        'Use Apify for structured marketplace data (Amazon/TikTok/Shopify catalogs) and Firecrawl for clean page-to-Markdown reading & MCP agent research.',
    },
    tableRows: [
      {
        feature: 'Core Superpower',
        toolAValue: '3,000+ ready-made Actors (Amazon, TikTok, IG)',
        toolBValue: 'Instant URL-to-Clean-Markdown built for LLMs',
        winner: 'tie',
      },
      {
        feature: 'Free Starter Credits',
        toolAValue: '$5/mo free credits every month forever',
        toolBValue: '500 free page credits to start',
        winner: 'A',
      },
      {
        feature: 'Token Savings for AI Agents',
        toolAValue: 'Outputs structured JSON fields directly',
        toolBValue: 'Strips nav/footer bloat -> cuts LLM tokens 60–80%',
        winner: 'B',
      },
      {
        feature: 'MCP & Coding Agent Ecosystem',
        toolAValue: 'Official Apify MCP Server available',
        toolBValue: 'Native Firecrawl MCP widely used in Cursor/Claude',
        winner: 'tie',
      },
      {
        feature: 'Best Blueprint Match',
        toolAValue: 'Playbook #01 (Amazon/Shopify Review Mining)',
        toolBValue: 'Playbook #03 (Competitor & Review Markdown Watch)',
        winner: 'tie',
      },
    ],
    realWorldScenario:
      'Scraping 50 Amazon 1–3 star reviews reliably requires anti-bot handling and pagination—Apify’s dedicated E-commerce Actors solve that out of the box on its $5 free monthly tier. Meanwhile, monitoring competitor Shopify landing pages for price changes or feeding clean product copy into an AI Skill is fastest and cleanest with Firecrawl.',
    relatedBlueprintRoute: '/blueprints/notion-ecom-radar-agent',
    relatedBlueprintLabel: 'See Apify & Firecrawl in Action Across Our Free Blueprints',
    faqs: [
      {
        q: 'How many products can I scrape on Apify’s $5/mo free tier?',
        a: 'Depending on the Actor and review depth (e.g., 30–50 reviews per product), $5 in monthly Apify platform credits typically covers 100–250 product lookups—plenty to validate your first winning products for free.',
      },
      {
        q: 'Why not just use a basic HTTP GET request in n8n or Make?',
        a: 'Most modern Shopify stores, Amazon listings, and TikTok pages render via JavaScript or block raw datacenter IPs. Apify and Firecrawl handle headless rendering and proxies automatically so your workflow does not break overnight.',
      },
    ],
  },
  {
    slug: 'wise-vs-payoneer',
    route: '/compare/wise-vs-payoneer',
    seoTitle: 'Wise Business vs Payoneer (2026): Lowest FX Fees for Shopify & Amazon Sellers',
    badge: 'Cross-Border Payouts & FX',
    headline: 'Wise Business vs. Payoneer (2026): Which Global Account Protects Your Ecommerce Margins?',
    subheadline:
      'Comparing mid-market FX rates, hidden withdrawal markups, Amazon/Shopify settlement compatibility, and annual fee savings on $300k+ cross-border revenue.',
    toolAId: 'wise',
    toolBId: 'payoneer',
    quickVerdict: {
      chooseA:
        'Choose Wise Business if you want transparent mid-market exchange rates (~0.35%–0.6%), fast international supplier wires, and zero surprise FX spread on Shopify/Stripe payouts.',
      chooseB:
        'Choose Payoneer if you sell heavily on multi-country marketplaces (Amazon, Walmart, Shopee) that offer native Payoneer payout rails and free supplier-to-supplier Payoneer transfers.',
      bottomLine:
        'Many 7-figure sellers hold both: use Wise Business as your low-FX primary treasury for Shopify & supplier wires, and keep Payoneer as a backup rail for marketplace settlements.',
    },
    tableRows: [
      {
        feature: 'FX Conversion Markup',
        toolAValue: 'True mid-market rate + ~0.35%–0.6% transparent fee',
        toolBValue: 'Up to 2%–3% above mid-market on withdrawals',
        winner: 'A',
      },
      {
        feature: 'Annual Fee on $300k Multi-Currency Flow',
        toolAValue: '~$1,350–$1,800 total',
        toolBValue: '~$6,000–$9,000 total (depends on volume tier)',
        winner: 'A',
      },
      {
        feature: 'Amazon & Marketplace Native Integration',
        toolAValue: 'Local USD/EUR/GBP/AUD bank details accepted',
        toolBValue: 'Deepest native 1-click marketplace partner network',
        winner: 'B',
      },
      {
        feature: 'Supplier & Contractor Payouts',
        toolAValue: 'Ultra-cheap international transfers in 40+ currencies',
        toolBValue: 'Free Payoneer-to-Payoneer transfers',
        winner: 'tie',
      },
      {
        feature: 'API & Finance Automation',
        toolAValue: 'Clean REST API + Webhooks for n8n/Make margin alerts',
        toolBValue: 'Limited for small solo accounts',
        winner: 'A',
      },
    ],
    realWorldScenario:
      'On $25,000/month in cross-border EUR/GBP/USD payouts, saving just 2.5% in FX conversion fees puts $7,500/year straight back into net profit—more than covering your entire AI Agent & SaaS tech stack for 5 years. Test your exact numbers in our Free FX Leakage Calculator.',
    relatedBlueprintRoute: '/tools/calculators',
    relatedBlueprintLabel: 'Calculate Your Exact Annual FX Fee Savings Now',
    faqs: [
      {
        q: 'Can Shopify and Amazon pay out directly into a Wise Business account?',
        a: 'Yes. Wise Business provides local receiving bank account numbers in USD, EUR (IBAN), GBP, AUD, CAD, and more—which you can plug directly into Shopify Payouts and Amazon Seller Central.',
      },
      {
        q: 'Is it worth holding both Wise Business and Payoneer?',
        a: 'Yes. Having redundant multi-currency accounts prevents cash-flow freezes during peak Q4 volume and lets you route every payout through whichever rail has the lowest spread for that currency pair.',
      },
    ],
  },
];
