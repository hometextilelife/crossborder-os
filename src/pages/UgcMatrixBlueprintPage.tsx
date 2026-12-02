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
  DollarSign,
  Download,
  ExternalLink,
  FileCode2,
  FileJson,
  Globe2,
  Info,
  Mail,
  Mic,
  Shield,
  Sparkles,
  Table2,
  Video,
  Workflow,
} from 'lucide-react';
import { AFFILIATE_TOOLS } from '../data/affiliates';
import {
  GLOBAL_UGC_SKILL_MD,
  SAMPLE_UGC_MARKETS,
  UGC_MATRIX_FAQS,
} from '../data/blueprints';
import type { RoutePath } from '../components/Navbar';

interface UgcMatrixBlueprintPageProps {
  navigate: (path: RoutePath) => void;
}

export const UgcMatrixBlueprintPage: React.FC<UgcMatrixBlueprintPageProps> = ({ navigate }) => {
  const [copiedSkill, setCopiedSkill] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedLang, setSelectedLang] = useState<'US' | 'ES' | 'DE'>('US');
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);

  const activeMarket =
    SAMPLE_UGC_MARKETS.find((m) => m.code === selectedLang) ?? SAMPLE_UGC_MARKETS[0];

  const pipelineSteps = [
    {
      num: '01',
      title: '1 Winning Source',
      tool: 'Webhook / Notion',
      icon: <Video className="w-4 h-4" />,
      desc: 'Drop 1 winning product brief or raw demo clip URL into the trigger form to kick off global localization.',
    },
    {
      num: '02',
      title: 'Cultural Script Skill',
      tool: 'LLM + SKILL.md',
      icon: <Bot className="w-4 h-4" />,
      desc: 'Transcreates (not literally translates) into native US, Spanish, and German 35-second UGC scripts + hooks.',
    },
    {
      num: '03',
      title: 'Voice & Lip-Sync',
      tool: 'ElevenLabs + HeyGen',
      icon: <Mic className="w-4 h-4" />,
      desc: 'Calls ElevenLabs API for native studio voiceovers and queues localized lip-synced video variants in HeyGen.',
    },
    {
      num: '04',
      title: 'Safe Multi-Account',
      tool: 'AdsPower / Multilogin',
      icon: <Shield className="w-4 h-4" />,
      desc: 'Logs every ready asset into your isolated regional browser profile tracker to prevent TikTok/Meta shadowbans.',
    },
    {
      num: '05',
      title: 'DTC Email Retention',
      tool: 'beehiiv Auto-Draft',
      icon: <Mail className="w-4 h-4" />,
      desc: 'Automatically pushes a matching 180-word high-converting product story draft into your beehiiv newsletter.',
    },
  ];

  const handleCopySkill = async () => {
    try {
      await navigator.clipboard.writeText(GLOBAL_UGC_SKILL_MD);
      setCopiedSkill(true);
      setTimeout(() => setCopiedSkill(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = GLOBAL_UGC_SKILL_MD;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedSkill(true);
      setTimeout(() => setCopiedSkill(false), 2500);
    }
  };

  const handleDownloadSkill = () => {
    const blob = new Blob([GLOBAL_UGC_SKILL_MD], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'global-ugc-localization-SKILL.md';
    a.click();
    URL.revokeObjectURL(url);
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
          integrate (beehiiv, ElevenLabs, HeyGen, Hostinger, AdsPower, Multilogin). Signing up
          through our links supports our free templates at no extra cost to you.{' '}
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
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold mb-4">
          <Globe2 className="w-3.5 h-3.5" />
          Playbook #02 · Multi-Market UGC Matrix × Email Retention
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.12]">
          Turn 1 Winning Product Video into a 3-Country UGC Matrix & Automated beehiiv Funnel
        </h1>

        <p className="mt-4 text-lg text-slate-600 leading-relaxed max-w-3xl">
          Scale one winning product across the US, Spanish, and German markets without hiring a
          multilingual agency. Combine <strong>ElevenLabs + HeyGen + AdsPower + beehiiv</strong>{' '}
          orchestrated on a $4.99 self-hosted n8n VPS or Make.com.
        </p>

        {/* Key Metrics Strip */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <Clock className="w-3.5 h-3.5 text-emerald-600" /> Time Saved
            </div>
            <div className="text-lg font-extrabold text-slate-900">~18 hrs / wk</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <Globe2 className="w-3.5 h-3.5 text-indigo-600" /> Markets Covered
            </div>
            <div className="text-lg font-extrabold text-slate-900">US · ES · DE</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <DollarSign className="w-3.5 h-3.5 text-amber-600" /> Lean Stack Cost
            </div>
            <div className="text-lg font-extrabold text-slate-900">~$35 / mo</div>
          </div>
          <div className="bg-white rounded-xl border border-slate-200 p-3.5">
            <div className="text-xs text-slate-500 flex items-center gap-1 mb-1">
              <Workflow className="w-3.5 h-3.5 text-teal-600" /> Free Downloads
            </div>
            <div className="text-lg font-extrabold text-slate-900">SKILL + 2 JSONs</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            onClick={() => scrollTo('required-stack-2')}
            className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            1. Setup Multi-Market Stack
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollTo('free-assets-2')}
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
            Compare VPS vs. Make Cost
          </button>
        </div>
      </div>

      {/* Interactive 5-Node Pipeline */}
      <section className="mb-14">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
          How the 5-Node Multilingual Content & Retention Engine Works
        </h2>
        <p className="text-sm text-slate-600 mb-5">
          Click any node to inspect how 1 product brief turns into 3 regional video creatives + 1
          beehiiv retention drop.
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
                    : 'bg-white text-slate-800 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-xs font-mono font-bold ${
                      isActive ? 'text-indigo-400' : 'text-indigo-600'
                    }`}
                  >
                    STEP {step.num}
                  </span>
                  <span className={isActive ? 'text-indigo-400' : 'text-slate-400'}>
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

        <div className="rounded-xl bg-indigo-50/70 border border-indigo-200 p-4 flex items-start gap-3">
          <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-mono text-xs font-bold shrink-0 mt-0.5">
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

      {/* Interactive Multilingual Localization Previewer */}
      <section className="mb-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Live Output Preview: 1 Product → 3 Native Markets
            </h2>
            <p className="text-sm text-slate-600">
              Switch target countries below to see how our AI Skill adapts hooks, voice presets,
              isolated AdsPower profiles, and beehiiv email subjects.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-200/80 gap-1 self-start">
            {(['US', 'ES', 'DE'] as const).map((code) => (
              <button
                key={code}
                onClick={() => setSelectedLang(code)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedLang === code
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {code === 'US' ? '🇺🇸 US (en-US)' : code === 'ES' ? '🇪🇸 ES (es-ES)' : '🇩🇪 DE (de-DE)'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Active Region Output
              </span>
              <h3 className="text-lg font-extrabold text-slate-900">{activeMarket.label}</h3>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-medium flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-emerald-600" />
                {activeMarket.adspowerProfile}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 font-medium flex items-center gap-1.5">
                <Mic className="w-3.5 h-3.5 text-indigo-600" />
                {activeMarket.voiceModel}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-1">
                  [0–3s Scroll-Stopping Hook]
                </div>
                <p className="text-sm font-bold text-slate-900">{activeMarket.hook}</p>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                  [4–25s ElevenLabs / HeyGen Body Script]
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {activeMarket.scriptPreview}
                </p>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-indigo-700 mb-1">
                  [26–35s Native CTA]
                </div>
                <p className="text-sm font-semibold text-slate-900">{activeMarket.cta}</p>
              </div>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-emerald-50/70 to-indigo-50/70 border border-emerald-200 p-5 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 mb-2">
                  <Mail className="w-4 h-4" /> Auto-Generated beehiiv Retention Email Draft
                </div>
                <div className="bg-white rounded-lg border border-slate-200 p-3.5 mb-3">
                  <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                    Subject Line
                  </div>
                  <div className="text-sm font-bold text-slate-900 mt-0.5">
                    {activeMarket.beehiivSubject}
                  </div>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your workflow automatically saves this localized email into{' '}
                  <strong>beehiiv</strong> as a ready-to-send broadcast so every winning TikTok
                  angle also drives zero-CPA repeat purchases.
                </p>
              </div>
              <a
                href={AFFILIATE_TOOLS.beehiiv.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="mt-4 w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                Start Free on beehiiv (Up to 2,500 Subs)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CORE MONETIZATION: 3-Layer Stack */}
      <section id="required-stack-2" className="mb-16 scroll-mt-24">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
            Step 1 · Required 3-Layer Stack
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Tools Powering the Global UGC Matrix
          </h2>
        </div>

        <div className="space-y-6">
          {/* Layer 1: Retention & Growth */}
          <div className="bg-white rounded-2xl border border-emerald-200 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-4">
              Layer 1 — Retention & Email Growth Hub
            </div>
            <div className="rounded-xl p-5 border border-emerald-300 bg-emerald-50/40 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <h3 className="font-bold text-slate-900 text-lg">{AFFILIATE_TOOLS.beehiiv.name}</h3>
                  <span className="text-[11px] font-semibold bg-white border border-emerald-200 px-2.5 py-0.5 rounded-full text-emerald-800">
                    {AFFILIATE_TOOLS.beehiiv.perkBadge}
                  </span>
                </div>
                <p className="text-sm text-slate-600 max-w-xl">
                  {AFFILIATE_TOOLS.beehiiv.tagline} Receives automated weekly drafts straight from
                  n8n or Make.com.
                </p>
              </div>
              <a
                href={AFFILIATE_TOOLS.beehiiv.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="shrink-0 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                {AFFILIATE_TOOLS.beehiiv.ctaLabel}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Layer 2: AI Voice, Video & Self-Hosted Automation */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-4">
              Layer 2 — AI Voiceover, Lip-Sync Dubbing & Lean VPS Orchestration
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[AFFILIATE_TOOLS.elevenlabs, AFFILIATE_TOOLS.heygen, AFFILIATE_TOOLS.hostinger].map(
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

          {/* Layer 3: Cross-Border Multi-Account Isolation */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-4">
              Layer 3 — Cross-Border Multi-Account Antidetect Protection
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[AFFILIATE_TOOLS.adspower, AFFILIATE_TOOLS.multilogin].map((tool, i) => (
                <div
                  key={tool.id}
                  className="rounded-xl p-4 border border-slate-200 bg-slate-50/40 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-bold text-slate-900 text-base">
                        {tool.name}{' '}
                        <span className="text-xs font-medium text-slate-500">
                          {i === 0 ? '(Best for Solo & RPA)' : '(Best for Enterprise Teams)'}
                        </span>
                      </h3>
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
        </div>
      </section>

      {/* FREE ASSETS DOWNLOAD SECTION */}
      <section id="free-assets-2" className="mb-16 scroll-mt-24">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
            Step 2 · 100% Free Downloads
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Download Matrix Workflow JSONs & Copy `SKILL.md`
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <a
            href="/downloads/n8n-global-ugc-matrix-workflow.json"
            download
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-emerald-400 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <FileJson className="w-5 h-5" />
            </div>
            <div className="font-bold text-slate-900 text-base mb-1">n8n Matrix Workflow (.json)</div>
            <p className="text-xs text-slate-600 mb-3">
              6-node n8n flow: Product Input → Multilingual Script LLM → ElevenLabs Voice → HeyGen
              Job → beehiiv Email Draft.
            </p>
            <span className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Download n8n JSON
            </span>
          </a>

          <a
            href="/downloads/make-global-ugc-matrix-blueprint.json"
            download
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-400 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <FileJson className="w-5 h-5" />
            </div>
            <div className="font-bold text-slate-900 text-base mb-1">Make.com Blueprint (.json)</div>
            <p className="text-xs text-slate-600 mb-3">
              No-code Make blueprint connecting Webhook, LLM JSON transcreation, ElevenLabs API,
              and beehiiv post drafts.
            </p>
            <span className="text-xs font-bold text-indigo-700 inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Download Make JSON
            </span>
          </a>

          <a
            href="/downloads/multiregion-matrix-tracker-template.csv"
            download
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-400 hover:shadow-md transition-all group"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center mb-3 group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Table2 className="w-5 h-5" />
            </div>
            <div className="font-bold text-slate-900 text-base mb-1">
              Multi-Account Matrix Tracker (.csv)
            </div>
            <p className="text-xs text-slate-600 mb-3">
              Import into Notion or Google Sheets to map AdsPower profiles, proxies, posting slots,
              and localized hooks safely.
            </p>
            <span className="text-xs font-bold text-slate-800 inline-flex items-center gap-1">
              <Download className="w-3.5 h-3.5" /> Download Tracker CSV
            </span>
          </a>
        </div>

        {/* SKILL.md Code Box */}
        <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 shadow-lg">
          <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
              <FileCode2 className="w-4 h-4 text-indigo-400" />
              <span>skills/global-ugc-localization/SKILL.md</span>
              <span className="text-[10px] bg-slate-800 text-indigo-300 px-2 py-0.5 rounded">
                US · ES · DE Transcreation Ready
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopySkill}
                className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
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
            <code>{GLOBAL_UGC_SKILL_MD}</code>
          </pre>
        </div>

        {/* Email Lead Magnet */}
        <div className="mt-6 rounded-2xl bg-gradient-to-r from-indigo-50 to-emerald-50 border border-indigo-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-slate-900 text-base">
              Want Our Multi-Account Proxy & Warm-Up SOP Checklist?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Avoid day-1 shadowbans on TikTok Shop & Meta Ads + get 1 new AI Skill every Tuesday.
            </p>
          </div>
          {emailSent ? (
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold shrink-0">
              <CheckCircle2 className="w-4 h-4" /> SOP Sent!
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
                placeholder="founder@brand.com"
                className="flex-1 md:w-56 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-indigo-600 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                Get Free SOP
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Cost Comparison Table */}
      <section className="mb-16">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-2">
          Monthly Cost: Traditional Multilingual Agency vs. Solo AI Matrix
        </h2>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden mt-4">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-3.5 px-4 font-semibold">Function</th>
                <th className="py-3.5 px-4 font-semibold">Traditional Creators & Agency</th>
                <th className="py-3.5 px-4 font-semibold text-indigo-700">
                  CrossBorderOS Matrix Stack
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  3-Language UGC Voice & Video
                </td>
                <td className="py-3.5 px-4 text-slate-600">$1,500–$3,000/mo</td>
                <td className="py-3.5 px-4 font-semibold text-indigo-700">
                  $20–$34/mo (ElevenLabs + HeyGen)
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  Multi-Region Account Isolation
                </td>
                <td className="py-3.5 px-4 text-slate-600">Extra laptops / risky bans</td>
                <td className="py-3.5 px-4 font-semibold text-indigo-700">
                  $0–$9/mo (AdsPower 5 Free Profiles)
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  Workflow Engine (Unlimited Runs)
                </td>
                <td className="py-3.5 px-4 text-slate-600">$99+/mo Zapier</td>
                <td className="py-3.5 px-4 font-semibold text-indigo-700">
                  $4.99/mo (Hostinger Self-Hosted n8n)
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  DTC Email Retention Broadcasts
                </td>
                <td className="py-3.5 px-4 text-slate-600">$150+/mo legacy ESP</td>
                <td className="py-3.5 px-4 font-semibold text-indigo-700">
                  $0/mo up to 2,500 subs (beehiiv)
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
          {UGC_MATRIX_FAQS.map((item, idx) => {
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
