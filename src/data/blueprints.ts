import type { RoutePath } from '../components/Navbar';

// ============================================================================
// BLUEPRINT #1: NOTION ECOM PRODUCT RADAR SKILL & DATA
// ============================================================================
export const ECOM_RADAR_SKILL_MD = `---
name: ecom-product-radar
description: Analyze winning ecommerce products, mine 1-3 star competitor reviews, score product viability for Shopify/TikTok Shop, and generate high-converting product page copy and ad hooks ready for Notion databases.
---

# Ecommerce Product Radar & Copywriter Skill

You are a senior DTC ecommerce strategist and direct-response copywriter. When given a product URL, scraped competitor reviews, or TikTok ad transcript, execute the following 4-step pipeline and output structured data ready to be saved into a Notion Product Research Database.

## Step 1: Viability Scorecard (0-100)
Evaluate the product across 5 criteria (20 points each):
1. **Problem-Solving / Wow Factor**: Can the benefit be shown visually in under 3 seconds on TikTok/Reels?
2. **Margin Potential**: Estimated landed cost vs. perceived retail value (target >= 3x markup, retail price $29-$79).
3. **Review Gap Opportunity**: Are competitors suffering from fixable complaints (packaging, unclear instructions, sizing, cheap material)?
4. **Evergreen vs. Fad**: Demand sustainability over 6-12 months.
5. **Shipping Friendliness**: Lightweight, non-fragile, low return risk.

Output a **Total Score** and a clear verdict: \`LAUNCH NOW (80+)\`, \`TEST WITH ANGLE (65-79)\`, or \`SKIP (<65)\`.

## Step 2: 1-3 Star Review Pain-Point Extraction
From the provided reviews/data, extract:
- **Top 3 Recurring Complaints** (with exact customer phrasing).
- **The Unmet Desire**: What buyers actually hoped the product would do.
- **Differentiation Angle**: How our store/bundle/copy can immediately beat the top competitor.

## Step 3: High-Converting Shopify Product Page Draft
Write clean, punchy, US-native ecommerce copy (no generic AI buzzwords):
- **Product Title**: Benefit-driven, clear, SEO-friendly.
- **Above-the-Fold Subheadline**: 1 sentence addressing the #1 pain point.
- **3 Benefit Bullets**: Feature -> Real-life outcome format.
- **FAQ Section (3 Q&As)**: Directly neutralize the top objections found in Step 2 (optimized for Google & AI shopping search / GEO).

## Step 4: 3 TikTok / Reels Ad Hooks (First 3 Seconds)
Provide 3 distinct scroll-stopping hooks:
1. **Pain-Point Callout** (e.g., "Stop wasting $40 on [X] that breaks in a week...")
2. **Us vs. Them Visual Demo**
3. **Unexpected Proof / Objection Crusher**

## Output Format
Always return a clean Markdown summary followed by a strict JSON block with keys:
\`product_name\`, \`viability_score\`, \`verdict\`, \`est_retail_price\`, \`top_pain_points\`, \`differentiation_angle\`, \`shopify_title\`, \`shopify_bullets\`, \`ad_hooks\`.
`;

// ============================================================================
// BLUEPRINT #2: GLOBAL MULTILINGUAL UGC MATRIX & BEEHIIV RETENTION SKILL
// ============================================================================
export const GLOBAL_UGC_SKILL_MD = `---
name: global-ugc-localization
description: Adapt 1 winning ecommerce product script into culturally native US English, Spanish, and German TikTok/Reels UGC scripts formatted for ElevenLabs/HeyGen plus a high-converting beehiiv retention email draft.
---

# Global Multilingual UGC & Retention Copywriter Skill

You are a native-level performance creative director specializing in cross-border TikTok Shop, Instagram Reels, and DTC email retention across US, Latin America/Spain (ES), and DACH (DE) markets.

## Input
A winning product description, source video transcript, or key selling points + target offer.

## Step 1: Cultural Transcreation (NOT Literal Translation)
For each target market (\`en-US\`, \`es-MX/ES\`, \`de-DE\`):
- Adapt idioms, currency references, and buyer psychology (e.g., US loves fast visual hacks & time saved; DACH buyers prioritize build quality, durability, and clear specs; ES buyers respond strongly to relatable everyday storytelling).
- Keep total spoken script between **75–95 words** (30–38 seconds at natural pacing for ElevenLabs / HeyGen).
- Structure every script into:
  - \`[0-3s Visual & Spoken Hook]\`
  - \`[4-20s Problem -> Live Product Proof]\`
  - \`[21-35s Risk Reversal + Native CTA]\`

## Step 2: Voice & Lip-Sync Production Notes
For each language, output:
- Recommended **ElevenLabs voice style** (tone, stability, speed).
- On-screen caption overlay chunks (max 5 words per beat for mobile retention).

## Step 3: Weekly beehiiv Retention Email Draft
Transform the same winning product angle into a clean 180-word DTC retention email ready for **beehiiv**:
- **Subject Line** (curiosity + benefit, under 45 chars) + **Preview Text**.
- **Story Opening -> 3 Scannable Proof Points -> Single CTA Button**.

## Output Format
Return strict JSON with keys:
\`product_name\`, \`markets\` (array of \`{ lang, hook, script_body, cta, voice_direction, captions }\`), \`beehiiv_subject\`, \`beehiiv_preview\`, \`beehiiv_html\`.
`;

