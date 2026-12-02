import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  ExternalLink,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { AFFILIATE_TOOLS } from '../data/affiliates';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface StackQuizPageProps {
  navigate: (path: RoutePath) => void;
}

type StoreType = 'shopify' | 'tiktok-shop' | 'amazon-fba' | 'multi-channel';
type BudgetTier = 'lean' | 'growth' | 'scale';
type MainGoal = 'product-research' | 'ugc-matrix' | 'ops-fx';

export const StackQuizPage: React.FC<StackQuizPageProps> = ({ navigate }) => {
  const [store, setStore] = useState<StoreType>('shopify');
  const [budget, setBudget] = useState<BudgetTier>('lean');
  const [goal, setGoal] = useState<MainGoal>('product-research');
  const [showResult, setShowResult] = useState(false);

  const recommendation = useMemo(() => {
    const toolIds: string[] = [];

    // Layer 1: Productivity Hub
    if (goal === 'ops-fx') toolIds.push('clickup');
    else if (goal === 'ugc-matrix') toolIds.push('beehiiv');
    else toolIds.push('notion');

    // Layer 2: AI & Automation Engine
    if (budget === 'lean') {
      toolIds.push('make');
    } else if (budget === 'growth') {
      toolIds.push('hostinger', 'n8n');
    } else {
      toolIds.push('n8n', 'lindy');
    }

    if (goal === 'ugc-matrix') {
      toolIds.push('elevenlabs');
      if (budget !== 'lean') toolIds.push('heygen');
    } else if (goal === 'ops-fx') {
      toolIds.push('firecrawl');
    } else {
      toolIds.push('apify');
    }

    // Layer 3: Cross-Border Stack
    if (store === 'amazon-fba') {
      toolIds.push('helium10', 'wise');
    } else if (store === 'tiktok-shop') {
      toolIds.push('pipiads', 'adspower');
    } else if (store === 'multi-channel') {
      toolIds.push('shopify', 'adspower', 'wise');
    } else {
      toolIds.push('shopify', goal === 'ops-fx' ? 'wise' : 'pipiads');
    }

    const uniqueTools = Array.from(new Set(toolIds))
      .slice(0, 5)
      .map((id) => AFFILIATE_TOOLS[id])
      .filter(Boolean);

    const estCost =
      budget === 'lean' ? '$0 – $19/mo' : budget === 'growth' ? '$35 – $65/mo' : '$90 – $150/mo';

    const blueprint: { route: RoutePath; label: string } =
      goal === 'ugc-matrix'
        ? {
            route: '/blueprints/global-ugc-matrix-agent',
            label: 'Playbook #02: Global UGC Matrix & beehiiv Agent',
          }
        : goal === 'ops-fx'
        ? {
            route: '/blueprints/crossborder-ops-finance-os',
            label: 'Playbook #03: Cross-Border Ops, Reviews & FX Margin OS',
          }
        : {
            route: '/blueprints/notion-ecom-radar-agent',
            label: 'Playbook #01: Notion AI Product Research Radar',
          };

    return { uniqueTools, estCost, blueprint };
  }, [store, budget, goal]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-sm mb-3">
          <Sparkles className="w-3.5 h-3.5 text-primary" />
          30-Second Interactive Matcher · Personalized 3-Layer Stack
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
          Find Your Leanest Cross-Border AI Tech Stack
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground max-w-2xl">
          Answer 3 quick questions to get an exact 3-layer stack (Productivity + AI Engine +
          Cross-Border Tools) with monthly cost estimates and free matching JSON blueprints.
        </p>
      </div>

      {!showResult ? (
        <div className="dir-card p-6 sm:p-8 space-y-7">
          {/* Q1 */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2.5">
              1. What is your primary selling channel?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {[
                { id: 'shopify', title: 'Shopify / DTC Store', sub: 'Dropshipping or branded storefront' },
                { id: 'tiktok-shop', title: 'TikTok Shop', sub: 'Short-form viral video & creator affiliates' },
                { id: 'amazon-fba', title: 'Amazon FBA', sub: 'Keyword demand & private label brands' },
                { id: 'multi-channel', title: 'Multi-Channel / Global Agency', sub: 'Multiple stores & currencies' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setStore(opt.id as StoreType)}
                  className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                    store === opt.id
                      ? 'bg-accent border-primary text-foreground'
                      : 'bg-background border-border text-secondary-foreground hover:border-ring'
                  }`}
                >
                  <div className="text-sm font-semibold text-foreground">{opt.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Q2 */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2.5">
              2. What bottleneck costs you the most time or margin right now?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'product-research', title: 'Finding Winning Products', sub: 'Ad spy, review mining & copy' },
                { id: 'ugc-matrix', title: 'Multi-Market Video & Email', sub: 'US/ES/DE UGC + retention' },
                { id: 'ops-fx', title: 'Reviews, CS & FX Fees', sub: '1-star spikes & 3% bank fees' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setGoal(opt.id as MainGoal)}
                  className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                    goal === opt.id
                      ? 'bg-accent border-primary text-foreground'
                      : 'bg-background border-border text-secondary-foreground hover:border-ring'
                  }`}
                >
                  <div className="text-sm font-semibold text-foreground">{opt.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Q3 */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2.5">
              3. Target monthly budget for automation &amp; tools?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'lean', title: 'Ultra-Lean ($0 – $25/mo)', sub: 'Maximize free tiers & Make' },
                { id: 'growth', title: 'Growth ($30 – $80/mo)', sub: '$5 n8n VPS + high-ROI SaaS' },
                { id: 'scale', title: 'Scaling Team ($100+/mo)', sub: 'Managed n8n Cloud + AI teammates' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setBudget(opt.id as BudgetTier)}
                  className={`p-4 rounded-lg border text-left transition-colors cursor-pointer ${
                    budget === opt.id
                      ? 'bg-accent border-primary text-foreground'
                      : 'bg-background border-border text-secondary-foreground hover:border-ring'
                  }`}
                >
                  <div className="text-sm font-semibold text-foreground">{opt.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                trackEvent('quiz_complete', { store, budget, goal });
                setShowResult(true);
              }}
              className="w-full sm:w-auto px-6 h-11 rounded-md bg-primary hover:opacity-90 text-primary-foreground font-semibold text-sm inline-flex items-center justify-center gap-2 cursor-pointer btn-primary-peach"
            >
              Generate My Custom 3-Layer Stack
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="dir-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-trend-green mb-1">
                <CheckCircle2 className="w-4 h-4" /> Your Personalized Stack is Ready
              </div>
              <h2 className="text-xl font-semibold text-foreground">
                Estimated Lean Monthly Cost:{' '}
                <span className="text-primary font-mono">{recommendation.estCost}</span>
              </h2>
              <p className="text-xs text-secondary-foreground mt-1">
                Best matching free workflow: <strong>{recommendation.blueprint.label}</strong>
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => navigate(recommendation.blueprint.route)}
                className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
              >
                Open Matching Free Blueprint <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setShowResult(false)}
                className="h-9 px-3 rounded-md border border-border bg-background hover:border-ring text-secondary-foreground hover:text-foreground text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Retake
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendation.uniqueTools.map((tool, i) => (
              <a
                key={tool.id}
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                onClick={() =>
                  trackEvent('affiliate_click', {
                    tool_id: tool.id,
                    placement: 'stack-quiz-result',
                  })
                }
                className="dir-card p-5 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono text-muted-foreground">
                      0{i + 1} · {tool.categoryLabel}
                    </span>
                    <span className="text-[11px] font-medium text-trend-green">
                      {tool.perkBadge}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                      {tool.name}
                    </h3>
                    <BadgeCheck className="w-4 h-4 text-verified-gold" />
                  </div>
                  <p className="text-xs text-secondary-foreground leading-relaxed mb-4">
                    {tool.tagline}
                  </p>
                </div>
                <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                  <span className="text-muted-foreground font-mono">{tool.startingPrice}</span>
                  <span className="font-medium text-primary inline-flex items-center gap-1">
                    {tool.ctaLabel} <ExternalLink className="w-3 h-3" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
