import React, { useState } from 'react';
import {
  ArrowRight,
  Bot,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Database,
  DollarSign,
  Download,
  ExternalLink,
  FileCode2,
  FileJson,
  Info,
  Layers,
  Play,
  ShoppingBag,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { AFFILIATE_TOOLS } from '../data/affiliates';
import {
  ECOM_RADAR_SKILL_MD,
  RADAR_FAQS,
  SAMPLE_NOTION_ROWS,
  type SampleNotionRow,
} from '../data/blueprints';
import type { RoutePath } from '../components/Navbar';

interface RadarBlueprintPageProps {
  navigate: (path: RoutePath) => void;
}

export const RadarBlueprintPage: React.FC<RadarBlueprintPageProps> = ({ navigate }) => {
  const [copiedSkill, setCopiedSkill] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [rows, setRows] = useState<SampleNotionRow[]>(SAMPLE_NOTION_ROWS);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const pipelineSteps = [
    {
      num: '01',
      title: 'Trigger & Ad Spy',
      tool: 'Pipiads / Schedule',
      icon: <Play className="w-4 h-4" />,
      desc: 'Runs daily at 8:00 AM or when you drop a winning TikTok ad / competitor Shopify URL into Notion.',
    },
    {
      num: '02',
      title: 'Scrape Reviews',
      tool: 'Apify Actor',
      icon: <Workflow className="w-4 h-4" />,
      desc: 'Cleanly extracts product specs, retail pricing, and 50–100 recent 1–3 star complaints without proxy blocks.',
    },
    {
      num: '03',
      title: 'AI Skill Scoring',
      tool: 'LLM + SKILL.md',
      icon: <Bot className="w-4 h-4" />,
      desc: 'Applies our 100-point rubric, mines the exact differentiation angle, and drafts Shopify copy + 3 TikTok hooks.',
    },
    {
      num: '04',
      title: 'Notion Radar DB',
      tool: 'Notion Workspace',
      icon: <Database className="w-4 h-4" />,
      desc: 'Creates a structured card in your Notion Product Radar ranked by Viability Score for 30-second human review.',
    },
    {
      num: '05',
      title: '1-Click Store Push',
      tool: 'Shopify Draft API',
      icon: <ShoppingBag className="w-4 h-4" />,
      desc: 'Flip status to "Approved" in Notion -> Make/n8n automatically generates a ready-to-publish Shopify product draft.',
    },
  ];

  const handleCopySkill = async () => {
    try {
      await navigator.clipboard.writeText(ECOM_RADAR_SKILL_MD);
      setCopiedSkill(true);
      setTimeout(() => setCopiedSkill(false), 2500);
    } catch {
      // fallback
      const textarea = document.createElement('textarea');
      textarea.value = ECOM_RADAR_SKILL_MD;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedSkill(true);
      setTimeout(() => setCopiedSkill(false), 2500);
    }
  };

  const handleDownloadSkill = () => {
    const blob = new Blob([ECOM_RADAR_SKILL_MD], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SKILL.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApproveRow = (idx: number) => {
    setRows((prev) =>
      prev.map((row, i) =>
        i === idx
          ? {
              ...row,
              status:
                row.status === 'Approved -> Shopify' ? 'Needs Review' : 'Approved -> Shopify',
            }
          : row
      )
    );
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* FTC Affiliate Disclosure Banner */}
      <div className="mb-8 rounded-xl bg-slate-100 border border-slate-200 px-4 py-3 flex items-start gap-2.5 text-xs text-slate-600">
        <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p>
          <strong>Affiliate Disclosure:</strong> This playbook contains affiliate links to tools we
          actively use in this workflow (Notion, Make, n8n, Apify, Pipiads, Shopify). If you sign up
          through our links, we may earn a commission at zero extra cost to you.{' '}
          <button
            onClick={() => navigate('/disclosure')}
            className="underline font-medium text-slate-800 hover:text-emerald-700 cursor-pointer"
          >
            Read full disclosure
          </button>
          .
        </p>
      </div>

      {/* Hero Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          Flagship Blueprint #01 · Productivity × AI Agent × Cross-Border
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.12]">
          I Turned Notion into an Automated AI Product Research Radar for Shopify & TikTok Shop
        </h1>

        <p className="mt-4 text-lg text-slate-600 leading-relaxed max-w-3xl">
          Stop wasting 12 hours a week scrolling ad spy tools and reading Amazon 1-star reviews.
          Wire <strong>Notion + Make/n8n + Apify + Pipiads</strong> together so an AI Agent scores
          winning products 0–100, writes your Shopify copy & TikTok hooks, and pushes approved items
          straight into Shopify drafts.
        </p>

        {/* Key Metrics Strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <Clock className="w-3.5 h-3.5 text-emerald-600" /> Time Saved
            </div>
            <div className="text-lg font-extrabold text-slate-900">~12 hrs / wk</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <DollarSign className="w-3.5 h-3.5 text-indigo-600" /> Running Cost
            </div>
            <div className="text-lg font-extrabold text-slate-900">&lt; $20 / mo</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <Workflow className="w-3.5 h-3.5 text-amber-600" /> Setup Time
            </div>
            <div className="text-lg font-extrabold text-slate-900">15 Minutes</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <Layers className="w-3.5 h-3.5 text-teal-600" /> Free Assets
            </div>
            <div className="text-lg font-extrabold text-slate-900">SKILL + 2 JSONs</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => scrollTo('required-stack')}
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            1. Setup Required Tech Stack
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollTo('free-assets')}
            className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            2. Grab Free SKILL.md & JSONs
          </button>
          <button
            onClick={() => navigate('/tools/calculators')}
            className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-indigo-600" />
            Estimate My ROI
          </button>
        </div>
      </div>

      {/* Interactive 5-Node Architecture Pipeline */}
      <section className="mb-14">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
          How the 5-Node Automation Pipeline Works
        </h2>
        <p className="text-sm text-slate-600 mb-5">
          Click any step below to inspect what happens under the hood.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-4">
          {pipelineSteps.map((step, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={step.num}
                onClick={() => setActiveStep(idx)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-emerald-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-mono font-bold ${
                      isActive ? 'text-emerald-400' : 'text-emerald-600'
                    }`}
                  >
                    STEP {step.num}
                  </span>
                  <span className={isActive ? 'text-emerald-400' : 'text-slate-400'}>
                    {step.icon}
                  </span>
                </div>
                <div className="font-bold text-sm leading-tight">{step.title}</div>
                <div
                  className={`text-[11px] mt-1 ${
                    isActive ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {step.tool}
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-4 flex items-start gap-3">
          <span className="px-2 py-0.5 rounded bg-emerald-600 text-white font-mono text-xs font-bold shrink-0 mt-0.5">
            {pipelineSteps[activeStep].num}
          </span>
          <div>
            <div className="font-bold text-slate-900 text-sm">
              {pipelineSteps[activeStep].title} — {pipelineSteps[activeStep].tool}
            </div>
            <p className="text-sm text-slate-700 mt-0.5">{pipelineSteps[activeStep].desc}</p>
          </div>
        </div>
      </section>

      {/* Interactive Live Preview of Notion Ecom Radar DB */}
      <section className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Live Preview: Your Notion Product Radar Database
            </h2>
            <p className="text-sm text-slate-600">
              Try clicking the status button on any row to simulate the 1-click Shopify draft trigger.
            </p>
          </div>
          <a
            href="/downloads/notion-ecom-radar-template.csv"
            download
            className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" /> Download Notion CSV Import Template
          </a>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <Database className="w-4 h-4 text-slate-500" />
              Ecom Radar DB · Auto-Synced by AI Agent
            </div>
            <span className="text-[11px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              4 products scored today
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 bg-slate-50/50">
                  <th className="py-3 px-4 font-semibold">Product</th>
                  <th className="py-3 px-3 font-semibold">Score</th>
                  <th className="py-3 px-3 font-semibold">Est. Retail / Margin</th>
                  <th className="py-3 px-4 font-semibold">Mined 1–3★ Complaint</th>
                  <th className="py-3 px-4 font-semibold">Status (Interactive)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row, idx) => (
                  <tr key={row.productName} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{row.productName}</div>
                      <div className="text-xs text-slate-500">{row.category}</div>
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-extrabold px-2 py-0.5 rounded-md ${
                            row.score >= 80
                              ? 'bg-emerald-100 text-emerald-800'
                              : row.score >= 65
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {row.score}/100
                        </span>
                      </div>
                      <div className="text-[10px] font-semibold text-slate-500 mt-1">
                        {row.verdict}
                      </div>
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <div className="font-semibold text-slate-800">{row.estPrice}</div>
                      <div className="text-xs text-emerald-700 font-medium">{row.margin} markup</div>
                    </td>
                    <td className="py-3.5 px-4 max-w-xs">
                      <div className="text-xs text-slate-700 italic">{row.topComplaint}</div>
                      <div className="text-[11px] text-indigo-700 font-medium mt-1">
                        Angle: {row.winningAngle}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <button
                        onClick={() => handleApproveRow(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          row.status === 'Approved -> Shopify'
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : row.status === 'Needs Review'
                            ? 'bg-amber-100 text-amber-900 hover:bg-amber-200'
                            : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                        }`}
                      >
                        {row.status === 'Approved -> Shopify'
                          ? '✓ Pushed to Shopify'
                          : row.status === 'Needs Review'
                          ? 'Approve -> Push Draft'
                          : 'Archived (Click to Test)'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CORE MONETIZATION SECTION: Required 3-Layer Tech Stack */}
      <section id="required-stack" className="mb-16 scroll-mt-24">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">
            Step 1 · Required 3-Layer Stack
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Tools Needed to Run This Agent (Free Tiers Available)
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Create your free accounts below before importing our workflow JSON so you can connect
            your API keys in one sitting.
          </p>
        </div>

        <div className="space-y-6">
          {/* Layer 1: Productivity */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              Layer 1 — Productivity Command Center
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[AFFILIATE_TOOLS.notion, AFFILIATE_TOOLS.clickup].map((tool, i) => (
                <div
                  key={tool.id}
                  className={`rounded-xl p-4 border flex flex-col justify-between ${
                    i === 0 ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200 bg-slate-50/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-slate-900 text-base">
                        {tool.name} {i === 0 && <span className="text-xs font-semibold text-emerald-700 ml-1">(Primary)</span>}
                        {i === 1 && <span className="text-xs font-medium text-slate-500 ml-1">(Alternative)</span>}
                      </h3>
                      <span className="text-[11px] font-semibold bg-white border border-slate-200 px-2 py-0.5 rounded-full text-slate-700">
                        {tool.perkBadge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{tool.tagline}</p>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className={`w-full py-2.5 px-4 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors ${
                      i === 0
                        ? 'bg-slate-900 hover:bg-emerald-600 text-white'
                        : 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-300'
                    }`}
                  >
                    {tool.ctaLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Layer 2: AI & Automation */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-4">
              Layer 2 — AI Orchestration & Review Scraping
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[AFFILIATE_TOOLS.make, AFFILIATE_TOOLS.n8n, AFFILIATE_TOOLS.apify].map((tool) => (
                <div
                  key={tool.id}
                  className="rounded-xl p-4 border border-slate-200 bg-slate-50/40 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-slate-900 text-base">{tool.name}</h3>
                    </div>
                    <span className="inline-block text-[11px] font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full mb-2">
                      {tool.perkBadge}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{tool.tagline}</p>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="w-full py-2.5 px-3 rounded-lg bg-slate-900 hover:bg-indigo-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {tool.ctaLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-xl bg-indigo-50/60 border border-indigo-200/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-indigo-950">
              <span>
                <strong>Pro Tip (Save $150+/mo):</strong> Running 100+ products/day? Self-host our
                n8n blueprint on a $4.99 KVM VPS with 1-click n8n setup.
              </span>
              <a
                href={AFFILIATE_TOOLS.hostinger.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="shrink-0 font-bold text-indigo-700 hover:text-indigo-900 inline-flex items-center gap-1 underline"
              >
                Deploy n8n on Hostinger VPS
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Layer 3: Cross-Border Stack */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-4">
              Layer 3 — Cross-Border Winning Ad Spy & Storefront
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[AFFILIATE_TOOLS.pipiads, AFFILIATE_TOOLS.shopify].map((tool) => (
                <div
                  key={tool.id}
                  className="rounded-xl p-4 border border-slate-200 bg-slate-50/40 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-slate-900 text-base">{tool.name}</h3>
                      <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                        {tool.perkBadge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{tool.tagline}</p>
                  </div>
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    {tool.ctaLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FREE ASSETS DOWNLOAD SECTION */}
      <section id="free-assets" className="mb-16 scroll-mt-24">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-emerald-600 mb-1">
            Step 2 · 100% Free Downloads
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Download the Workflow JSONs & Copy `SKILL.md`
          </h2>
        </div>

        {/* Download Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <a
            href="/downloads/n8n-notion-ecom-radar-workflow.json"
            download
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-emerald-400 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <FileJson className="w-5 h-5" />
            </div>
            <div className="font-bold text-slate-900 text-base mb-1">n8n Workflow (.json)</div>
            <p className="text-xs text-slate-600 mb-3">
              Complete 7-node n8n template: Webhook/Cron → Apify → OpenAI/Claude → Notion DB →
              Shopify Draft.
            </p>
            <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Download n8n JSON
            </span>
          </a>

          <a
            href="/downloads/make-notion-ecom-radar-blueprint.json"
            download
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-400 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <FileJson className="w-5 h-5" />
            </div>
            <div className="font-bold text-slate-900 text-base mb-1">Make.com Blueprint (.json)</div>
            <p className="text-xs text-slate-600 mb-3">
              Ready-to-import Make scenario blueprint with pre-mapped HTTP/Apify, AI JSON parser,
              Notion & Shopify router.
            </p>
            <span className="text-xs font-bold text-indigo-700 inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Download Make JSON
            </span>
          </a>

          <a
            href="/downloads/notion-ecom-radar-template.csv"
            download
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-400 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-3 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Database className="w-5 h-5" />
            </div>
            <div className="font-bold text-slate-900 text-base mb-1">Notion Radar CSV Template</div>
            <p className="text-xs text-slate-600 mb-3">
              Import directly into Notion to instantly build the 7-column Product Radar database
              with sample scored items.
            </p>
            <span className="text-xs font-bold text-slate-800 inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Download Notion CSV
            </span>
          </a>
        </div>

        {/* SKILL.md Code Box with 1-click copy */}
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg">
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <FileCode2 className="w-4 h-4 text-emerald-400" />
              <span>skills/ecom-product-radar/SKILL.md</span>
              <span className="text-[10px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded">
                Claude Code / Cursor / Antigravity Ready
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopySkill}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                {copiedSkill ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedSkill ? 'Copied to Clipboard!' : 'Copy SKILL.md'}
              </button>
              <button
                onClick={handleDownloadSkill}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download .md
              </button>
            </div>
          </div>
          <pre className="p-5 text-xs sm:text-[13px] leading-relaxed text-slate-200 overflow-x-auto max-h-[420px] font-mono">
            <code>{ECOM_RADAR_SKILL_MD}</code>
          </pre>
        </div>

        {/* Email Lead Magnet Strip */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-emerald-50 to-indigo-50 border border-emerald-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Want the Troubleshooting Checklist + Next 2 Cross-Border Agents?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Get our API key setup cheat sheet & 1 new cross-border AI Skill every Tuesday.
            </p>
          </div>
          {emailSent ? (
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold shrink-0">
              <CheckCircle2 className="w-4 h-4" /> Checklist Sent!
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) {
                  setEmailSent(true);
                  setEmail('');
                }
              }}
              className="flex w-full md:w-auto gap-2 shrink-0"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@store.com"
                className="flex-1 md:w-56 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Send Checklist
              </button>
            </form>
          )}
        </div>
      </section>

      {/* GEO / SEO Structured Cost Comparison Table */}
      <section className="mb-16">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
          Real Monthly Cost Breakdown (Manual VA vs. AI Radar Agent)
        </h2>
        <p className="text-sm text-slate-600 mb-5">
          Transparent unit economics for solo sellers and lean DTC brands scaling to 100+ tested
          products per month.
        </p>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4 font-semibold">Workflow Step</th>
                <th className="py-3.5 px-4 font-semibold">Manual / Part-Time VA</th>
                <th className="py-3.5 px-4 font-semibold text-emerald-700">
                  CrossBorderOS AI Agent Stack
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  Daily Ad & Review Mining
                </td>
                <td className="py-3.5 px-4 text-slate-600">$400–$600/mo (VA labor)</td>
                <td className="py-3.5 px-4 font-semibold text-emerald-700">
                  $0–$19/mo (Apify Free Tier + Pipiads)
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  Automation Orchestration
                </td>
                <td className="py-3.5 px-4 text-slate-600">Manual copy-pasting</td>
                <td className="py-3.5 px-4 font-semibold text-emerald-700">
                  $0–$9/mo (Make) or $4.99/mo (Hostinger n8n)
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  Product Scoring & Copywriting
                </td>
                <td className="py-3.5 px-4 text-slate-600">2–3 hours per product</td>
                <td className="py-3.5 px-4 font-semibold text-emerald-700">
                  ~$0.03 per product (Claude / GPT API)
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  Central Research Database
                </td>
                <td className="py-3.5 px-4 text-slate-600">Scattered spreadsheets</td>
                <td className="py-3.5 px-4 font-semibold text-emerald-700">
                  $0–$10/mo (Notion Workspace)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ Section */}
      <section>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-5">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {RADAR_FAQS.map((item, idx) => {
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
