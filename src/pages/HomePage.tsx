import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cpu,
  Crown,
  DollarSign,
  ExternalLink,
  FileCode2,
  Globe2,
  Info,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Tag,
  TrendingUp,
  Wand2,
} from 'lucide-react';
import { BLUEPRINTS } from '../data/blueprints';
import { COMPARISONS } from '../data/comparisons';
import { AFFILIATE_LIST, type ToolCategory } from '../data/affiliates';
import { NewsletterForm } from '../components/NewsletterForm';
import { useI18n } from '../i18n/I18nContext';
import { BLUEPRINT_I18N, COMPARISON_I18N } from '../i18n/content-i18n';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface HomePageProps {
  navigate: (path: RoutePath) => void;
}

const TOOL_ICON_STYLES: Record<string, { bg: string; fg: string; abbr: string }> = {
  notion: { bg: '#262626', fg: '#ffffff', abbr: 'N' },
  clickup: { bg: '#5b21b6', fg: '#ffffff', abbr: 'CU' },
  monday: { bg: '#be123c', fg: '#ffffff', abbr: 'M' },
  beehiiv: { bg: '#b45309', fg: '#ffffff', abbr: 'bh' },
  make: { bg: '#6d28d9', fg: '#ffffff', abbr: 'Mk' },
  n8n: { bg: '#c2410c', fg: '#ffffff', abbr: 'n8' },
  gumloop: { bg: '#047857', fg: '#ffffff', abbr: 'GL' },
  lindy: { bg: '#1d4ed8', fg: '#ffffff', abbr: 'Li' },
  apify: { bg: '#0f766e', fg: '#ffffff', abbr: 'Ap' },
  firecrawl: { bg: '#ea580c', fg: '#ffffff', abbr: 'FC' },
  hostinger: { bg: '#4f46e5', fg: '#ffffff', abbr: 'H' },
  elevenlabs: { bg: '#262626', fg: '#ffffff', abbr: 'XI' },
  heygen: { bg: '#7c3aed', fg: '#ffffff', abbr: 'HG' },
  pipiads: { bg: '#db2777', fg: '#ffffff', abbr: 'PP' },
  shopify: { bg: '#15803d', fg: '#ffffff', abbr: 'Sh' },
  adspower: { bg: '#2563eb', fg: '#ffffff', abbr: 'AP' },
  multilogin: { bg: '#0e7490', fg: '#ffffff', abbr: 'ML' },
  wise: { bg: '#166534', fg: '#9fe870', abbr: 'W' },
  payoneer: { bg: '#ea580c', fg: '#ffffff', abbr: 'Py' },
  helium10: { bg: '#0284c7', fg: '#ffffff', abbr: 'H10' },
  junglescout: { bg: '#d97706', fg: '#ffffff', abbr: 'JS' },
  kalodata: { bg: '#4338ca', fg: '#ffffff', abbr: 'KD' },
  klaviyo: { bg: '#1e293b', fg: '#ffffff', abbr: 'Kl' },
};