// ============================================================================
// BLUEPRINT #3: CROSS-BORDER OPS, REVIEW TRIAGE & FX MARGIN AGENT SKILL
// ============================================================================
export const CROSSBORDER_OPS_SKILL_MD = `---
name: crossborder-ops-finance-agent
description: Triage negative Amazon/Shopify reviews and customer support tickets, detect refund/defect patterns, draft empathetic localized replies, audit multi-currency FX fee leakage, and output structured ClickUp/monday.com tasks.
---

# Cross-Border Ecommerce Ops, Support & Margin Triage Skill

You are an automated COO assistant for multi-store Shopify and Amazon FBA brands. When fed scraped negative reviews (via Firecrawl/Apify), incoming customer support emails, or daily payout summaries, run the 3-part triage protocol below.

## Step 1: Severity Classification & Root-Cause Tagging
Classify every incoming issue into one priority tier:
- **P0 — URGENT**: Safety hazard, damaged batch defect (>3 similar reports), chargeback threat, or payment/FX settlement failure.
- **P1 — HIGH**: Missing package, wrong variant shipped, 1–2 star public review requiring immediate recovery.
- **P2 — NORMAL**: Sizing question, delivery ETA inquiry, return instructions.

Assign a standardized root-cause tag: \`SHIPPING_DELAY\`, \`PACKAGING_DAMAGE\`, \`PRODUCT_DEFECT\`, \`WRONG_ITEM\`, \`FX_FEE_ALERT\`, or \`PRE_SALE_QA\`.

## Step 2: Empathetic Native Reply Draft
Draft a concise, human-sounding reply in the customer's language (EN/DE/ES/FR):
- Acknowledge the exact issue in sentence 1 (zero robotic apologies).
- Offer the fastest resolution (replacement / partial refund / tracking check).
- Keep under 90 words so support reps or Lindy can approve in 5 seconds.

## Step 3: ClickUp / monday.com Task Payload + Margin Alert
Generate a ready-to-route task object with:
- Clear action title (e.g., \`[P0 Defect] Check Batch #402 Silicone Seal — 4 Complaints\`).
- Suggested owner (\`Supplier Ops\`, \`CS Lead\`, or \`Finance\`).
- If multi-currency payout spread exceeds 1.5%, attach an \`FX_OPTIMIZATION_FLAG\` recommending mid-market settlement (e.g., Wise Business).

## Output Format
Return strict JSON with keys:
\`priority\`, \`root_cause\`, \`language\`, \`task_title\`, \`assigned_team\`, \`customer_reply_draft\`, \`supplier_action_note\`, \`fx_alert\`.
`;

// ============================================================================
// INTERACTIVE PREVIEW MOCK DATA FOR ALL 3 BLUEPRINTS
// ============================================================================
export interface SampleNotionRow {
  productName: string;
  category: string;
  score: number;
  verdict: 'LAUNCH NOW' | 'TEST WITH ANGLE' | 'SKIP';
  estPrice: string;
  margin: string;
  topComplaint: string;
  winningAngle: string;
  status: 'Approved -> Shopify' | 'Needs Review' | 'Archived';
}

