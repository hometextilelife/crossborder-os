import React, { useEffect, useRef, useState } from 'react';
import {
  Radar,
  Menu,
  X,
  ChevronDown,
  Globe,
  Moon,
  Sun,
  Sparkles,
  Globe2,
  ShieldAlert,
  Calculator,
  Wand2,
  Scale,
  Layers,
  Crown,
  Search,
  BookOpen,
  ShieldCheck,
  ClipboardCheck,
  Info,
} from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { SUPPORTED_LOCALES, type Locale } from '../i18n/translations';

export type RoutePath =
  | '/'
  | '/blueprints/notion-ecom-radar-agent'
  | '/blueprints/global-ugc-matrix-agent'
  | '/blueprints/crossborder-ops-finance-os'
  | '/guides'
  | '/guides/self-host-n8n-hostinger-vps'
  | '/guides/notion-to-shopify-make-automation'
  | '/guides/save-shopify-amazon-fx-fees-wise'
  | '/guides/best-ai-agents-for-shopify'
  | '/guides/best-antidetect-browsers-tiktok-shop'
  | '/guides/best-notion-clickup-templates-ecommerce'
  | '/guides/verify-chinese-supplier-before-wiring-deposit'
  | '/guides/alibaba-verified-supplier-limits-due-diligence'
  | '/guides/five-china-supplier-red-flags-before-deposit'
  | '/compare'
  | '/compare/make-vs-n8n'
  | '/compare/adspower-vs-multilogin'
  | '/compare/notion-vs-clickup'
  | '/compare/apify-vs-firecrawl'
  | '/compare/wise-vs-payoneer'
  | '/compare/beehiiv-vs-klaviyo'
  | '/compare/elevenlabs-vs-heygen'
  | '/compare/helium-10-vs-jungle-scout'
  | '/compare/pipiads-vs-kalodata'
  | '/compare/gumloop-vs-lindy'
  | '/tools/calculators'
  | '/tools/skill-generator'
  | '/tools/stack-quiz'
  | '/tools/supplier-risk-check'
  | '/supplier-verification'
  | '/pro-bundle'
  | '/stack'
  | '/about'
  | '/disclosure';

interface NavbarProps {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  onOpenSearch: () => void;
}

