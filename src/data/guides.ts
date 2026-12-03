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
  {
    slug: 'verify-chinese-supplier-before-wiring-deposit',
    route: '/guides/verify-chinese-supplier-before-wiring-deposit',
    kind: 'how-to',
    badge: 'How-To Guide · Pre-Wire Due Diligence',
    seoTitle:
      'How to Verify a Chinese Supplier Before Wiring Your Deposit (Factory vs. Trading Company Guide)',
    headline:
      'How to Verify a Chinese Supplier Before Wiring Your Deposit (Factory vs. Export Subsidiary)',
    subheadline:
      'A practical, evidence-based due-diligence guide for Shopify brands and Amazon FBA buyers: check Chinese corporate registries, distinguish legitimate factory export arms from blind brokers, and lock in safe payment terms.',
    readTime: '7 min read',
    updatedAt: 'Updated 2026',
    tldr: 'Never rely solely on English trade names or marketplace badges. Collect the supplier’s 18-digit Unified Social Credit Code, inspect statutory business scope and shareholder linkages to parent plants, screen 3-year court enforcement records, and confirm SWIFT beneficiary match before wiring a deposit.',
    featuredToolIds: ['wise', 'payoneer'],
    sections: [
      {
        heading: '1. Why Marketplace Badges & English Names Are Not Enough',
        body: 'In China, only the official Chinese legal entity name and 18-digit Unified Social Credit Code are legally binding. Two completely different companies can use nearly identical English names on Alibaba or Proforma Invoices.',
        bullets: [
          'Always request a clear photo or scan of the Chinese Business License (营业执照).',
          'Check whether the registered address sits inside an industrial park/workshop or a commercial office suite.',
          'Read the statutory Business Scope (经营范围) carefully for explicit "manufacturing / processing" (生产、制造、加工) vs. pure "wholesale / import & export".',
        ],
      },
      {
        heading: '2. Avoid the "Low Headcount = Fake Factory" Trap',
        body: 'A common mistake among overseas buyers is immediately dismissing a supplier whose annual report lists only 3–5 social-security employees. Many legitimate Chinese factories set up a dedicated export subsidiary to handle foreign currency settlement and VAT export rebates while manufacturing workers remain registered under the parent factory.',
        bullets: [
          'Do not jump to conclusions from single-entity headcount alone—always cross-check common shareholders and legal representatives.',
          'If the export subsidiary shares controlling ownership with an active domestic plant, ask for a written production confirmation stamped by the plant.',
          'If no corporate linkage exists, recognize you are negotiating with an independent trading intermediary and price-check against verified industrial-cluster plants.',
        ],
      },
      {
        heading: '3. Three Pre-Wire Red Flags That Should Pause Your Deposit',
        body: 'Before wiring $10,000+ via Wise Business or SWIFT, verify three non-negotiable safety checks:',
        bullets: [
          'Bank beneficiary mismatch: Never wire to a personal account or an unrelated third-party offshore shell without written bilateral authorization.',
          'Active court enforcement or dishonest judgment-debtor flags (失信被执行人) inside China’s public judicial registries.',
          'Refusal to perform a 10-minute uncut live video walkthrough from the exterior factory gate nameplate onto the active production line.',
        ],
        recommendedToolIds: ['wise'],
      },
    ],
    relatedBlueprintRoute: '/supplier-verification',
    relatedBlueprintLabel: 'Order Independent Supplier Verification ($299 Pilot) or View Sample',
    faqs: [
      {
        q: 'Can I run a quick pre-wire check myself before paying for a full dossier?',
        a: 'Yes. Use our free 60-second China Supplier Pre-Wire Risk Self-Check tool to score your current supplier across 8 practical checks and export a custom pre-wire checklist.',
      },
      {
        q: 'When is independent supplier verification worth $299?',
        a: 'Whenever your first order or deposit + tooling exceeds $10,000 with an unvisited supplier, confirming real factory linkage and clean judicial records protects far more capital than the cost of a verification report.',
      },
    ],
  },
  {
    slug: 'alibaba-verified-supplier-limits-due-diligence',
    route: '/guides/alibaba-verified-supplier-limits-due-diligence',
    kind: 'how-to',
    badge: 'How-To Guide · Sourcing Reality',
    seoTitle:
      'Alibaba Verified Supplier Badge Limits: What Independent China Due Diligence Catches (2026)',
    headline:
      'Alibaba Verified Supplier vs. Independent Registry Checks: What Badges Actually Miss',
    subheadline:
      'Why a blue "Verified" badge or Trade Assurance profile does not confirm direct manufacturing ownership, clean court enforcement history, or bank-account alignment before you wire a deposit.',
    readTime: '6 min read',
    updatedAt: 'Updated 2026',
    tldr: 'Marketplace verification badges confirm a paid membership and a point-in-time third-party profile check—they do not continuously track Chinese court enforcements, zero paid-in capital trading arms, or last-minute offshore bank switches. Pair marketplace screening with independent Chinese public-registry verification before wiring $10,000+.',
    featuredToolIds: ['wise', 'payoneer'],
    sections: [
      {
        heading: '1. What an Alibaba Verified Badge Actually Confirms (and What It Doesn’t)',
        body: 'Third-party inspection firms audit a supplier’s profile once per year for marketplace badges. While helpful for filtering obvious fake accounts, badges are paid marketing tiers and have three major blind spots for buyers placing real bulk orders:',
        bullets: [
          'Snapshot lag: A factory verified 9 months ago can enter severe cash-flow distress or court enforcement long before its badge expires.',
          'Trading company framing: An export company can legitimately hold a Verified Trading Company badge while presenting showroom photos that look like an owned factory.',
          'Off-platform payment exposure: Once negotiations move to WhatsApp/email and a Proforma Invoice (PI) is issued for direct T/T wire, Trade Assurance no longer protects mismatched bank accounts.',
        ],
      },
      {
        heading: '2. How to Cross-Check an Alibaba Storefront Against Official Chinese Registries',
        body: 'Before wiring your 30% deposit, run four independent public checks outside the marketplace interface:',
        bullets: [
          'Pull the exact Chinese legal name from the bottom of the Verified assessment report or request the Business License scan directly.',
          'Verify whether statutory Business Scope explicitly includes "manufacturing / processing" (生产、制造、加工) rather than wholesale/export only.',
          'Cross-check controlling shareholders to see if the contracting entity owns or is owned by an active domestic manufacturing plant.',
          'Confirm that certificates (CE, UL, FDA, ISO, BSCI) are issued to the contracting entity or its verified parent plant—not an unrelated third party.',
        ],
      },
      {
        heading: '3. The Smart 2-Step Workflow for $10,000+ First Orders',
        body: 'You do not need to pay for an expensive on-site audit on day one just to shortlist suppliers. Use a staged risk gate:',
        bullets: [
          'Step 1 (Free, 60 seconds): Run our Pre-Wire Supplier Risk Self-Check across 8 core red flags.',
          'Step 2 (Pre-deposit gate): Commission an independent registry, parent-plant linkage, and 3-year judicial verification dossier before wiring your deposit, then tie your 70% balance to AQL 2.5 physical pre-shipment inspection.',
        ],
        recommendedToolIds: ['wise'],
      },
    ],
    relatedBlueprintRoute: '/supplier-verification',
    relatedBlueprintLabel: 'Inspect Redacted Verification Sample & $299 Pilot',
    faqs: [
      {
        q: 'Does Alibaba Trade Assurance eliminate the need for independent supplier verification?',
        a: 'Trade Assurance helps on small platform-checkout orders, but disputes on custom OEM specifications, hidden trading markups, and off-platform T/T wire deposits still leave buyers exposed if the contracting entity lacks assets or direct factory control.',
      },
      {
        q: 'Should I automatically walk away if an Alibaba supplier is a trading company?',
        a: 'No. Many reputable factories operate through a wholly owned export subsidiary. The key is verifying whether common shareholders link the trading arm to a real domestic manufacturing plant.',
      },
    ],
  },
  {
    slug: 'five-china-supplier-red-flags-before-deposit',
    route: '/guides/five-china-supplier-red-flags-before-deposit',
    kind: 'how-to',
    badge: 'How-To Guide · Risk Signals',
    seoTitle:
      '5 Red Flags Buyers Miss in Chinese Supplier Public Records Before Wiring a Deposit',
    headline:
      '5 Risk Signals Overseas Buyers Miss When Checking Chinese Supplier Public Records',
    subheadline:
      'From zero paid-in capital export shells and unrelated Hong Kong bank accounts to active contract-dispute enforcement orders—here is what actually signals pre-wire trouble.',
    readTime: '6 min read',
    updatedAt: 'Updated 2026',
    tldr: 'The biggest pre-wire risks rarely show up in a supplier’s English PDF brochure. Watch for five verifiable signals: unlinked commercial-office trading entities, active court enforcement orders, certificate holder mismatches, last-minute SWIFT beneficiary changes, and refusal to run an uncut live factory-gate video walkthrough.',
    featuredToolIds: ['wise'],
    sections: [
      {
        heading: '1. Commercial Office Address + Zero Manufacturing Scope + No Linked Plant',
        body: 'An export subsidiary linked to a real parent plant is normal. A recently registered office-suite entity with zero manufacturing scope, zero paid-in capital, and zero equity ties to any industrial-zone plant indicates an unlinked trading intermediary—meaning weaker quality control and weaker legal recourse if a batch fails.',
        bullets: [
          'Always check whether the registered address is an industrial park workshop or a CBD office room.',
          'Cross-check controlling shareholders before assuming low single-entity headcount equals a scam.',
        ],
      },
      {
        heading: '2. Active Enforcement Orders & Repeated Contract Lawsuits',
        body: 'A single old commercial dispute settled years ago is common in manufacturing. Multiple recent buyer/supplier payment lawsuits, active court enforcement orders (被执行人), or dishonest debtor listings (失信被执行人) signal acute liquidity stress—meaning your 30% deposit could be absorbed to pay old debts.',
        bullets: [
          'Screen the last 36 months of public judicial and abnormal-operations registries.',
          'Check both the contracting export entity and its parent manufacturing plant.',
        ],
      },
      {
        heading: '3. Mismatched Certificate Holders & Last-Minute Bank Account Switches',
        body: 'Two fast operational checks prevent the majority of costly cross-border disputes:',
        bullets: [
          'Certificate mismatch: Verify that BSCI, ISO 9001, FDA, or UL certificates belong to your contracting supplier or its documented parent factory—never an unlinked plant.',
          'Beneficiary switch: Reject last-minute requests to wire deposits to a personal account or an unrelated Hong Kong trading company unless backed by a stamped bilingual authorization agreement.',
          'Video walkthrough refusal: A legitimate plant or factory-backed export team can arrange a 10-minute uncut video call from the exterior gate nameplate onto the active production line.',
        ],
      },
    ],
    relatedBlueprintRoute: '/tools/supplier-risk-check',
    relatedBlueprintLabel: 'Run the Free 60-Second Pre-Wire Risk Self-Check (8 Checks)',
    faqs: [
      {
        q: 'Can public records alone guarantee a supplier will ship defect-free goods?',
        a: 'No. Public registry verification screens entity legitimacy, corporate factory linkage, and financial/legal distress before you wire a deposit. Always pair it with golden-sample sign-off and independent AQL pre-shipment inspection before paying your final balance.',
      },
      {
        q: 'What if a supplier claims their public registry data is outdated?',
        a: 'Public annual reports can lag behind recent hires or corporate changes. That is why professional due diligence separates verified facts from inferences and gives suppliers a clear way to verify claims with official documentation.',
      },
    ],
  },
];