export const SAMPLE_NOTION_ROWS: SampleNotionRow[] = [
  {
    productName: 'Magnetic Under-Desk Cable Spine Pro',
    category: 'Home Office / WFH',
    score: 89,
    verdict: 'LAUNCH NOW',
    estPrice: '$44.90',
    margin: '3.6x',
    topComplaint: '"Adhesive strips peel off painted desks within 2 weeks"',
    winningAngle: 'Bundle silicone-padded clamp + 3M VHB backup mount',
    status: 'Approved -> Shopify',
  },
  {
    productName: 'Portable Ultrasonic Fruit & Berry Washer',
    category: 'Kitchen / Health',
    score: 84,
    verdict: 'LAUNCH NOW',
    estPrice: '$49.00',
    margin: '3.4x',
    topComplaint: '"Charging port corrodes if submerged + unclear battery light"',
    winningAngle: 'Magnetic IPX7 wireless dock + 3-second dirty-water TikTok demo',
    status: 'Approved -> Shopify',
  },
  {
    productName: 'LED Posture Corrector Strap v2',
    category: 'Wellness',
    score: 72,
    verdict: 'TEST WITH ANGLE',
    estPrice: '$36.00',
    margin: '3.1x',
    topComplaint: '"Digs into armpits after 20 minutes of wearing"',
    winningAngle: 'Highlight breathable neoprene pads + desk-worker 15-min habit challenge',
    status: 'Needs Review',
  },
  {
    productName: 'Generic Mini Thermal Receipt Printer',
    category: 'Gadgets',
    score: 54,
    verdict: 'SKIP',
    estPrice: '$24.00',
    margin: '1.9x',
    topComplaint: '"App crashes on iOS + race-to-the-bottom Amazon pricing"',
    winningAngle: 'Too commoditized; high support burden',
    status: 'Archived',
  },
];

export interface LocalizedMarketSample {
  code: 'US' | 'ES' | 'DE';
  label: string;
  adspowerProfile: string;
  voiceModel: string;
  hook: string;
  scriptPreview: string;
  cta: string;
  beehiivSubject: string;
}

export const SAMPLE_UGC_MARKETS: LocalizedMarketSample[] = [
  {
    code: 'US',
    label: 'United States (en-US)',
    adspowerProfile: 'AdsPower #US-NY-04 (Residential US Proxy)',
    voiceModel: 'ElevenLabs — "Adam / Jessica" Conversational Fast',
    hook: '"Stop ruining your painted desk with cheap sticky cable clips that fall off in 5 days."',
    scriptPreview:
      'I tested 4 desk organizers and every single adhesive pad peeled off. This Magnetic Cable Spine clamps on with soft silicone in 10 seconds—zero drill holes, holds a full MacBook power brick, and snaps open whenever you swap chargers.',
    cta: '"Link in bio—grab the 2-pack desk bundle before the WFH restock sells out."',
    beehiivSubject: 'Your desk cables are costing you focus (10-sec fix)',
  },
  {
    code: 'ES',
    label: 'Spain / LatAm (es-ES)',
    adspowerProfile: 'AdsPower #ES-MAD-02 (Residential ES Proxy)',
    voiceModel: 'ElevenLabs — "Mateo / Sofia" Warm Native ES',
    hook: '"Deja de arruinar tu escritorio con organizadores pegados que se caen a la semana."',
    scriptPreview:
      'Probé cuatro organizadores y todos dejaban manchas de pegamento. Esta columna magnética se sujeta con pinza de silicona en 10 segundos sin taladrar, soporta cargadores pesados y mantiene todos tus cables invisibles.',
    cta: '"Haz clic en el enlace de la bio y aprovecha el envío rápido hoy."',
    beehiivSubject: 'Cómo ordené mi escritorio en 10 segundos sin taladrar',
  },
  {
    code: 'DE',
    label: 'Germany / DACH (de-DE)',
    adspowerProfile: 'AdsPower #DE-FRA-07 (Residential DE Proxy)',
    voiceModel: 'ElevenLabs — "Lukas / Hannah" Clear Crisp DE',
    hook: '"Schluss mit billigen Klebe-Kabelkanälen, die nach einer Woche vom Schreibtisch fallen."',
    scriptPreview:
      'Keine Bohrlöcher, keine Kleberückstände: Unsere magnetische Kabelführung aus massivem Stahl klemmt mit Silikonschutz sicher an jeder Tischplatte bis 5 cm Stärke und trägt mühelos schwere Netzteile.',
    cta: '"Jetzt im Shop sichern – inklusive 30 Tage Zufriedenheitsgarantie."',
    beehiivSubject: 'Kabelchaos am Schreibtisch? Die bohreisfreie Lösung',
  },
];

export interface SampleOpsTicket {
  id: string;
  priority: 'P0' | 'P1' | 'P2';
  rootCause: string;
  channel: string;
  summary: string;
  assignedTeam: string;
  draftReply: string;
  resolved: boolean;
}

