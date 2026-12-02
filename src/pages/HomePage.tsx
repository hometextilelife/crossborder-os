import React from 'react';
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  Layers,
  Sparkles,
  Wand2,
  Zap,
} from 'lucide-react';
import { BLUEPRINTS } from '../data/blueprints';
import { COMPARISONS } from '../data/comparisons';
import { AFFILIATE_LIST, AFFILIATE_TOOLS } from '../data/affiliates';
import { NewsletterForm } from '../components/NewsletterForm';
import type { RoutePath } from '../components/Navbar';

interface HomePageProps {
  navigate: (path: RoutePath) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {

  const featuredTools = [
    AFFILIATE_TOOLS.notion,
    AFFILIATE_TOOLS.make,
    AFFILIATE_TOOLS.apify,
    AFFILIATE_TOOLS.pipiads,
    AFFILIATE_TOOLS.shopify,
    AFFILIATE_TOOLS.wise,
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#ecfdf5,transparent_45%),radial-gradient(circle_at_bottom_left,#eef2ff,transparent_40%)] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Free AI Skills · Notion Systems · Cross-Border Automation
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-950 tracking-tight leading-[1.08]">
              Run Your Global Store on{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
                AI Agents & Notion
              </span>
              , Not 40-Hour Spreadsheets.
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl">
              Download battle-tested <code className="text-sm font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-800">SKILL.md</code> playbooks, plug-and-play Make/n8n blueprints, and profit calculators built specifically for Shopify, TikTok Shop, and Amazon sellers.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm sm:text-base shadow-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                Explore Notion Radar Blueprint
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/tools/calculators')}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm sm:text-base flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-indigo-600" />
                Open Free Profit & Stack Calculator
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                100% Free JSON & SKILL.md Downloads
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Works with Make.com, n8n & Claude/Cursor
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                No Coding Required
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Blueprints Showcase */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-2">
              Plug-and-Play Systems
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              AI Agent × Cross-Border Blueprints
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Every playbook combines a productivity hub, an AI automation engine, and proven cross-border tools.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {BLUEPRINTS.map((bp, idx) => {
            const accentStyles = [
              {
                card: 'bg-white border-emerald-300 shadow-md shadow-emerald-950/5 ring-1 ring-emerald-500/20',
                badge: 'bg-emerald-100 text-emerald-800',
                btn: 'bg-emerald-600 hover:bg-emerald-700 text-white',
              },
              {
                card: 'bg-white border-indigo-200 shadow-md shadow-indigo-950/5 hover:border-indigo-300',
                badge: 'bg-indigo-100 text-indigo-800',
                btn: 'bg-indigo-600 hover:bg-indigo-700 text-white',
              },
              {
                card: 'bg-white border-amber-200 shadow-md shadow-amber-950/5 hover:border-amber-300',
                badge: 'bg-amber-100 text-amber-900',
                btn: 'bg-slate-900 hover:bg-amber-600 text-white',
              },
            ][idx % 3];

            return (
              <div
                key={bp.slug}
                className={`rounded-2xl border p-6 flex flex-col justify-between transition-all ${accentStyles.card}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${accentStyles.badge}`}>
                      {bp.badge}
                    </span>
                    <span className="text-[11px] font-bold text-emerald-700">● Live</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 leading-snug mb-3">
                    {bp.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {bp.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {bp.stackIds.map((id) => {
                      const tool = AFFILIATE_TOOLS[id];
                      if (!tool) return null;
                      return (
                        <span
                          key={id}
                          className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md border border-slate-200/80"
                        >
                          {tool.name}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-500 pb-4 mb-4 border-b border-slate-100">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      {bp.timeSaved}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3.5 h-3.5 text-indigo-600" />
                      {bp.estMonthlyCost}
                    </span>
                  </div>

                  <button
                    onClick={() => navigate(bp.route)}
                    className={`w-full py-2.5 px-4 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer ${accentStyles.btn}`}
                  >
                    Open Blueprint & Downloads
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Tool Highlight Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="rounded-3xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-3">
              <Zap className="w-4 h-4" />
              Free Interactive Tool
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
              Cross-Border Profit, ROAS & AI Stack Cost Calculator
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Calculate your real break-even ROAS, uncover hidden bank FX fee leakage on USD/EUR payouts, and compare Make.com vs. Zapier vs. self-hosted n8n monthly costs in 30 seconds.
            </p>
          </div>
          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => navigate('/tools/calculators')}
              className="px-5 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Launch Calculators
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('/tools/skill-generator')}
              className="px-5 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Wand2 className="w-4 h-4 text-emerald-400" />
              Build SKILL.md
            </button>
          </div>
        </div>
      </section>

      {/* Featured Lean Tech Stack */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
              Verified 3-Layer Stack
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Tools Powering Our Workflows
            </h2>
          </div>
          <button
            onClick={() => navigate('/stack')}
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            View All {AFFILIATE_LIST.length} Tools
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredTools.map((tool) => (
            <div
              key={tool.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between hover:border-slate-300 hover:shadow-sm transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {tool.categoryLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    {tool.perkBadge}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1.5">{tool.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{tool.tagline}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <span className="text-xs font-medium text-slate-500">{tool.startingPrice}</span>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-emerald-600 transition-colors"
                >
                  {tool.ctaLabel}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Head-to-Head Comparisons SEO/GEO Block */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1.5">
              Before You Subscribe
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Head-to-Head Tool Comparisons
            </h2>
          </div>
          <button
            onClick={() => navigate('/compare')}
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 flex items-center gap-1 cursor-pointer"
          >
            All Comparisons <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {COMPARISONS.slice(0, 4).map((c) => (
            <button
              key={c.slug}
              onClick={() => navigate(c.route)}
              className="text-left bg-white rounded-2xl border border-slate-200 p-5 hover:border-emerald-300 hover:shadow-sm transition-all flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="text-[11px] font-bold text-indigo-600 mb-1.5">{c.badge}</div>
                <h3 className="font-bold text-slate-900 text-sm leading-snug mb-3">{c.headline}</h3>
              </div>
              <span className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1">
                Read Verdict <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Newsletter Lead Magnet */}
      <section id="newsletter-box" className="max-w-4xl mx-auto px-4 sm:px-6 pb-8">
        <div className="rounded-3xl bg-gradient-to-br from-emerald-50 via-white to-indigo-50 border border-emerald-200/80 p-8 sm:p-10 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 mb-3">
            <Layers className="w-4 h-4" />
            Weekly Cross-Border AI Drop
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
            Get 1 Battle-Tested AI Skill & Workflow Every Tuesday
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-6">
            Zero fluff. Every email includes a copy-paste <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-slate-200">SKILL.md</code>, a Make/n8n JSON template, and our exact cost breakdown.
          </p>

          <NewsletterForm
            source="homepage"
            placeholder="founder@yourstore.com"
            buttonText="Send Me Skills"
            successText="You're in! Check your inbox for the Notion Radar Setup Checklist."
          />
          <p className="mt-3 text-[11px] text-slate-500">
            Configure <code className="font-mono">VITE_NEWSLETTER_ENDPOINT</code> to sync directly
            with beehiiv / ConvertKit. Unsubscribe anytime.
          </p>
        </div>
      </section>
    </div>
  );
};
