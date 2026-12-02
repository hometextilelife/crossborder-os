import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  Crown,
  ExternalLink,
  FileCode2,
  FileJson,
  Layers,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface ProBundlePageProps {
  navigate: (path: RoutePath) => void;
}

const PRO_FAQS = [
  {
    q: 'Why buy the Pro Bundle if 3 blueprints are already free?',
    a: 'Our 3 free blueprints give you a complete working foundation. The Pro Bundle is built for sellers and agencies who want the full 15-workflow library (Shopify, Amazon FBA, TikTok Shop, ad fatigue alerts, supplier RFQ bots), pre-linked Notion & ClickUp OS workspaces, and step-by-step video walkthroughs—saving 40+ hours of trial and error.',
  },
  {
    q: 'Is this a recurring subscription or a one-time payment?',
    a: 'One-time payment ($39 launch price). You receive lifetime access to all current n8n/Make JSONs, SKILL.md packs, Notion/ClickUp OS templates, plus every future monthly workflow drop.',
  },
  {
    q: 'What tools or APIs do I need to run the workflows?',
    a: 'Every workflow runs on standard free or lean tiers (Make.com, n8n Cloud or $4.99 self-hosted Hostinger VPS, Apify, Firecrawl, Notion/ClickUp, OpenAI or Anthropic API). Zero proprietary lock-in.',
  },
  {
    q: 'Do you offer a refund guarantee?',
    a: 'Yes. If you import the templates and feel they do not save you at least 10 hours in your first week, email us within 14 days for a full refund.',
  },
];

export const ProBundlePage: React.FC<ProBundlePageProps> = ({ navigate }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const includedModules = [
    {
      icon: <FileJson className="w-5 h-5 text-emerald-600" />,
      title: '15+ Production n8n & Make.com Workflows',
      desc: 'Includes all 3 flagship blueprints PLUS Ad Fatigue Watchdog, Supplier RFQ Negotiator, Amazon PPC Bleeder Alert, Abandoned Cart AI Recovery, and Competitor Price Tracker.',
    },
    {
      icon: <FileCode2 className="w-5 h-5 text-indigo-600" />,
      title: '10 Specialized Ecommerce SKILL.md Packs',
      desc: 'Drop-in skills for Claude Code, Cursor, Antigravity & OpenClaw covering Shopify GEO optimization, Amazon A+ Copy, TikTok Hook Mining, Chargeback Evidence Drafting, and 3-language transcreation.',
    },
    {
      icon: <Layers className="w-5 h-5 text-amber-600" />,
      title: 'Full Linked Notion + ClickUp Ecom OS',
      desc: 'Pre-built relational databases connecting Product Radar, Supplier Lead Times, Ad Creative Testing Matrix, Influencer Seeding CRM, and P0 Support Triage.',
    },
    {
      icon: <Video className="w-5 h-5 text-rose-600" />,
      title: '30-Minute Zero-to-Live Video Walkthroughs',
      desc: 'Over-the-shoulder setup videos covering 1-click Hostinger n8n VPS deployment, API key wiring, webhook debugging, and AdsPower multi-region warm-up SOPs.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
      {/* Hero */}
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold mb-5">
          <Crown className="w-3.5 h-3.5 text-amber-600" />
          One-Time Purchase · Lifetime Updates · 14-Day Guarantee
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.1]">
          The Complete Cross-Border{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
            AI Agent & Ecom OS
          </span>{' '}
          Bundle
        </h1>

        <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
          Skip 40+ hours of wiring webhooks, debugging JSON parsers, and building Notion/ClickUp
          databases from scratch. Get all <strong>15+ n8n & Make workflows</strong>,{' '}
          <strong>10 ecommerce `SKILL.md` files</strong>, and over-the-shoulder setup videos in one
          instant download.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/go/pro-bundle"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('affiliate_click', {
                tool_id: 'pro-bundle',
                placement: 'pro-hero',
              })
            }
            className="w-full sm:w-auto px-7 py-4 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-bold text-base shadow-lg inline-flex items-center justify-center gap-2 transition-colors"
          >
            Get Instant Access — $39 One-Time
            <ExternalLink className="w-4 h-4" />
          </a>
          <button
            onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
            className="w-full sm:w-auto px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            Try Free Playbook #01 First
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500 font-medium">
          <span className="inline-flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" /> Secure Lemon Squeezy / Gumroad Checkout
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-4 h-4 text-indigo-600" /> Instant ZIP + Notion Duplicate Link
          </span>
        </div>
      </div>

      {/* Included Modules Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
        {includedModules.map((mod) => (
          <div
            key={mod.title}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mb-4">
              {mod.icon}
            </div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">{mod.title}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
          </div>
        ))}
      </section>

      {/* Free vs Pro Comparison Card */}
      <section className="mb-16 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Starter Tier
            </div>
            <h3 className="text-2xl font-extrabold text-slate-900 mb-1">Free Forever</h3>
            <div className="text-3xl font-extrabold font-mono text-slate-900 mb-4">$0</div>
            <p className="text-sm text-slate-600 mb-6">
              Everything you need to test your first AI Agent workflow and verify ROI.
            </p>
            <ul className="space-y-3 text-sm text-slate-700 mb-8">
              {[
                '3 Flagship Blueprints (n8n + Make JSONs)',
                '3 Core SKILL.md Playbooks',
                'Starter Notion, ClickUp & Matrix CSV Templates',
                'Free Profit/ROAS, FX & AI Stack Calculators',
                'Free Custom SKILL.md Online Generator',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
            className="w-full py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-sm transition-colors cursor-pointer"
          >
            Explore Free Blueprints
          </button>
        </div>

        <div className="bg-slate-950 text-white rounded-2xl border-2 border-emerald-500 p-7 flex flex-col justify-between shadow-xl relative">
          <span className="absolute -top-3.5 right-6 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-xs font-extrabold tracking-wide">
            BEST VALUE · LAUNCH PRICE
          </span>
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" /> Complete Operator System
            </div>
            <h3 className="text-2xl font-extrabold text-white mb-1">CrossBorderOS Pro Bundle</h3>
            <div className="flex items-baseline gap-2 mb-4">
              <span className="text-4xl font-extrabold font-mono text-emerald-400">$39</span>
              <span className="text-sm text-slate-400 line-through font-mono">$99</span>
              <span className="text-xs text-slate-400">one-time · no subscription</span>
            </div>
            <p className="text-sm text-slate-300 mb-6">
              Built for global Shopify, TikTok Shop & Amazon founders scaling lean with AI.
            </p>
            <ul className="space-y-3 text-sm text-slate-200 mb-8">
              {[
                'Everything in Free Forever',
                '15+ Ready-to-Import n8n & Make.com Workflows',
                '10 Advanced Cross-Border SKILL.md Files',
                'Full Relational Notion + ClickUp Ecom OS Workspace',
                '30-Min Over-the-Shoulder Setup & VPS Videos',
                'Multi-Account Proxy Warm-Up & Chargeback SOPs',
                'Lifetime Updates (Every New Monthly Blueprint)',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <a
            href="/go/pro-bundle"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('affiliate_click', {
                tool_id: 'pro-bundle',
                placement: 'pro-pricing-card',
              })
            }
            className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 transition-colors"
          >
            Unlock Pro Bundle Now ($39)
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-5 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {PRO_FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