export const SAMPLE_OPS_TICKETS: SampleOpsTicket[] = [
  {
    id: 'OPS-418',
    priority: 'P0',
    rootCause: 'PRODUCT_DEFECT',
    channel: 'Amazon DE · 1★ Review Spike',
    summary: '4 buyers in 48 hrs reported loose charging cap on Batch #B09-DE.',
    assignedTeam: 'Supplier Ops (ClickUp)',
    draftReply:
      'Hallo Lukas, es tut uns sehr leid wegen der Ladeabdeckung. Wir senden dir heute kostenlos ein überarbeitetes Ersatzgerät aus unserer neuen Charge zu – du musst nichts zurückschicken.',
    resolved: false,
  },
  {
    id: 'OPS-419',
    priority: 'P0',
    rootCause: 'FX_FEE_ALERT',
    channel: 'Shopify EUR Payout Audit',
    summary: 'Traditional bank wire took 3.4% FX spread ($1,120 leaked on €32.9k settlement).',
    assignedTeam: 'Finance (Wise Switch)',
    draftReply:
      'Internal Action: Reroute Shopify EUR & GBP settlement bank details to Wise Business local IBAN to cut FX spread from 3.4% down to ~0.45%.',
    resolved: false,
  },
  {
    id: 'OPS-420',
    priority: 'P1',
    rootCause: 'SHIPPING_DELAY',
    channel: 'Shopify US · Support Email',
    summary: 'Order #88412 stuck in LA customs for 6 days; customer asking for refund.',
    assignedTeam: 'CS Lead (ClickUp)',
    draftReply:
      'Hi Sarah, I just checked Order #88412—it cleared customs this morning and is transferring to USPS. I have also credited $8 back to your card for the delay and will send your delivery alert automatically.',
    resolved: false,
  },
  {
    id: 'OPS-421',
    priority: 'P2',
    rootCause: 'PRE_SALE_QA',
    channel: 'TikTok Shop · Buyer DM',
    summary: 'Buyer asking if Cable Spine fits 4.2 cm thick IKEA Karlby butcher block.',
    assignedTeam: 'CS Lead (Auto-Draft)',
    draftReply:
      'Yes! Our upgraded silicone clamp opens up to 5.2 cm (2.05 in), so it fits the IKEA Karlby desk snugly with zero scratches.',
    resolved: true,
  },
];

// ============================================================================
// BLUEPRINTS DIRECTORY (ALL 3 LIVE!)
// ============================================================================
export interface BlueprintSummary {
  slug: string;
  route: RoutePath;
  badge: string;
  title: string;
  subtitle: string;
  timeSaved: string;
  estMonthlyCost: string;
  stackIds: string[];
  status: 'live';
}

export const BLUEPRINTS: BlueprintSummary[] = [
  {
    slug: 'notion-ecom-radar-agent',
    route: '/blueprints/notion-ecom-radar-agent',
    badge: 'Playbook #01 · Product Research',
    title: 'Notion AI Product Research Radar & Shopify Auto-Drafter',
    subtitle:
      'Automatically scrape winning TikTok ads & 1–3 star reviews, score products 0–100 with an AI Skill, fill your Notion Radar DB, and push approved items straight to Shopify.',
    timeSaved: '12 hrs/week saved',
    estMonthlyCost: 'Under $20/mo',
    stackIds: ['notion', 'make', 'apify', 'pipiads', 'shopify'],
    status: 'live',
  },
  {
    slug: 'global-ugc-matrix-agent',
    route: '/blueprints/global-ugc-matrix-agent',
    badge: 'Playbook #02 · Multi-Market Growth',
    title: 'Global Multilingual UGC Matrix & beehiiv Retention Agent',
    subtitle:
      'Turn 1 winning product video into native US/ES/DE ad scripts, ElevenLabs/HeyGen localized creatives, isolated AdsPower matrix accounts, and automated beehiiv email drops.',
    timeSaved: '18 hrs/week saved',
    estMonthlyCost: '~$35/mo',
    stackIds: ['beehiiv', 'elevenlabs', 'heygen', 'adspower', 'hostinger'],
    status: 'live',
  },
  {
    slug: 'crossborder-ops-finance-os',
    route: '/blueprints/crossborder-ops-finance-os',
    badge: 'Playbook #03 · Ops & Margin Defense',
    title: 'Cross-Border Multi-Store Support, Review & FX Margin Agent',
    subtitle:
      'Monitor Amazon/Shopify negative reviews via Firecrawl, draft empathetic multi-language replies, flag bank FX fee leakage for Wise savings, and route P0/P1 tickets into ClickUp.',
    timeSaved: '15 hrs/week saved',
    estMonthlyCost: '~$29/mo',
    stackIds: ['clickup', 'firecrawl', 'wise', 'helium10', 'gumloop'],
    status: 'live',
  },
];