export const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const { locale, t } = useI18n();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | ToolCategory>('all');

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return AFFILIATE_LIST.filter((tool) => {
      const catOk = activeCategory === 'all' || tool.category === activeCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.tagline.toLowerCase().includes(q) ||
        tool.categoryLabel.toLowerCase().includes(q) ||
        tool.recommendedFor.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCategory]);

  const blueprintIcons = [
    <Sparkles key="b1" className="w-4 h-4 text-primary" />,
    <Globe2 key="b2" className="w-4 h-4 text-info" />,
    <ShieldAlert key="b3" className="w-4 h-4 text-warning" />,
  ];

  const freeQuickTools: {
    title: string;
    desc: string;
    route: RoutePath;
    icon: React.ReactNode;
    tag: string;
  }[] = [
    {
      title: 'Pre-Wire Supplier Check',
      desc: '8 checks before wiring a China deposit',
      route: '/tools/supplier-risk-check',
      icon: <ClipboardCheck className="w-4 h-4 text-trend-green" />,
      tag: '60s Free',
    },
    {
      title: 'ROAS & FX Calculators',
      desc: 'Spot 3% bank FX fees & n8n vs Make costs',
      route: '/tools/calculators',
      icon: <Calculator className="w-4 h-4 text-primary" />,
      tag: 'Margin',
    },
    {
      title: 'SKILL.md Builder',
      desc: 'Generate ecommerce AI agent prompts',
      route: '/tools/skill-generator',
      icon: <Wand2 className="w-4 h-4 text-info" />,
      tag: 'AI Spec',
    },
    {
      title: '30s Tech Stack Quiz',
      desc: 'Match your store size to a 3-layer stack',
      route: '/tools/stack-quiz',
      icon: <Sparkles className="w-4 h-4 text-warning" />,
      tag: 'Matcher',
    },
  ];

  const visibleTools = filteredTools.slice(0, searchQuery || activeCategory !== 'all' ? 12 : 8);

  return (
    <div className="bg-background text-foreground">
      {/* Subtle Top Announcement Strip */}
      <div className="border-b border-border bg-card/60">
        <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-secondary-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-success shrink-0" />
            <span>
              <strong className="text-foreground font-medium">Pilot Open:</strong> Independent China
              Supplier Verification ($299) &amp; free 60s Pre-Wire Risk Check.
            </span>
          </span>
          <button
            onClick={() => navigate('/supplier-verification')}
            className="h-6 px-2 rounded-sm border border-border bg-background hover:border-ring text-foreground text-[11px] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            Inspect Sample
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Focused Editorial Hero over Subtle Square Grid Backdrop */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-14 pb-12 sm:pt-20 sm:pb-16 text-center">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-card border border-border text-secondary-foreground text-xs font-medium mb-6">
            <Bot className="w-3.5 h-3.5 text-primary" />
            <span>{t.home.pill}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground tracking-[-0.025em] leading-[1.08] max-w-3xl mx-auto">
            {t.home.h1Start}
            <span className="text-primary">{t.home.h1Highlight}</span>
            {t.home.h1End}
          </h1>

          <p className="mt-5 text-base md:text-lg text-secondary-foreground leading-relaxed max-w-2xl mx-auto font-normal">
            {t.home.heroSub}
          </p>

          {/* Focused 2-Button Primary CTA Hierarchy (Zero Clutter) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                trackEvent('verification_cta_click', { placement: 'hero-primary' });
                navigate('/supplier-verification');
              }}
              className="h-10 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center gap-2 transition-opacity cursor-pointer btn-primary-peach"
            >
              <ShieldCheck className="w-4 h-4" />
              Verify a China Supplier ($299 Pilot)
            </button>
            <button
              onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
              className="h-10 px-5 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-foreground text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <FileCode2 className="w-4 h-4 text-primary" />
              {t.home.ctaPrimary}
            </button>
          </div>

          {/* Structured 4-Column Free Interactive Tools Strip (Replaces cluttered pills & overlapping floating toast) */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            {freeQuickTools.map((item) => (
              <button
                key={item.route}
                onClick={() => navigate(item.route)}
                className="dir-card p-3.5 flex flex-col justify-between cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="w-7 h-7 rounded-md bg-secondary border border-border flex items-center justify-center shrink-0">
                    {item.icon}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground group-hover:text-primary transition-colors">
                    {item.tag} ↗
                  </span>
                </div>
                <div>
                  <div className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-muted-foreground mt-0.5 leading-snug">
                    {item.desc}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Bordered Ecosystem Logo Strip */}
          <div className="mt-10 max-w-3xl mx-auto">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-3">
              Compatible with lean global ecommerce &amp; AI agent stacks
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 border border-border rounded-lg overflow-hidden bg-card/60 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {['Notion', 'Make.com', 'n8n', 'Shopify', 'Wise'].map((brand) => (
                <div
                  key={brand}
                  className="py-2.5 px-4 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Container (Unified max-w-[1120px] matching Navbar & Footer) */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-14 space-y-16">
        {/* SECTION 1: Independent Supplier Verification Spotlight Card */}
        <section className="dir-card p-6 sm:p-8 border-ring">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                <ShieldCheck className="w-3.5 h-3.5" />
                CrossBorderOS Verification · 100% Buyer-Funded Due Diligence
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Wiring a Deposit to a New Chinese Supplier? Verify Corporate &amp; Factory Linkage
                First.
              </h2>
              <p className="text-sm text-secondary-foreground leading-relaxed max-w-2xl">
                Before committing $10,000+ to an unvisited factory, get an independent dossier built
                from Chinese official registries—separating verified facts from analytical
                inferences with zero factory commissions.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs text-foreground">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0" />
                  <span>Linked parent plant check</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0" />
                  <span>3-year court &amp; credit flags</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0" />
                  <span>48–72h · Verify-first billing</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-lg bg-background border border-border p-4 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-muted-foreground">Pilot Dossier</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold font-mono text-foreground">$299</span>
                  <span className="text-xs text-muted-foreground line-through font-mono">$499</span>
                </div>
              </div>
              <button
                onClick={() => {
                  trackEvent('verification_cta_click', { placement: 'homepage-spotlight' });
                  navigate('/supplier-verification');
                }}
                className="w-full h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer btn-primary-peach"
              >
                Inspect Redacted Sample
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => navigate('/tools/supplier-risk-check')}
                className="w-full h-9 px-4 rounded-md border border-border bg-card hover:border-ring text-foreground text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <ClipboardCheck className="w-3.5 h-3.5 text-trend-green" />
                Run Free 60s Risk Check
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 2: 3-Column Flagship AI Blueprint Directory Cards */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                {t.home.bpSectionTitle}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">{t.home.bpSectionDesc}</p>
            </div>
            <button
              onClick={() => navigate('/tools/skill-generator')}
              className="text-xs font-medium text-muted-foreground hover:text-primary inline-flex items-center gap-1 transition-colors cursor-pointer self-start sm:self-auto"
            >
              {t.home.buildSkill}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BLUEPRINTS.map((bp, idx) => {
              const locBp = BLUEPRINT_I18N[bp.slug as keyof typeof BLUEPRINT_I18N]?.[locale];
              return (
                <div
                  key={bp.slug}
                  onClick={() => navigate(bp.route)}
                  className="dir-card p-5 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-md bg-secondary border border-border flex items-center justify-center shrink-0">
                          {blueprintIcons[idx % 3]}
                        </div>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <h3 className="text-[15px] font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                            {locBp?.shortTitle ||
                              (idx === 0
                                ? 'Notion Product Radar'
                                : idx === 1
                                ? 'Global UGC Matrix'
                                : 'Ops & FX Margin OS')}
                          </h3>
                          <BadgeCheck className="w-4 h-4 text-verified-gold shrink-0" />
                        </div>
                      </div>
                      <span className="shrink-0 px-1.5 py-0.5 rounded-sm bg-border/60 text-secondary-foreground text-[11px] font-medium inline-flex items-center gap-1">
                        <Cpu className="w-3 h-3" />
                        AI
                      </span>
                    </div>

                    <p className="text-[13px] text-secondary-foreground leading-relaxed line-clamp-2 mb-5">
                      {locBp?.cardSummary || bp.subtitle}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs tabular-nums pt-1">
                    <div className="flex items-center">
                      <span className="text-muted-foreground inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 opacity-70" />
                        {t.blueprintCommon.timeSaved}
                      </span>
                      <span className="meta-leader" />
                      <span className="font-medium text-trend-green inline-flex items-center gap-1">
                        <span className="text-[9px]">▲</span>
                        {bp.timeSaved.replace(' saved', '')}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-muted-foreground inline-flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 opacity-70" />
                        {t.blueprintCommon.runningCost}
                      </span>
                      <span className="meta-leader" />
                      <span className="font-medium text-foreground">{bp.estMonthlyCost}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-muted-foreground inline-flex items-center gap-1.5">
                        <Info className="w-3.5 h-3.5 opacity-70" />
                        Format
                      </span>
                      <span className="meta-leader" />
                      <span className="font-medium text-foreground">n8n · Make · SKILL</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 3: Search + Filters + 3-Column Tool Directory */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                {t.home.stackTitle}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {AFFILIATE_LIST.length} verified productivity, AI automation, and cross-border tools
                with direct partner perks.
              </p>
            </div>
            <button
              onClick={() => navigate('/stack')}
              className="text-xs font-medium text-muted-foreground hover:text-primary inline-flex items-center gap-1 transition-colors cursor-pointer self-start sm:self-auto"
            >
              {t.home.viewAllTools} ({AFFILIATE_LIST.length})
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 mb-5">
            <div className="relative flex-1 max-w-md">
              <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools (e.g. Make, Notion, Wise, AdsPower)..."
                className="w-full h-9 pl-8 pr-3 rounded-md border border-border bg-card text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: t.stack.allTools },
                  { id: 'productivity', label: t.stack.catProd },
                  { id: 'ai-automation', label: t.stack.catAi },
                  { id: 'cross-border', label: t.stack.catCross },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`h-8 px-2.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    activeCategory === tab.id
                      ? 'bg-accent border-ring text-foreground'
                      : 'bg-background border-border text-muted-foreground hover:text-foreground hover:bg-card'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3-Column Matte Directory Grid + Harmonized Pro Bundle Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleTools.map((tool, index) => {
              const iconStyle = TOOL_ICON_STYLES[tool.id] ?? {
                bg: '#262626',
                fg: '#e5e5e5',
                abbr: tool.name.slice(0, 2).toUpperCase(),
              };
              const isAi = tool.category === 'ai-automation';

              const cardNode = (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  onClick={() =>
                    trackEvent('affiliate_click', {
                      tool_id: tool.id,
                      placement: 'home-directory',
                    })
                  }
                  className="dir-card p-5 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className="w-8 h-8 rounded-md flex items-center justify-center text-xs font-bold shrink-0"
                          style={{ backgroundColor: iconStyle.bg, color: iconStyle.fg }}
                        >
                          {iconStyle.abbr}
                        </div>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <h3 className="text-[16px] font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                            {tool.name}
                          </h3>
                          <BadgeCheck className="w-4 h-4 text-verified-gold shrink-0" />
                        </div>
                      </div>
                      <span className="shrink-0 px-1.5 py-0.5 rounded-sm bg-border/60 text-secondary-foreground text-[11px] font-medium">
                        {isAi ? 'AI' : tool.category === 'cross-border' ? 'Ecom' : 'Ops'}
                      </span>
                    </div>

                    <p className="text-[13px] text-secondary-foreground leading-relaxed line-clamp-2 mb-5">
                      {tool.tagline}
                    </p>
                  </div>

                  <div className="space-y-2 text-xs tabular-nums">
                    <div className="flex items-center">
                      <span className="text-muted-foreground inline-flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 opacity-70" />
                        Perk
                      </span>
                      <span className="meta-leader" />
                      <span className="font-medium text-trend-green truncate max-w-[160px]">
                        {tool.perkBadge}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-muted-foreground inline-flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 opacity-70" />
                        Category
                      </span>
                      <span className="meta-leader" />
                      <span className="font-medium text-foreground inline-flex items-center gap-1">
                        {tool.categoryLabel.split('&')[0].trim()}
                        <ExternalLink className="w-3 h-3 opacity-60" />
                      </span>
                    </div>
                  </div>
                </a>
              );

              // Harmonized Featured Pro Bundle Card (Matte Peach palette, no jarring blue button)
              if (index === 2 && !searchQuery && activeCategory === 'all') {
                return (
                  <React.Fragment key={`featured-slot-${tool.id}`}>
                    <div className="dir-card p-5 border-ring flex flex-col justify-between relative">
                      <span className="absolute top-3.5 right-4 text-[10px] font-mono uppercase tracking-wider text-primary">
                        Pro Pack
                      </span>
                      <div>
                        <div className="flex items-center gap-2.5 mb-3">
                          <div className="w-8 h-8 rounded-md bg-secondary border border-ring text-primary flex items-center justify-center shrink-0">
                            <Crown className="w-4 h-4" />
                          </div>
                          <h3 className="text-[16px] font-semibold text-foreground">
                            CrossBorderOS Pro
                          </h3>
                        </div>
                        <p className="text-[13px] text-secondary-foreground leading-relaxed mb-5">
                          All 15+ production n8n &amp; Make workflows, 10 ecommerce SKILL.md packs,
                          and full Notion + ClickUp OS in one $39 one-time download.
                        </p>
                      </div>
                      <button
                        onClick={() => navigate('/pro-bundle')}
                        className="w-full h-9 rounded-md border border-ring bg-background hover:bg-accent hover:border-primary text-foreground text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        Explore Pro Bundle ($39)
                        <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
                      </button>
                    </div>
                    {cardNode}
                  </React.Fragment>
                );
              }

              return cardNode;
            })}
          </div>
        </section>

        {/* SECTION 4: Head-to-Head Comparisons Directory Grid */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                {t.home.compareTitle}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                Transparent unit-economics showdowns before you lock into a monthly SaaS plan.
              </p>
            </div>
            <button
              onClick={() => navigate('/compare')}
              className="text-xs font-medium text-muted-foreground hover:text-primary inline-flex items-center gap-1 transition-colors cursor-pointer self-start sm:self-auto"
            >
              {t.home.allComparisons}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMPARISONS.slice(0, 6).map((c) => {
              const locCmp = COMPARISON_I18N[c.slug]?.[locale];
              return (
                <button
                  key={c.slug}
                  onClick={() => navigate(c.route)}
                  className="dir-card p-4 text-left flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-1.5 py-0.5 rounded-sm bg-border/60 text-secondary-foreground text-[10px] font-medium">
                        {c.badge}
                      </span>
                      <Scale className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <h3 className="text-sm font-medium text-foreground leading-snug group-hover:text-primary transition-colors mb-3">
                      {locCmp?.headline || c.headline}
                    </h3>
                  </div>
                  <span className="text-xs text-muted-foreground group-hover:text-foreground inline-flex items-center gap-1">
                    {t.home.readVerdict} <ArrowUpRight className="w-3 h-3" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* SECTION 5: Single Focused Newsletter Bar */}
        <section id="newsletter-box" className="dir-card p-6 sm:p-8 text-center">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-primary mb-2">
            {t.home.nlEyebrow}
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight mb-2">
            {t.home.nlTitle}
          </h2>
          <p className="text-sm text-secondary-foreground max-w-xl mx-auto mb-6">
            {t.home.nlDesc}
          </p>
          <NewsletterForm
            source="homepage-footer"
            placeholder={t.home.nlPlaceholder}
            buttonText={t.home.nlButton}
            successText={t.home.nlSuccess}
          />
          <p className="mt-3 text-[11px] text-muted-foreground">{t.home.nlNote}</p>
        </section>
      </div>
    </div>
  );
};
