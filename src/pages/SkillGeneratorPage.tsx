import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { AFFILIATE_TOOLS } from '../data/affiliates';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface SkillGeneratorPageProps {
  navigate: (path: RoutePath) => void;
}

type PlatformOption = 'shopify' | 'tiktok-shop' | 'amazon-fba';
type GoalOption = 'product-research' | 'review-geo' | 'ugc-localization' | 'ops-triage';
type HubOption = 'notion' | 'clickup' | 'beehiiv' | 'n8n-make';
type LangOption = 'en-US' | 'en-es' | 'en-de' | 'en-es-de';

export const SkillGeneratorPage: React.FC<SkillGeneratorPageProps> = ({ navigate }) => {
  const [platform, setPlatform] = useState<PlatformOption>('shopify');
  const [goal, setGoal] = useState<GoalOption>('product-research');
  const [hub, setHub] = useState<HubOption>('notion');
  const [langs, setLangs] = useState<LangOption>('en-US');
  const [niche, setNiche] = useState('Home Office & Desk Accessories');
  const [copied, setCopied] = useState(false);

  const generated = useMemo(() => {
    const platformName =
      platform === 'shopify'
        ? 'Shopify DTC'
        : platform === 'tiktok-shop'
        ? 'TikTok Shop'
        : 'Amazon FBA';

    const goalMeta: Record<
      GoalOption,
      { slug: string; title: string; role: string; steps: string[]; jsonKeys: string[] }
    > = {
      'product-research': {
        slug: 'product-radar',
        title: `${platformName} Winning Product Radar`,
        role: `senior ${platformName} merchandising strategist specializing in ${niche || 'DTC ecommerce'}`,
        steps: [
          'Score the product 0-100 across 5 pillars (20 pts each): 3-Second Visual Wow Factor, >=3x Margin Potential, Fixable Review Gaps, Evergreen Demand, and Low Return Risk.',
          'Assign a strict verdict: LAUNCH NOW (80+), TEST WITH ANGLE (65-79), or SKIP (<65).',
          'Extract the top 3 recurring buyer complaints from scraped competitor reviews and craft 1 concrete bundle or copy differentiation angle.',
          'Write a punchy US-native product title, 3 outcome-focused benefit bullets, and 3 scroll-stopping short-form ad hooks.',
        ],
        jsonKeys: [
          'product_name',
          'viability_score',
          'verdict',
          'est_retail_price',
          'top_pain_points',
          'differentiation_angle',
          'draft_title',
          'ad_hooks',
        ],
      },
      'review-geo': {
        slug: 'review-geo-optimizer',
        title: `${platformName} Review Mining & GEO Optimizer`,
        role: `conversion copywriter and Generative Engine Optimization (GEO) specialist for ${platformName} brands in ${niche || 'global ecommerce'}`,
        steps: [
          'Cluster all 1-3 star competitor reviews by root defect (material, sizing, instructions, shipping damage, or misleading photos).',
          'Identify the exact buyer questions shoppers ask ChatGPT, Perplexity, and Google AI Overviews before purchasing.',
          'Rewrite the listing into crisp structured specs, comparison-ready claims, and 4 objection-busting FAQs formatted for AI shopping citations.',
          'Flag any product design tweak to share with your supplier before ordering the next inventory batch.',
        ],
        jsonKeys: [
          'product_name',
          'top_defect_clusters',
          'supplier_fix_checklist',
          'geo_summary_paragraph',
          'structured_specs',
          'faq_pairs',
        ],
      },
      'ugc-localization': {
        slug: 'ugc-transcreator',
        title: `${platformName} Multilingual UGC Transcreator`,
        role: `native direct-response performance creative director scaling ${niche || 'ecommerce'} brands internationally`,
        steps: [
          'Transcreate (never literally translate) the source product pitch into culturally native 30-38 second spoken UGC scripts (75-95 words each).',
          'Structure every regional script into [0-3s Visual Hook], [4-22s Live Proof], and [23-35s Native Risk-Reversal CTA].',
          'Specify ElevenLabs voice style notes (pacing, tone, stability) and 4-word-max mobile caption chunks.',
          'Convert the same winning angle into a 180-word retention email ready for beehiiv.',
        ],
        jsonKeys: [
          'product_name',
          'localized_scripts',
          'voice_notes',
          'caption_beats',
          'retention_email_subject',
          'retention_email_html',
        ],
      },
      'ops-triage': {
        slug: 'ops-margin-triage',
        title: `${platformName} Ops, Support & FX Triage Agent`,
        role: `automated ecommerce COO assistant handling negative reviews, customer escalations, and multi-currency payout audits`,
        steps: [
          'Classify every incoming ticket or negative review into P0 (Defect Spike / Chargeback / FX Leak > 1.5%), P1 (Shipping Delay / Wrong Item), or P2 (Pre-Sale Q&A).',
          'Tag the standardized root cause: PRODUCT_DEFECT, SHIPPING_DELAY, PACKAGING_DAMAGE, FX_FEE_ALERT, or PRE_SALE_QA.',
          'Draft an empathetic, human-sounding reply under 90 words in the buyer’s native language ready for 5-second human approval.',
          'Include a supplier escalation note or mid-market FX payout alert (e.g., Wise Business) whenever margin leakage is detected.',
        ],
        jsonKeys: [
          'priority',
          'root_cause',
          'language',
          'task_title',
          'assigned_team',
          'customer_reply_draft',
          'fx_alert',
        ],
      },
    };

    const meta = goalMeta[goal];
    const langLabel =
      langs === 'en-US'
        ? 'US English (en-US)'
        : langs === 'en-es'
        ? 'US English (en-US) + Spanish (es-ES/MX)'
        : langs === 'en-de'
        ? 'US English (en-US) + German (de-DE)'
        : 'US English (en-US) + Spanish (es-ES) + German (de-DE)';

    const hubLabel =
      hub === 'notion'
        ? 'Notion Database (via Make.com / n8n)'
        : hub === 'clickup'
        ? 'ClickUp / monday.com Task Board'
        : hub === 'beehiiv'
        ? 'beehiiv Newsletter & Retention Drafts'
        : 'Make.com / n8n Strict JSON Webhook Pipeline';

    const skillName = `${platform}-${meta.slug}`;

    const markdown = `---
name: ${skillName}
description: ${meta.title} skill for ${niche || 'cross-border ecommerce'} outputting structured data for ${hubLabel} across ${langLabel}.
---

# ${meta.title}

You are a ${meta.role}.

## Context & Constraints
- **Target Platform:** ${platformName}
- **Niche / Vertical:** ${niche || 'General Cross-Border Ecommerce'}
- **Target Languages:** ${langLabel}
- **Destination System:** ${hubLabel}
- **Tone Rule:** Clear, concise, native commercial copy. Zero generic AI filler words ("delve", "game-changer", "elevate").

## Execution Pipeline
${meta.steps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

## Output Contract
Always return a concise human-readable Markdown brief followed by a strict, valid JSON block containing these exact keys:
${meta.jsonKeys.map((k) => `- \`${k}\``).join('\n')}
`;

    // Recommend best affiliate tools + related blueprint dynamically
    const recToolIds: string[] = [];
    if (hub === 'notion') recToolIds.push('notion');
    else if (hub === 'clickup') recToolIds.push('clickup');
    else if (hub === 'beehiiv') recToolIds.push('beehiiv');
    else recToolIds.push('make');

    if (goal === 'ugc-localization') {
      recToolIds.push('elevenlabs', 'adspower');
    } else if (goal === 'ops-triage') {
      recToolIds.push('firecrawl', 'wise');
    } else if (platform === 'amazon-fba') {
      recToolIds.push('apify', 'helium10');
    } else if (platform === 'tiktok-shop') {
      recToolIds.push('pipiads', 'make');
    } else {
      recToolIds.push('apify', 'shopify');
    }

    const uniqueTools = Array.from(new Set(recToolIds))
      .slice(0, 3)
      .map((id) => AFFILIATE_TOOLS[id])
      .filter(Boolean);

    const relatedBlueprint: { route: RoutePath; label: string } =
      goal === 'ugc-localization'
        ? {
            route: '/blueprints/global-ugc-matrix-agent',
            label: 'Open Playbook #02: Global UGC Matrix & beehiiv Agent',
          }
        : goal === 'ops-triage'
        ? {
            route: '/blueprints/crossborder-ops-finance-os',
            label: 'Open Playbook #03: Cross-Border Ops & FX Margin OS',
          }
        : {
            route: '/blueprints/notion-ecom-radar-agent',
            label: 'Open Playbook #01: Notion AI Product Research Radar',
          };

    return { skillName, markdown, uniqueTools, relatedBlueprint };
  }, [platform, goal, hub, langs, niche]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generated.markdown);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = generated.markdown;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    trackEvent('skill_copy', { skill_name: generated.skillName, source: 'skill-generator' });
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleDownload = () => {
    trackEvent('skill_generate', { skill_name: generated.skillName, platform, goal });
    const blob = new Blob([generated.markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${generated.skillName}-SKILL.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
          <Wand2 className="w-3.5 h-3.5" />
          Free Interactive Builder · Works in Claude Code, Cursor, Antigravity & n8n
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
          Cross-Border AI `SKILL.md` Generator
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
          Configure your ecommerce platform, workflow goal, and workspace below to generate a
          production-ready <code className="font-mono text-xs bg-slate-200/70 px-1.5 py-0.5 rounded">SKILL.md</code> file with strict JSON contracts in seconds.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Config Panel */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              1. Ecommerce Platform
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'shopify', label: 'Shopify DTC' },
                { id: 'tiktok-shop', label: 'TikTok Shop' },
                { id: 'amazon-fba', label: 'Amazon FBA' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setPlatform(opt.id as PlatformOption)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    platform === opt.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              2. Agent Mission / Skill Type
            </label>
            <div className="space-y-2">
              {[
                { id: 'product-research', label: 'Winning Product Scoring & Ad Hooks' },
                { id: 'review-geo', label: '1–3★ Review Mining & GEO Listing Rewrite' },
                { id: 'ugc-localization', label: 'Multilingual UGC Transcreation + Email' },
                { id: 'ops-triage', label: 'Negative Review Triage & FX Margin Alert' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setGoal(opt.id as GoalOption)}
                  className={`w-full text-left py-2.5 px-3.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    goal === opt.id
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-400'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              3. Destination Workspace
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'notion', label: 'Notion Database' },
                { id: 'clickup', label: 'ClickUp / monday' },
                { id: 'beehiiv', label: 'beehiiv Email' },
                { id: 'n8n-make', label: 'n8n / Make JSON' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setHub(opt.id as HubOption)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    hub === opt.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              4. Target Market Languages
            </label>
            <select
              value={langs}
              onChange={(e) => setLangs(e.target.value as LangOption)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="en-US">US English Only (en-US)</option>
              <option value="en-es">US English + Spanish (en-US / es-ES)</option>
              <option value="en-de">US English + German (en-US / de-DE)</option>
              <option value="en-es-de">3-Market Matrix (US + ES + DE)</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
              5. Store Niche (Optional)
            </label>
            <input
              type="text"
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              placeholder="e.g. Pet Tech, Outdoor Gear, Skincare"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Right Live Output + Contextual Affiliate Stack */}
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg">
            <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <FileCode2 className="w-4 h-4 text-emerald-400" />
                <span>skills/{generated.skillName}/SKILL.md</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied!' : 'Copy SKILL.md'}
                </button>
                <button
                  onClick={handleDownload}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download .md
                </button>
              </div>
            </div>
            <pre className="p-5 text-xs sm:text-[13px] leading-relaxed text-slate-200 overflow-x-auto max-h-[380px] font-mono">
              <code>{generated.markdown}</code>
            </pre>
          </div>

          {/* Dynamic Recommended Stack for this exact Skill */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <Sparkles className="w-3.5 h-3.5" />
                  Recommended Stack to Automate This Skill
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Connect your generated SKILL.md with these tools to run it hands-free.
                </p>
              </div>
              <button
                onClick={() => navigate(generated.relatedBlueprint.route)}
                className="text-xs font-bold text-indigo-700 hover:text-indigo-900 inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                Get Matching JSON Blueprint <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {generated.uniqueTools.map((tool) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  onClick={() =>
                    trackEvent('affiliate_click', {
                      tool_id: tool.id,
                      placement: 'skill-generator',
                    })
                  }
                  className="rounded-xl border border-slate-200 bg-slate-50/70 hover:border-emerald-400 hover:bg-emerald-50/30 p-3.5 flex flex-col justify-between transition-all"
                >
                  <div>
                    <div className="font-bold text-slate-900 text-sm">{tool.name}</div>
                    <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                      {tool.perkBadge}
                    </div>
                  </div>
                  <div className="mt-3 text-xs font-bold text-slate-800 inline-flex items-center gap-1">
                    {tool.ctaLabel} <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