// ============================================================================
// FAQS FOR EACH BLUEPRINT (SEO & GEO OPTIMIZED)
// ============================================================================
export const RADAR_FAQS = [
  {
    q: 'Do I need coding skills to run the Notion AI Product Research Radar?',
    a: 'No. Download our Make.com or n8n JSON blueprint, import it in one click, paste your Apify, OpenAI/Anthropic, Notion, and Shopify keys, and duplicate the 7-column Notion database. Full setup takes around 15 minutes.',
  },
  {
    q: 'Should I choose Make.com or self-hosted n8n for this workflow?',
    a: 'If you want the fastest zero-maintenance setup under 1,000–10,000 operations/month, start with Make.com. If you plan to scrape and score hundreds of products daily, running our n8n template on n8n Cloud or a $4.99/mo Hostinger VPS saves significant monthly subscription fees.',
  },
  {
    q: 'How does the SKILL.md file work with Claude Code, Cursor, or Antigravity?',
    a: 'Drop the downloaded ecom-product-radar SKILL.md into your agent skills folder (or paste the prompt block into Make/n8n LLM node). Anytime you give your AI agent a competitor URL or CSV of 1–3 star reviews, it follows the exact 100-point rubric and outputs JSON ready for Notion.',
  },
  {
    q: 'Does this work for both Shopify Dropshipping and Amazon FBA?',
    a: 'Yes. Feed TikTok ad URLs from Pipiads or competitor Shopify URLs for DTC/Dropshipping, or pass Amazon ASIN review pages via Apify / Helium 10 to uncover fixable product defects before ordering inventory.',
  },
  {
    q: 'Can I swap Notion for ClickUp?',
    a: 'Yes. Both Make.com and n8n include native ClickUp modules. Simply replace the final Notion "Create Database Item" node with ClickUp "Create Task" mapped to the exact same JSON fields.',
  },
];

export const UGC_MATRIX_FAQS = [
  {
    q: 'Why do I need an antidetect browser like AdsPower or Multilogin for multi-country TikTok/IG accounts?',
    a: 'TikTok Shop and Meta Ads fingerprint your browser, Canvas/WebGL, timezone, and IP address. Logging into US, German, and Spanish accounts from the same Chrome browser triggers shadowbans or linked account suspensions. AdsPower and Multilogin isolate each region into its own clean browser profile.',
  },
  {
    q: 'Does the workflow automatically publish videos, or create drafts for human review?',
    a: 'By default, our Make and n8n templates generate the localized scripts, ElevenLabs audio files, HeyGen video jobs, and beehiiv email drafts for quick human sign-off. This keeps ad account quality high and avoids robotic spam penalties.',
  },
  {
    q: 'Why pair beehiiv with a short-form UGC matrix?',
    a: 'Paid ad CPAs fluctuate every quarter. Capturing buyer and prospect emails from your localized storefronts into beehiiv lets your AI Agent turn every winning product video into a weekly high-margin email campaign with zero extra ad spend.',
  },
  {
    q: 'How cheap is it to run this on a self-hosted n8n VPS?',
    a: 'Hosting n8n on a $4.99/mo Hostinger KVM VPS eliminates per-operation automation limits, so your main variable costs are only ElevenLabs/HeyGen credits and lightweight LLM API calls.',
  },
];

export const OPS_FINANCE_FAQS = [
  {
    q: 'How does the Agent detect bank FX fee leakage automatically?',
    a: 'Every time a payout report or settlement email arrives, the workflow compares the effective conversion rate against the live mid-market rate. If the hidden spread exceeds 1.5%, it creates a P0 Finance task in ClickUp/monday.com showing exact dollars lost and how much switching to Wise Business saves.',
  },
  {
    q: 'Will the AI Agent send replies directly to angry Amazon or Shopify customers?',
    a: 'No—by design, it drafts the empathetic localized reply and attaches it inside a ClickUp or monday.com ticket (or Lindy approval queue). Your support lead reviews and clicks send in 5 seconds, eliminating hallucination risk.',
  },
  {
    q: 'Why use Firecrawl instead of a basic HTTP scraper for competitor & review monitoring?',
    a: 'Modern ecommerce sites rely heavily on JavaScript and anti-bot checks. Firecrawl converts dynamic product pages and review tabs into clean LLM-ready Markdown, cutting token costs by 60–80% while improving extraction accuracy.',
  },
  {
    q: 'Can I use monday.com or Notion instead of ClickUp?',
    a: 'Yes. The triage JSON payload (priority, root_cause, task_title, assigned_team, customer_reply_draft) maps 1-to-1 to ClickUp, monday.com, or Notion with a single module swap.',
  },
];
