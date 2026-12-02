import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Calculator,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  DollarSign,
  Download,
  ExternalLink,
  FileCode2,
  FileJson,
  Flame,
  Info,
  KanbanSquare,
  Landmark,
  MailCheck,
  SearchCheck,
  ShieldAlert,
  Table2,
  Workflow,
} from 'lucide-react';
import { AFFILIATE_TOOLS } from '../data/affiliates';
import {
  CROSSBORDER_OPS_SKILL_MD,
  OPS_FINANCE_FAQS,
  SAMPLE_OPS_TICKETS,
  type SampleOpsTicket,
} from '../data/blueprints';
import type { RoutePath } from '../components/Navbar';

interface OpsFinanceBlueprintPageProps {
  navigate: (path: RoutePath) => void;
}

export const OpsFinanceBlueprintPage: React.FC<OpsFinanceBlueprintPageProps> = ({ navigate }) => {
  const [copiedSkill, setCopiedSkill] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [tickets, setTickets] = useState<SampleOpsTicket[]>(SAMPLE_OPS_TICKETS);
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const pipelineSteps = [
    {
      num: '01',
      title: 'Store & Review Watch',
      tool: 'Firecrawl / Helium 10',
      icon: <SearchCheck className="w-4 h-4" />,
      desc: 'Polls Amazon ASIN reviews, Shopify support tickets, and payout summaries on a daily or hourly cron.',
    },
    {
      num: '02',
      title: 'Ops & FX Triage Skill',
      tool: 'LLM + SKILL.md',
      icon: <Bot className="w-4 h-4" />,
      desc: 'Assigns P0/P1/P2 severity, tags defect spikes vs. shipping delays, and flags bank FX spreads above 1.5%.',
    },
    {
      num: '03',
      title: 'Auto-Route to Board',
      tool: 'ClickUp / monday.com',
      icon: <KanbanSquare className="w-4 h-4" />,
      desc: 'Creates color-coded action tasks in ClickUp or monday.com assigned to CS Lead, Supplier Ops, or Finance.',
    },
    {
      num: '04',
      title: 'Localized Reply Draft',
      tool: 'Lindy / Gumloop',
      icon: <MailCheck className="w-4 h-4" />,
      desc: 'Attaches a concise, empathetic native reply (EN/DE/ES) so your support lead reviews and sends in 5 seconds.',
    },
    {
      num: '05',
      title: 'Margin Defense Alert',
      tool: 'Wise Business Rails',
      icon: <Landmark className="w-4 h-4" />,
      desc: 'Calculates exact dollars leaked to traditional bank wires and prompts instant settlement routing to Wise.',
    },
  ];

  const toggleResolved = (id: string) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, resolved: !t.resolved } : t))
    );
  };

  const handleCopySkill = async () => {
    try {
      await navigator.clipboard.writeText(CROSSBORDER_OPS_SKILL_MD);
      setCopiedSkill(true);
      setTimeout(() => setCopiedSkill(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CROSSBORDER_OPS_SKILL_MD;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedSkill(true);
      setTimeout(() => setCopiedSkill(false), 2500);
    }
  };

  const handleDownloadSkill = () => {
    const blob = new Blob([CROSSBORDER_OPS_SKILL_MD], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'crossborder-ops-finance-SKILL.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* FTC Affiliate Disclosure */}
      <div className="mb-8 rounded-xl bg-slate-100 border border-slate-200 px-4 py-3 flex items-start gap-2.5 text-xs text-slate-600">
        <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p>
          <strong>Affiliate Disclosure:</strong> This playbook contains affiliate links to tools
          used in this ops pipeline (ClickUp, monday.com, Firecrawl, Gumloop, Lindy, Wise Business,
          Helium 10). We may earn a commission at zero extra cost to you.{' '}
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
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-bold mb-4">
          <ShieldAlert className="w-3.5 h-3.5" />
          Playbook #03 · Multi-Store Support, Review Defense & FX Margin OS
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.12]">
          Automate Cross-Border Negative Review Triage, Native Support Drafts & FX Margin Alerts
        </h1>

        <p className="mt-4 text-lg text-slate-600 leading-relaxed max-w-3xl">
          Protect your Amazon FBA & Shopify store ratings and stop losing 3% on international bank
          payouts. Wire <strong>Firecrawl + ClickUp/monday.com + Wise + Helium 10</strong> into an
          autonomous COO Agent that routes P0 defects and drafts multilingual replies 24/7.
        </p>

        {/* Key Metrics Strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <Clock className="w-3.5 h-3.5 text-emerald-600" /> Ops Time Saved
            </div>
            <div className="text-lg font-extrabold text-slate-900">~15 hrs / wk</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <Flame className="w-3.5 h-3.5 text-rose-600" /> Defect Detection
            </div>
            <div className="text-lg font-extrabold text-slate-900">24/7 P0 Alerts</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <DollarSign className="w-3.5 h-3.5 text-amber-600" /> Lean Stack Cost
            </div>
            <div className="text-lg font-extrabold text-slate-900">~$29 / mo</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <Workflow className="w-3.5 h-3.5 text-indigo-600" /> Free Assets
            </div>
            <div className="text-lg font-extrabold text-slate-900">SKILL + 2 JSONs</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => scrollTo('required-stack-3')}
            className="px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            1. Setup Ops & Finance Stack
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollTo('free-assets-3')}
            className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            2. Grab Free SKILL.md & JSONs
          </button>
          <button
            onClick={() => navigate('/tools/calculators')}
            className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-emerald-600" />
            Audit My FX Fee Leakage
          </button>
        </div>
      </div>

      {/* Interactive 5-Node Architecture */}
      <section className="mb-14">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
          How the 5-Node Ops & Margin Defense Pipeline Works
        </h2>
        <p className="text-sm text-slate-600 mb-5">
          Click any step to inspect how defects, angry reviews, and FX fee leaks are caught before
          they hurt your store.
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
                    : 'bg-white text-slate-800 border-slate-200 hover:border-amber-400'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-mono font-bold ${
                      isActive ? 'text-amber-400' : 'text-amber-600'
                    }`}
                  >
                    STEP {step.num}
                  </span>
                  <span className={isActive ? 'text-amber-400' : 'text-slate-400'}>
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

        <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 flex items-start gap-3">
          <span className="px-2 py-0.5 rounded bg-amber-600 text-white font-mono text-xs font-bold shrink-0 mt-0.5">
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

      {/* Interactive ClickUp / Ops Triage Queue Preview */}
      <section className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Live Preview: ClickUp Auto-Triaged Cross-Border Ops Queue
            </h2>
            <p className="text-sm text-slate-600">
              Click any ticket button to approve the AI-drafted reply or mark the alert resolved.
            </p>
          </div>
          <a
            href="/downloads/clickup-crossborder-ops-template.csv"
            download
            className="text-xs font-semibold text-amber-700 hover:text-amber-900 inline-flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" /> Download ClickUp CSV Board Template
          </a>
        </div>

        <div className="space-y-3">
          {tickets.map((t) => (
            <div
              key={t.id}
              className={`rounded-2xl border p-5 transition-all ${
                t.resolved
                  ? 'bg-slate-50 border-slate-200 opacity-75'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-500">{t.id}</span>
                    <span
                      className={`text-[11px] font-extrabold px-2 py-0.5 rounded ${
                        t.priority === 'P0'
                          ? 'bg-rose-100 text-rose-800'
                          : t.priority === 'P1'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {t.priority}
                    </span>
                    <span className="text-[11px] font-mono bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                      {t.rootCause}
                    </span>
                    <span className="text-xs font-semibold text-indigo-700">{t.channel}</span>
                    <span className="text-xs text-slate-500">→ {t.assignedTeam}</span>
                  </div>

                  <p className="text-sm font-bold text-slate-900">{t.summary}</p>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-3 text-xs text-slate-700">
                    <span className="font-bold text-emerald-700 block mb-1">
                      AI-Drafted Action / Native Reply:
                    </span>
                    {t.draftReply}
                  </div>
                </div>

                <div className="shrink-0 flex md:flex-col items-center md:items-end gap-2">
                  <button
                    onClick={() => toggleResolved(t.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      t.resolved
                        ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        : 'bg-slate-900 text-white hover:bg-emerald-600'
                    }`}
                  >
                    {t.resolved ? '✓ Approved & Resolved' : 'Approve & Send Draft'}
                  </button>
                  {t.rootCause === 'FX_FEE_ALERT' && (
                    <a
                      href={AFFILIATE_TOOLS.wise.url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="text-[11px] font-bold text-amber-700 hover:text-amber-900 inline-flex items-center gap-1 underline"
                    >
                      Fix via Wise Business <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CORE MONETIZATION: 3-Layer Stack */}
      <section id="required-stack-3" className="mb-16 scroll-mt-24">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
            Step 1 · Required 3-Layer Stack
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Tools Powering Your Cross-Border Ops & Finance OS
          </h2>
        </div>

        <div className="space-y-6">
          {/* Layer 1: Team Ops Hub */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-4">
              Layer 1 — Team Operations & Ticket Routing Hub
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[AFFILIATE_TOOLS.clickup, AFFILIATE_TOOLS.monday].map((tool, i) => (
                <div
                  key={tool.id}
                  className={`rounded-xl p-4 border flex flex-col justify-between ${
                    i === 0 ? 'border-amber-300 bg-amber-50/30' : 'border-slate-200 bg-slate-50/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-slate-900 text-base">
                        {tool.name}{' '}
                        <span className="text-xs font-medium text-slate-500">
                          {i === 0 ? '(Primary)' : '(Enterprise Alt)'}
                        </span>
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
                        ? 'bg-slate-900 hover:bg-amber-600 text-white'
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

          {/* Layer 2: AI Scraping & Agent Orchestration */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-4">
              Layer 2 — Clean Markdown Scraping & AI Agent Orchestration
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[AFFILIATE_TOOLS.firecrawl, AFFILIATE_TOOLS.gumloop, AFFILIATE_TOOLS.lindy].map(
                (tool) => (
                  <div
                    key={tool.id}
                    className="rounded-xl p-4 border border-slate-200 bg-slate-50/40 flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="font-bold text-slate-900 text-base mb-1">{tool.name}</h3>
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
                )
              )}
            </div>
          </div>

          {/* Layer 3: Cross-Border Finance & Amazon FBA Intelligence */}
          <div className="bg-white rounded-2xl border border-emerald-200 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-4">
              Layer 3 — Cross-Border Multi-Currency Finance & Amazon Intelligence
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[AFFILIATE_TOOLS.wise, AFFILIATE_TOOLS.helium10].map((tool) => (
                <div
                  key={tool.id}
                  className="rounded-xl p-4 border border-slate-200 bg-emerald-50/20 flex flex-col justify-between"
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
      <section id="free-assets-3" className="mb-16 scroll-mt-24">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
            Step 2 · 100% Free Downloads
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Download Ops Workflow JSONs & Copy `SKILL.md`
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <a
            href="/downloads/n8n-crossborder-ops-finance-workflow.json"
            download
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-emerald-400 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <FileJson className="w-5 h-5" />
            </div>
            <div className="font-bold text-slate-900 text-base mb-1">n8n Ops Workflow (.json)</div>
            <p className="text-xs text-slate-600 mb-3">
              7-node n8n workflow: Cron/Webhook → Firecrawl Markdown → Ops Triage LLM → ClickUp
              Task API → P0 Slack Alert.
            </p>
            <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Download n8n JSON
            </span>
          </a>

          <a
            href="/downloads/make-crossborder-ops-finance-blueprint.json"
            download
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-amber-400 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center mb-3 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <FileJson className="w-5 h-5" />
            </div>
            <div className="font-bold text-slate-900 text-base mb-1">Make.com Blueprint (.json)</div>
            <p className="text-xs text-slate-600 mb-3">
              Importable Make scenario connecting Firecrawl API, AI Severity Classifier, ClickUp
              Task Creation, and P0 Email Alerts.
            </p>
            <span className="text-xs font-bold text-amber-700 inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Download Make JSON
            </span>
          </a>

          <a
            href="/downloads/clickup-crossborder-ops-template.csv"
            download
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-400 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-3 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Table2 className="w-5 h-5" />
            </div>
            <div className="font-bold text-slate-900 text-base mb-1">ClickUp Ops Board (.csv)</div>
            <p className="text-xs text-slate-600 mb-3">
              Import straight into ClickUp or monday.com with pre-configured Priority, Root Cause,
              FX Alert, and Reply Draft columns.
            </p>
            <span className="text-xs font-bold text-slate-800 inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Download ClickUp CSV
            </span>
          </a>
        </div>

        {/* SKILL.md Box */}
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg">
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <FileCode2 className="w-4 h-4 text-amber-400" />
              <span>skills/crossborder-ops-finance-agent/SKILL.md</span>
              <span className="text-[10px] bg-slate-800 text-amber-300 px-2 py-0.5 rounded">
                CS Triage + FX Margin Audit
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopySkill}
                className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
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
          <pre className="p-5 text-xs sm:text-[13px] leading-relaxed text-slate-200 overflow-x-auto max-h-[400px] font-mono">
            <code>{CROSSBORDER_OPS_SKILL_MD}</code>
          </pre>
        </div>

        {/* Email Lead Magnet */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-amber-50 to-emerald-50 border border-amber-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              Get Our Multi-Store Chargeback & FX Margin Defense Playbook
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Includes pre-written dispute templates + 1 new Cross-Border AI Skill every Tuesday.
            </p>
          </div>
          {emailSent ? (
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold shrink-0">
              <CheckCircle2 className="w-4 h-4" /> Playbook Sent!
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
                placeholder="ops@yourbrand.com"
                className="flex-1 md:w-56 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-amber-600 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Send Playbook
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Cost Comparison Table */}
      <section className="mb-16">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
          Annual ROI: Manual Support + Bank Wires vs. Automated Ops OS
        </h2>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mt-4">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4 font-semibold">Ops Category</th>
                <th className="py-3.5 px-4 font-semibold">Manual Multi-Store Setup</th>
                <th className="py-3.5 px-4 font-semibold text-emerald-700">
                  CrossBorderOS Ops & Finance Stack
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  Daily Negative Review & Inbox Triage
                </td>
                <td className="py-3.5 px-4 text-slate-600">$800–$1,500/mo (CS VA)</td>
                <td className="py-3.5 px-4 font-semibold text-emerald-700">
                  ~$16–$29/mo (Firecrawl + ClickUp + AI)
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  FX Markup on $300k/yr Global Payouts
                </td>
                <td className="py-3.5 px-4 text-rose-600 font-semibold">~$9,600/yr lost (3.2%)</td>
                <td className="py-3.5 px-4 font-semibold text-emerald-700">
                  ~$1,350/yr via Wise (~$8,250 saved/yr)
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  Batch Defect Response Time
                </td>
                <td className="py-3.5 px-4 text-slate-600">5–14 days (too late for rating)</td>
                <td className="py-3.5 px-4 font-semibold text-emerald-700">
                  Under 1 hour (Auto P0 ClickUp Alert)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-extrabold text-slate-900 mb-5">
          Frequently Asked Questions
        </h2>
        <div className="space-y-3">
          {OPS_FINANCE_FAQS.map((item, idx) => {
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
