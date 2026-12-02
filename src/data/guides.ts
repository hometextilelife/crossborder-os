import type { RoutePath } from '../components/Navbar';

export interface GuideSection {
  heading: string;
  body: string;
  bullets?: string[];
  codeSnippet?: string;
  recommendedToolIds?: string[];
}

export interface GuideArticle {
  slug: string;
  route: RoutePath;
  kind: 'how-to' | 'best-of';
  badge: string;
  seoTitle: string;
  headline: string;
  subheadline: string;
  readTime: string;
  updatedAt: string;
  tldr: string;
  featuredToolIds: string[];
  sections: GuideSection[];
  relatedBlueprintRoute: RoutePath;
  relatedBlueprintLabel: string;
  faqs: { q: string; a: string }[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: 'self-host-n8n-hostinger-vps',
    route: '/guides/self-host-n8n-hostinger-vps',
    kind: 'how-to',
    badge: 'How-To Guide · Save $150/mo',
    seoTitle: 'How to Self-Host n8n on a $4.99 Hostinger VPS in 10 Minutes (2026 Guide)',
    headline: 'How to Self-Host n8n on a $4.99 Hostinger VPS in 10 Minutes (Zero DevOps)',
    subheadline:
      'Run unlimited ecommerce AI Agents, daily Apify review scrapers, and Notion/Shopify syncs for a flat $4.99/mo instead of paying $99–$229/mo in Zapier task overages.',
    readTime: '6 min read',
    updatedAt: 'Updated 2026',
    tldr: 'Pick Hostinger KVM 1 or KVM 2, select the official 1-click "n8n" OS template during onboarding, point a subdomain (e.g. n8n.yourstore.com) via A-record, and import our free JSON blueprints. Total setup takes ~10 minutes with unlimited workflow executions.',
    featuredToolIds: ['hostinger', 'n8n', 'apify'],
    sections: [
      {
        heading: '1. Why Ecommerce Sellers Outgrow Per-Task Billing Fast',
        body: 'Scraping 100 competitor products per week, parsing 50 reviews each, scoring with an LLM, and syncing to Notion/Shopify easily burns 10,000–30,000 tasks per month. On Zapier that costs $130–$230/mo. On a self-hosted n8n KVM VPS, your bill stays flat at ~$4.99–$6.99/mo regardless of execution count.',
        bullets: [
          'KVM 1 (1 vCPU, 4 GB RAM) easily handles 3–5 concurrent ecommerce AI Agents.',
          'KVM 2 (2 vCPU, 8 GB RAM) is ideal if you run Puppeteer/headless tasks alongside n8n.',
          'No per-step tax: loop through 500 Amazon reviews in a single workflow without worrying about quotas.',
        ],
        recommendedToolIds: ['hostinger', 'n8n'],
      },
      {
        heading: '2. 1-Click Deployment Steps on Hostinger',
        body: 'You do not need to manually write Docker Compose files from scratch. During Hostinger VPS onboarding, choose the pre-built n8n application template:',
        bullets: [
          'Step A: Launch Hostinger KVM 1 or KVM 2 and choose Ubuntu + n8n 1-Click Template.',
          'Step B: Set a strong root password and wait ~3 minutes for Docker & SSL provisioning.',
          'Step C: Point an A-record (e.g. automation.yourdomain.com) to your VPS IPv4 address.',
          'Step D: Open your n8n dashboard, create your owner account, and import any CrossBorderOS .json workflow.',
        ],
        codeSnippet: `# Optional: Check container health or update n8n anytime via SSH
docker compose ps
docker compose pull && docker compose up -d`,
      },
      {
        heading: '3. Production Security Checklist Before Going Live',
        body: 'Always protect your webhook URLs and API keys when running live Shopify or Wise automations:',
        bullets: [
          'Enable HTTPS with Let’s Encrypt (configured automatically by Hostinger’s template).',
          'Add Header Auth secret tokens on every Webhook trigger node.',
          'Enable automated weekly VPS snapshots so you never lose credentials or workflow versions.',
        ],
        recommendedToolIds: ['hostinger', 'apify'],
      },
    ],
    relatedBlueprintRoute: '/blueprints/notion-ecom-radar-agent',
    relatedBlueprintLabel: 'Import Playbook #01 n8n JSON onto Your New VPS',
    faqs: [
      {
        q: 'Is Hostinger KVM 1 enough for all 3 CrossBorderOS AI Agent blueprints?',
        a: 'Yes. Because heavy scraping is offloaded to Apify/Firecrawl and LLM inference runs via OpenAI/Anthropic APIs, n8n itself uses very little CPU/RAM—4 GB RAM easily runs all 3 playbooks 24/7.',
      },
      {
        q: 'When should I choose n8n Cloud instead of self-hosting?',
        a: 'Choose n8n Cloud if you want zero server responsibility, managed upgrades, and official SLA support out of the box.',
      },
    ],
  },
  {
    slug: 'notion-to-shopify-make-automation',
    route: '/guides/notion-to-shopify-make-automation',
    kind: 'how-to',
    badge: 'How-To Guide · No-Code',
    seoTitle: 'How to Connect Notion to Shopify Using Make.com (Zero-Code 2026 Tutorial)',
    headline: 'How to Connect Notion to Shopify Using Make.com in 15 Minutes (Zero Code)',
    subheadline:
      'Turn your Notion Product Research database into a 1-click Shopify product launcher so approved winning products automatically create draft listings with SEO copy.',
    readTime: '5 min read',
    updatedAt: 'Updated 2026',
    tldr: 'Duplicate our 7-column Notion Product Radar CSV, create a Make.com scenario watching Status = "Approved", map Title / HTML Description / Tags to Shopify Admin API (or native Shopify module), and keep status set to "draft" for final photo review.',
    featuredToolIds: ['notion', 'make', 'shopify'],
    sections: [
      {
        heading: '1. Structure Your Notion Database First',
        body: 'Clean database properties prevent broken automations. Import our starter CSV into Notion so you have consistent fields for Product Name, Score, Verdict, Top Complaints, Shopify Draft Copy, and Status.',
        recommendedToolIds: ['notion'],
      },
      {
        heading: '2. Wire the 3-Module Make.com Bridge',
        body: 'On Make.com’s free tier (1,000 operations/month), create a scenario using our downloadable blueprint:',
        bullets: [
          'Module 1 — Notion "Watch Database Items": Filter where Status equals "Approved".',
          'Module 2 — Optional AI Formatter: Convert your Notion notes into clean HTML bullets + 3 GEO-ready FAQs.',
          'Module 3 — Shopify "Create a Product": Map title, body_html, product_type, and set status = "draft" so nothing goes live before you upload studio photos.',
        ],
        recommendedToolIds: ['make', 'shopify'],
      },
      {
        heading: '3. Common Pitfalls & Quick Fixes',
        body: 'If Make returns a 401 or 403 error from Shopify, verify your Custom App Admin API scopes include `write_products`. Always map a Notion checkbox or "Synced" status at the end so the same product is never duplicated.',
      },
    ],
    relatedBlueprintRoute: '/blueprints/notion-ecom-radar-agent',
    relatedBlueprintLabel: 'Download the Free Make.com Blueprint + Notion CSV',
    faqs: [
      {
        q: 'Does the Make.com free plan support both Notion and Shopify?',
        a: 'Yes. Make’s free plan includes 1,000 operations/month and native Notion + HTTP/Shopify modules—plenty for launching 50+ tested products every month.',
      },
      {
        q: 'Can I push product images from Notion to Shopify automatically too?',
        a: 'Yes. Store public image URLs in a Notion URL property and pass them into Shopify’s `images: [{ src }]` array inside Make.',
      },
    ],
  },
  {
    slug: 'save-shopify-amazon-fx-fees-wise',
    route: '/guides/save-shopify-amazon-fx-fees-wise',
    kind: 'how-to',
    badge: 'How-To Guide · Margin Defense',
    seoTitle: 'How to Stop Losing 3% on Shopify & Amazon EUR/GBP Payouts with Wise Business',
    headline: 'How to Stop Losing 3% on Shopify & Amazon International Payouts (Wise Setup)',
    subheadline:
      'A step-by-step margin audit showing how cross-border sellers recover $5,000–$12,000/year by routing USD, EUR, and GBP settlements through local Wise Business accounts.',
    readTime: '5 min read',
    updatedAt: 'Updated 2026',
    tldr: 'Never let Amazon or Shopify auto-convert EUR/GBP payouts into your home bank account at 2.5%–3.5% hidden FX markups. Open local receiving bank details in Wise Business (USD/EUR/GBP/AUD), connect them directly in Seller Central & Shopify Payouts, and convert only when needed at ~0.45% mid-market rates.',
    featuredToolIds: ['wise', 'payoneer', 'shopify'],
    sections: [
      {
        heading: '1. Where the Hidden 3% Margin Leak Happens',
        body: 'When a German customer pays €50 on your Shopify or Amazon EU store, default bank payout rails force an instant currency conversion with a 2.5%–3.8% spread buried inside the exchange rate. On $300,000 in annual multi-currency sales, that quietly deletes ~$9,600 in pure net profit.',
        recommendedToolIds: ['wise'],
      },
      {
        heading: '2. 3-Step Local Currency Routing Setup',
        body: 'Fix the leak in under 20 minutes without changing your storefront checkout:',
        bullets: [
          'Step 1: Open Wise Business and activate local receiving accounts (US Routing/Account, EU IBAN, UK Sort Code, AUD BSB).',
          'Step 2: In Shopify Settings -> Payments -> Payout Bank Account (and Amazon Seller Central Deposit Methods), assign the matching local currency account for each region.',
          'Step 3: Pay overseas suppliers and ad invoices directly from your USD/EUR balances—avoiding double currency conversions completely.',
        ],
        recommendedToolIds: ['wise', 'payoneer'],
      },
      {
        heading: '3. Automate Ongoing FX Spread Alerts',
        body: 'Pair your payout tracking with our Playbook #03 Ops & Finance Agent so any settlement spread over 1.5% automatically triggers a P0 Finance alert in ClickUp.',
      },
    ],
    relatedBlueprintRoute: '/tools/calculators',
    relatedBlueprintLabel: 'Calculate Your Exact Annual FX Savings Now',
    faqs: [
      {
        q: 'Does Amazon Seller Central accept Wise Business local bank details?',
        a: 'Yes. Wise is an officially recognized Payment Service Provider (PSP) on Amazon Seller Central across US, UK, EU, Canada, Australia, and Japan marketplaces.',
      },
      {
        q: 'Should I also keep Payoneer as a backup payout rail?',
        a: 'Yes. Holding both Wise Business (lowest mid-market FX) and Payoneer (native marketplace integrations & free Payoneer-to-Payoneer supplier payouts) gives multi-channel sellers ideal redundancy.',
      },
    ],
  },
  {
    slug: 'best-ai-agents-for-shopify',
    route: '/guides/best-ai-agents-for-shopify',
    kind: 'best-of',
    badge: '2026 Roundup · Shopify',
    seoTitle: 'Best AI Agents & Automation Tools for Shopify Sellers (2026 Tested Stack)',
    headline: 'Best AI Agents & Automation Tools for Shopify Sellers in 2026',
    subheadline:
      'Skip bloated $300/mo "all-in-one" AI apps. These 5 modular tools let solo Shopify founders automate product research, review mining, UGC localization, and retention.',
    readTime: '7 min read',
    updatedAt: 'Updated 2026',
    tldr: 'Best visual builder: Make.com. Best high-volume self-hosted engine: n8n on Hostinger VPS. Best review scraper: Apify. Best AI inbox teammate: Lindy. Best store foundation: Shopify.',
    featuredToolIds: ['make', 'n8n', 'apify', 'lindy', 'shopify'],
    sections: [
      {
        heading: '1. Make.com — Best Visual Automation Builder for Non-Coders',
        body: 'Make gives Shopify founders the fastest path from idea to live AI Agent. With 1,000 free monthly operations and native Notion, OpenAI, and Shopify modules, you can launch automated product drafting in 15 minutes.',
        recommendedToolIds: ['make', 'notion'],
      },
      {
        heading: '2. n8n (+ Hostinger VPS) — Best for High-Volume AI Scraping Agents',
        body: 'When your store scales to hundreds of daily competitor checks or multi-agent loops, self-hosting n8n on a $4.99 Hostinger VPS gives you native LangChain/LLM agent nodes with zero per-task overage fees.',
        recommendedToolIds: ['n8n', 'hostinger'],
      },
      {
        heading: '3. Apify & Firecrawl — Best Clean Data Feeds for AI Product Copy',
        body: 'AI agents are only as good as the competitor data you feed them. Use Apify Actors to pull structured Amazon/TikTok reviews, and Firecrawl to turn competitor Shopify landing pages into clean LLM Markdown.',
        recommendedToolIds: ['apify', 'firecrawl'],
      },
      {
        heading: '4. Lindy & beehiiv — Best for Support Triage & Zero-CPA Retention',
        body: 'Use Lindy to monitor customer support emails and draft replies for 5-second approval, and route every winning ad hook into automated beehiiv broadcasts so rising Meta/TikTok CPAs never crush your margins.',
        recommendedToolIds: ['lindy', 'beehiiv'],
      },
    ],
    relatedBlueprintRoute: '/blueprints/notion-ecom-radar-agent',
    relatedBlueprintLabel: 'Grab Playbook #01 Free Shopify Automation Templates',
    faqs: [
      {
        q: 'How much does a complete lean Shopify AI Agent stack cost per month?',
        a: 'Starting on Make.com Free Tier + Apify $5/mo free credits + Notion Free + lightweight LLM API calls costs under $15–$20/month in total.',
      },
    ],
  },
  {
    slug: 'best-antidetect-browsers-tiktok-shop',
    route: '/guides/best-antidetect-browsers-tiktok-shop',
    kind: 'best-of',
    badge: '2026 Roundup · Multi-Account',
    seoTitle: 'Best Antidetect Browsers for TikTok Shop & Multi-Region Matrices (2026)',
    headline: 'Best Antidetect Browsers for TikTok Shop, Meta Ads & Multi-Region Stores (2026)',
    subheadline:
      'Protect your regional US, UK, EU, and LatAm storefronts from linked-account shadowbans with clean browser fingerprint isolation and proxy hygiene.',
    readTime: '5 min read',
    updatedAt: 'Updated 2026',
    tldr: 'Best overall value & no-code RPA warm-up: AdsPower (5 free profiles). Best enterprise stability with built-in residential proxies: Multilogin.',
    featuredToolIds: ['adspower', 'multilogin', 'pipiads'],
    sections: [
      {
        heading: '1. AdsPower — Best Value & Built-In RPA for Solo & Matrix Teams',
        body: 'AdsPower stands out for cross-border TikTok Shop and Meta Ads operators thanks to its generous 5 free starter profiles, affordable scaling tiers ($9/mo), window synchronizer, and built-in visual RPA recorder for safe account warm-up.',
        recommendedToolIds: ['adspower'],
      },
      {
        heading: '2. Multilogin — Best Enterprise Isolation with Built-In Proxies',
        body: 'For agencies and high-spend DTC brands managing dozens of high-trust ad accounts, Multilogin eliminates external proxy setup by bundling residential proxy traffic directly inside hardened Mimic (Chromium) and Stealthfox (Firefox) profiles.',
        recommendedToolIds: ['multilogin'],
      },
      {
        heading: '3. The Golden Rules of Multi-Region Account Safety',
        body: 'No antidetect browser alone saves sloppy operational habits:',
        bullets: [
          'Always match 1 dedicated residential IP per regional storefront/TikTok profile.',
          'Never reuse the same virtual card, phone number, or identical raw video hash across linked regional accounts (re-render with localized ElevenLabs audio).',
          'Track every profile ID, proxy country, and warm-up schedule in a central matrix sheet.',
        ],
        recommendedToolIds: ['elevenlabs', 'heygen'],
      },
    ],
    relatedBlueprintRoute: '/blueprints/global-ugc-matrix-agent',
    relatedBlueprintLabel: 'Download Our Multi-Region Matrix Tracker CSV in Playbook #02',
    faqs: [
      {
        q: 'Is using an antidetect browser legal for ecommerce businesses?',
        a: 'Yes. Legitimate cross-border brands use browser isolation daily so regional marketing teams, agencies, and VAs can manage separate country storefronts (e.g., US, DE, ES) without triggering automated cross-account security lockouts.',
      },
    ],
  },
  {
    slug: 'best-notion-clickup-templates-ecommerce',
    route: '/guides/best-notion-clickup-templates-ecommerce',
    kind: 'best-of',
    badge: '2026 Roundup · Templates',
    seoTitle: 'Best Free Notion & ClickUp Templates for Ecommerce Operations (2026)',
    headline: 'Best Free Notion & ClickUp Templates for Cross-Border Ecommerce Teams (2026)',
    subheadline:
      'Replace chaotic spreadsheets with API-ready Notion and ClickUp boards built to receive automated AI Agent research, defect alerts, and localized content pipelines.',
    readTime: '5 min read',
    updatedAt: 'Updated 2026',
    tldr: 'Use Notion for your visual Product Research Radar & creative swipe files; use ClickUp (or monday.com) for P0 negative-review escalations, supplier tracking, and VA SLA management.',
    featuredToolIds: ['notion', 'clickup', 'monday'],
    sections: [
      {
        heading: '1. Notion Product Research Radar (Free CSV + AI Schema)',
        body: 'Designed with 7 clean database columns (Product Name, Viability Score 0–100, Verdict, Top 3 Complaints, Shopify Draft Copy, Source Ad URL, Status) so Make.com and n8n can populate winning products automatically every morning.',
        recommendedToolIds: ['notion', 'make'],
      },
      {
        heading: '2. ClickUp Multi-Store Ops & FX Margin Triage Board',
        body: 'Built for growing Amazon FBA and multi-store Shopify teams. Incoming 1-star review spikes, customs delays, and bank FX spread alerts route straight into color-coded P0/P1/P2 ClickUp tasks with pre-drafted native customer replies.',
        recommendedToolIds: ['clickup', 'firecrawl'],
      },
      {
        heading: '3. Multi-Region UGC Matrix & Content Calendar',
        body: 'Works in Notion, ClickUp, or monday.com to coordinate US, Spanish, and German video renders, AdsPower profile assignments, and weekly beehiiv email broadcasts without missed drops.',
        recommendedToolIds: ['monday', 'beehiiv'],
      },
    ],
    relatedBlueprintRoute: '/blueprints/crossborder-ops-finance-os',
    relatedBlueprintLabel: 'Download Free Notion, ClickUp & Matrix CSV Templates',
    faqs: [
      {
        q: 'Are all three CrossBorderOS CSV templates really free to import?',
        a: 'Yes. Every blueprint page includes direct 1-click CSV downloads ready to import into Notion, ClickUp, monday.com, or Google Sheets with zero paywall.',
      },
    ],
  },
];