type OpenMenu = 'blueprints' | 'tools' | 'lang' | null;

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  navigate,
  theme,
  toggleTheme,
  onOpenSearch,
}) => {
  const { locale, t, setLocale } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onEsc);
    };
  }, []);

  const currentLangMeta =
    SUPPORTED_LOCALES.find((l) => l.code === locale) ?? SUPPORTED_LOCALES[0];

  const blueprintLinks: {
    label: string;
    sub: string;
    path: RoutePath;
    icon: React.ReactNode;
  }[] = [
    {
      label: t.nav.bp1Title,
      sub: 'Notion · Make/n8n · Apify · Pipiads · Shopify',
      path: '/blueprints/notion-ecom-radar-agent',
      icon: <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />,
    },
    {
      label: t.nav.bp2Title,
      sub: 'ElevenLabs · HeyGen · AdsPower · beehiiv',
      path: '/blueprints/global-ugc-matrix-agent',
      icon: <Globe2 className="w-3.5 h-3.5 text-info shrink-0" />,
    },
    {
      label: t.nav.bp3Title,
      sub: 'ClickUp · Firecrawl · Wise · Helium 10',
      path: '/blueprints/crossborder-ops-finance-os',
      icon: <ShieldAlert className="w-3.5 h-3.5 text-warning shrink-0" />,
    },
  ];

  const toolLinks: {
    label: string;
    sub: string;
    path: RoutePath;
    icon: React.ReactNode;
    badge?: string;
  }[] = [
    {
      label: 'Pre-Wire Supplier Risk Check',
      sub: '8 practical checks before wiring a China deposit',
      path: '/tools/supplier-risk-check',
      icon: <ClipboardCheck className="w-3.5 h-3.5 text-trend-green shrink-0" />,
      badge: 'New',
    },
    {
      label: 'ROAS & FX Margin Calculators',
      sub: 'Break-even ROAS, bank FX leakage & Make vs n8n cost',
      path: '/tools/calculators',
      icon: <Calculator className="w-3.5 h-3.5 text-primary shrink-0" />,
    },
    {
      label: 'SKILL.md Agent Builder',
      sub: 'Generate strict JSON-schema ecommerce agent skills',
      path: '/tools/skill-generator',
      icon: <Wand2 className="w-3.5 h-3.5 text-info shrink-0" />,
    },
    {
      label: '30s Tech Stack Quiz',
      sub: 'Match your store size to a lean 3-layer AI stack',
      path: '/tools/stack-quiz',
      icon: <Sparkles className="w-3.5 h-3.5 text-warning shrink-0" />,
    },
  ];

  const isBlueprintActive =
    currentPath.startsWith('/blueprints/') || currentPath === '/pro-bundle';
  const isToolsActive = currentPath.startsWith('/tools/');
  const isVerificationActive = currentPath === '/supplier-verification';

  const handleNav = (path: RoutePath) => {
    navigate(path);
    setMobileOpen(false);
    setOpenMenu(null);
  };

  const handleLocalePick = (code: Locale) => {
    setLocale(code);
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const toggleMenu = (menu: Exclude<OpenMenu, null>) => {
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/70"
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Left: Brand + 5 Compact Top-Level Nav Items (Zero Overflow at >=1024px) */}
        <div className="flex items-center gap-5 xl:gap-7 min-w-0">
          <button
            onClick={() => handleNav('/')}
            className="flex items-center gap-2 text-left group cursor-pointer shrink-0"
          >
            <Radar className="w-4 h-4 text-primary" />
            <span className="font-semibold text-sm text-foreground tracking-tight">
              CrossBorderOS
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-5 shrink-0">
            {/* Blueprints Dropdown */}
            <div className="relative">
              <button
                onClick={() => toggleMenu('blueprints')}
                aria-expanded={openMenu === 'blueprints'}
                className={`py-1.5 text-[13.5px] whitespace-nowrap flex items-center gap-1 transition-colors cursor-pointer ${
                  isBlueprintActive
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Blueprints
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-70 transition-transform ${
                    openMenu === 'blueprints' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'blueprints' && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="bg-popover rounded-lg border border-border p-1.5 space-y-0.5 shadow-lg">
                    {blueprintLinks.map((bp) => (
                      <button
                        key={bp.path}
                        onClick={() => handleNav(bp.path)}
                        className={`w-full text-left p-2.5 rounded-md flex items-start gap-2.5 transition-colors cursor-pointer ${
                          currentPath === bp.path ? 'bg-accent' : 'hover:bg-accent'
                        }`}
                      >
                        <div className="mt-0.5">{bp.icon}</div>
                        <div>
                          <div className="text-xs font-medium text-foreground">{bp.label}</div>
                          <div className="text-[11px] text-muted-foreground mt-0.5">{bp.sub}</div>
                        </div>
                      </button>
                    ))}
                    <div className="my-1 border-t border-border" />
                    <button
                      onClick={() => handleNav('/pro-bundle')}
                      className={`w-full text-left p-2.5 rounded-md flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        currentPath === '/pro-bundle' ? 'bg-accent' : 'hover:bg-accent'
                      }`}
                    >
                      <span className="flex items-center gap-2 text-xs font-medium text-primary">
                        <Crown className="w-3.5 h-3.5 shrink-0" />
                        {t.nav.proBundle}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        15+ Workflows
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Free Tools Dropdown (consolidates 4 tools cleanly) */}
            <div className="relative">
              <button
                onClick={() => toggleMenu('tools')}
                aria-expanded={openMenu === 'tools'}
                className={`py-1.5 text-[13.5px] whitespace-nowrap flex items-center gap-1 transition-colors cursor-pointer ${
                  isToolsActive
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                Free Tools
                <ChevronDown
                  className={`w-3.5 h-3.5 opacity-70 transition-transform ${
                    openMenu === 'tools' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'tools' && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="bg-popover rounded-lg border border-border p-1.5 space-y-0.5 shadow-lg">
                    {toolLinks.map((item) => (
                      <button
                        key={item.path}
                        onClick={() => handleNav(item.path)}
                        className={`w-full text-left p-2.5 rounded-md flex items-start gap-2.5 transition-colors cursor-pointer ${
                          currentPath === item.path ? 'bg-accent' : 'hover:bg-accent'
                        }`}
                      >
                        <div className="mt-0.5">{item.icon}</div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-medium text-foreground">
                              {item.label}
                            </span>
                            {item.badge && (
                              <span className="px-1.5 py-0.2 rounded-sm bg-accent border border-ring text-[10px] font-medium text-primary">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-muted-foreground mt-0.5">
                            {item.sub}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => handleNav('/guides')}
              className={`py-1.5 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath.startsWith('/guides')
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Guides
            </button>

            <button
              onClick={() => handleNav('/compare')}
              className={`py-1.5 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath.startsWith('/compare')
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Compare
            </button>

            <button
              onClick={() => handleNav('/stack')}
              className={`py-1.5 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath === '/stack'
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Stack
            </button>
          </nav>
        </div>

        {/* Right: Clean Compact Controls + Single Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenSearch}
            className="h-8 px-2.5 rounded-md border border-border bg-card/60 hover:bg-card hover:border-ring text-muted-foreground hover:text-foreground text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            aria-label="Global Search"
            title="Search (⌘K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-mono text-[10px] opacity-80">⌘K</span>
          </button>

          <button
            onClick={toggleTheme}
            className="h-8 w-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => toggleMenu('lang')}
              aria-expanded={openMenu === 'lang'}
              className="h-8 px-2 rounded-md border border-border bg-background hover:bg-card hover:border-ring text-secondary-foreground hover:text-foreground text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
              aria-label="Select Language"
            >
              <Globe className="w-3.5 h-3.5 text-muted-foreground" />
              <span>{currentLangMeta.short}</span>
            </button>

            {openMenu === 'lang' && (
              <div className="absolute right-0 top-full pt-1.5 w-40 z-50">
                <div className="bg-popover rounded-lg border border-border p-1 space-y-0.5 shadow-lg">
                  {SUPPORTED_LOCALES.map((item) => (
                    <button
                      key={item.code}
                      onClick={() => handleLocalePick(item.code)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        locale === item.code
                          ? 'bg-accent text-primary font-medium'
                          : 'text-secondary-foreground hover:bg-accent hover:text-foreground'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{item.flag}</span>
                        <span>{item.nativeName}</span>
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {item.short}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNav('/supplier-verification')}
            className={`hidden md:inline-flex h-8 px-3 rounded-md text-xs font-medium items-center gap-1.5 transition-opacity cursor-pointer whitespace-nowrap btn-primary-peach ${
              isVerificationActive
                ? 'bg-primary text-primary-foreground ring-1 ring-primary/40'
                : 'bg-primary hover:opacity-90 text-primary-foreground'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Verify Supplier
          </button>

          {/* Mobile / Tablet menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden h-8 w-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Grouped Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background px-4 py-4 space-y-4 max-h-[82vh] overflow-y-auto">
          {/* Primary Service CTA on Mobile */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <button
              onClick={() => handleNav('/supplier-verification')}
              className="w-full py-2.5 px-3 rounded-md bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center gap-1.5 btn-primary-peach cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Verify Supplier ($299 Pilot)
            </button>
            <button
              onClick={() => handleNav('/tools/supplier-risk-check')}
              className="w-full py-2.5 px-3 rounded-md border border-border bg-card text-foreground text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4 text-trend-green" />
              Free 60s Risk Check
            </button>
          </div>

          {/* Group 1: Free Tools */}
          <div>
            <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Free Interactive Tools
            </div>
            <div className="space-y-0.5">
              {toolLinks.map((item) => (
                <button
                  key={item.path}
                  onClick={() => handleNav(item.path)}
                  className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Group 2: AI Blueprints */}
          <div>
            <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Free AI Blueprints
            </div>
            <div className="space-y-0.5">
              {blueprintLinks.map((bp) => (
                <button
                  key={bp.path}
                  onClick={() => handleNav(bp.path)}
                  className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
                >
                  {bp.icon}
                  <span>{bp.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Group 3: Research & Directory */}
          <div>
            <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Research &amp; Directory
            </div>
            <div className="grid grid-cols-2 gap-1">
              <button
                onClick={() => handleNav('/guides')}
                className="text-left px-2.5 py-2 rounded-md text-xs text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 text-muted-foreground" /> Guides
              </button>
              <button
                onClick={() => handleNav('/compare')}
                className="text-left px-2.5 py-2 rounded-md text-xs text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
              >
                <Scale className="w-3.5 h-3.5 text-muted-foreground" /> Compare
              </button>
              <button
                onClick={() => handleNav('/stack')}
                className="text-left px-2.5 py-2 rounded-md text-xs text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 text-muted-foreground" /> Tech Stack
              </button>
              <button
                onClick={() => handleNav('/about')}
                className="text-left px-2.5 py-2 rounded-md text-xs text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
              >
                <Info className="w-3.5 h-3.5 text-muted-foreground" /> About / Submit
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-border">
            <button
              onClick={() => handleNav('/pro-bundle')}
              className="w-full py-2 px-3 rounded-md border border-border bg-card hover:border-ring text-foreground text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5 text-primary" /> {t.nav.proBundle}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
