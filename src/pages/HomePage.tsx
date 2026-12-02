import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bot,
  Calculator,
  Clock,
  Cpu,
  DollarSign,
  ExternalLink,
  FileCode2,
  Globe2,
  Info,
  Layers,
  Scale,
  Search,
  ShieldAlert,
  Sparkles,
  Tag,
  TrendingUp,
  Wand2,
  X,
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
  const [showFloatingToast, setShowFloatingToast] = useState(true);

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

  // Show first 8 tools in directory grid (with inline Pro Bundle card in slot 3 when unfiltered)
  const visibleTools = filteredTools.slice(0, searchQuery || activeCategory !== 'all' ? 12 : 8);

  return (
    <div className="bg-background text-foreground">
      {/* Subtle Top Announcement Strip (Reference Site Motif) */}
      <div className="border-b border-border bg-card/60">
        <div className="max-w-[1088px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-secondary-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-success" />
            <span>
              <strong className="text-foreground font-medium">New:</strong> 3 free AI Agent
              blueprints, 10 SaaS comparisons &amp; ROAS/FX calculators now live in 5 languages.
            </span>
          </span>
          <button
            onClick={() => navigate('/tools/calculators')}
            className="h-6 px-2 rounded-sm border border-border bg-background hover:border-ring text-foreground text-[11px] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
          >
            {t.home.launchCalc}
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Centered Editorial Hero over Subtle Square Grid Backdrop */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1088px] mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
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

          {/* Inline Newsletter Bar with Signature Warm Peach Primary CTA */}
          <div className="mt-8">
            <NewsletterForm
              source="hero-inline"
              placeholder={t.home.nlPlaceholder}
              buttonText={t.home.nlButton}
              successText={t.home.nlSuccess}
            />
          </div>

          {/* Quick Action Pills */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
              className="h-8 px-3 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-secondary-foreground hover:text-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <FileCode2 className="w-3.5 h-3.5 text-primary" />
              {t.home.ctaPrimary}
            </button>
            <button
              onClick={() => navigate('/tools/calculators')}
              className="h-8 px-3 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-secondary-foreground hover:text-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5 text-info" />
              {t.home.launchCalc}
            </button>
            <button
              onClick={() => navigate('/tools/skill-generator')}
              className="h-8 px-3 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-secondary-foreground hover:text-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Wand2 className="w-3.5 h-3.5 text-success-text" />
              {t.home.buildSkill}
            </button>
            <button
              onClick={() => navigate('/tools/stack-quiz')}
              className="h-8 px-3 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-secondary-foreground hover:text-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              30s Stack Quiz
            </button>
          </div>

          {/* Bordered Ecosystem Logo Strip (Reference 5-Col Grid Motif) */}
          <div className="mt-12 max-w-3xl mx-auto">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-3">
              Compatible with lean global ecommerce &amp; AI agent stacks
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 border border-border rounded-lg overflow-hidden bg-card/60 divide-y sm:divide-y-0 sm:divide-x divide-border">
              {['Notion', 'Make.com', 'n8n', 'Shopify', 'Wise'].map((brand) => (
                <div
                  key={brand}
                  className="py-3 px-4 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center"
                >
                  {brand}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Directory Container (max-w-[1088px] matching reference site) */}
      <div className="max-w-[1088px] mx-auto px-4 sm:px-6 py-12 space-y-16">
        {/* SECTION 1: 3-Column Flagship AI Blueprint Directory Cards */}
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
              const locBp =
                BLUEPRINT_I18N[bp.slug as keyof typeof BLUEPRINT_I18N]?.[locale];
              return (
              <div
                key={bp.slug}
                onClick={() => navigate(bp.route)}
                className="dir-card p-5 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  {/* Card Header Row: Icon + Title + Gold Verified + AI Chip */}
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

                  {/* Description */}
                  <p className="text-[13px] text-secondary-foreground leading-relaxed line-clamp-2 mb-5">
                    {locBp?.cardSummary || bp.subtitle}
                  </p>
                </div>

                {/* Dotted Leader Metadata Rows (Exact Reference Site Signature!) */}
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

        {/* SECTION 2: Reference-Style Search + Filters + 3-Column Tool Directory */}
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

          {/* Search & Filter Bar matching Reference Toolbar */}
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

          {/* 3-Column Matte Directory Grid + Inline Featured Pro Card (Slot 3) */}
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

                  {/* Dotted Leader Metadata Rows */}
                  <div className="space-y-2 text-xs tabular-nums">
                    <div className="flex items-center">
                      <span className="text-muted-foreground inline-flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 opacity-70" />
                        Perk
                      </span>
                      <span className="meta-leader" />
                      <span className="font-medium text-trend-green truncate max-w-[155px]">
                        {tool.perkBadge}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-muted-foreground inline-flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 opacity-70" />
                        Pricing
                      </span>
                      <span className="meta-leader" />
                      <span className="font-medium text-foreground">{tool.startingPrice}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="text-muted-foreground inline-flex items-center gap-1.5">
                        <Tag className="w-3.5 h-3.5 opacity-70" />
                        Focus
                      </span>
                      <span className="meta-leader" />
                      <span className="font-medium text-foreground truncate max-w-[145px]">
                        {tool.recommendedFor[0]}
                      </span>
                    </div>
                  </div>
                </a>
              );

              // Inject Reference-Style Featured Card with Blue CTA in 3rd grid slot when viewing unfiltered All
              if (index === 2 && !searchQuery && activeCategory === 'all') {
                return (
                  <React.Fragment key="featured-slot">
                    <div className="dir-card p-5 flex flex-col justify-between relative">
                      <span className="absolute -top-2.5 left-3 px-1.5 py-0.5 rounded-sm bg-background border border-border text-[10px] font-medium text-muted-foreground z-10">
                        Featured
                      </span>
                      <div>
                        <div className="flex items-center gap-2 mb-3 mt-1">
                          <div className="w-7 h-7 rounded-md bg-secondary border border-border flex items-center justify-center">
                            <Layers className="w-3.5 h-3.5 text-primary" />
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
                        className="w-full h-9 rounded-md btn-ad-blue bg-[#3080ff] hover:opacity-90 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer"
                      >
                        Learn more
                        <ArrowUpRight className="w-3.5 h-3.5" />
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

        {/* SECTION 3: Head-to-Head Comparisons Directory Grid */}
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

        {/* SECTION 4: Compact Matte Newsletter Bar */}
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

      {/* Bottom-Right Dismissible Floating Tool Toast (Reference Site Motif) */}
      {showFloatingToast && (
        <div className="hidden lg:block fixed bottom-5 right-5 z-40 w-72">
          <div className="relative rounded-lg bg-card border border-border p-3.5">
            <span className="absolute -top-2.5 right-8 px-1.5 py-0.5 rounded-sm bg-background border border-border text-[10px] text-muted-foreground">
              Free Tool
            </span>
            <button
              onClick={() => setShowFloatingToast(false)}
              className="absolute top-2 right-2 p-1 rounded text-muted-foreground hover:text-foreground cursor-pointer"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => navigate('/tools/calculators')}
              className="text-left w-full pr-5 cursor-pointer group"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <div className="w-6 h-6 rounded bg-secondary border border-border flex items-center justify-center">
                  <Calculator className="w-3.5 h-3.5 text-primary" />
                </div>
                <span className="text-xs font-semibold text-foreground group-hover:text-primary transition-colors">
                  ROAS &amp; FX Leakage Audit
                </span>
              </div>
              <p className="text-[11px] text-secondary-foreground leading-relaxed">
                Spot hidden 3% bank FX fees and compare Make vs. $5 self-hosted n8n in 30 seconds.
              </p>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
