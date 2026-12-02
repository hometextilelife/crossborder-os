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

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  navigate,
  theme,
  toggleTheme,
  onOpenSearch,
}) => {
  const { locale, t, setLocale } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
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

  const isBlueprintActive = currentPath.startsWith('/blueprints/');

  const handleNav = (path: RoutePath) => {
    navigate(path);
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  const handleLocalePick = (code: Locale) => {
    setLocale(code);
    setLangOpen(false);
    setMobileOpen(false);
  };

  return (
    <header ref={navRef} className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border/60">
      <div className="max-w-[1088px] mx-auto px-4 sm:px-6 h-[50px] flex items-center justify-between gap-4">
        {/* Left: Brand + Minimal Nav Links */}
        <div className="flex items-center gap-6 min-w-0">
          <button
            onClick={() => handleNav('/')}
            className="flex items-center gap-2 text-left group cursor-pointer shrink-0"
          >
            <Radar className="w-4 h-4 text-primary" />
            <span className="font-medium text-sm text-foreground tracking-tight">
              CrossBorderOS
            </span>
          </button>

          {/* Desktop Minimal Links */}
          <nav className="hidden lg:flex items-center gap-5 shrink-0">
            {/* Blueprints Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setDropdownOpen((prev) => !prev);
                  setLangOpen(false);
                }}
                className={`py-1.5 text-[13.5px] font-normal whitespace-nowrap flex items-center gap-1 transition-colors cursor-pointer ${
                  isBlueprintActive
                    ? 'text-foreground font-medium'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {t.nav.blueprints}
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {dropdownOpen && (
                <div className="absolute left-0 top-full pt-2 w-80 z-50">
                  <div className="bg-popover rounded-lg border border-border p-1.5 space-y-0.5">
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
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={() => handleNav('/guides')}
              className={`py-1.5 text-[13.5px] font-normal whitespace-nowrap transition-colors cursor-pointer ${
                currentPath.startsWith('/guides')
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Guides
            </button>

            <button
              onClick={() => handleNav('/compare')}
              className={`py-1.5 text-[13.5px] font-normal whitespace-nowrap transition-colors cursor-pointer ${
                currentPath.startsWith('/compare')
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.nav.comparisons}
            </button>

            <button
              onClick={() => handleNav('/tools/calculators')}
              className={`py-1.5 text-[13.5px] font-normal whitespace-nowrap transition-colors cursor-pointer ${
                currentPath === '/tools/calculators'
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.nav.calculators}
            </button>

            <button
              onClick={() => handleNav('/tools/stack-quiz')}
              className={`py-1.5 text-[13.5px] font-normal whitespace-nowrap transition-colors cursor-pointer ${
                currentPath === '/tools/stack-quiz'
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Stack Quiz
            </button>

            <button
              onClick={() => handleNav('/stack')}
              className={`py-1.5 text-[13.5px] font-normal whitespace-nowrap transition-colors cursor-pointer ${
                currentPath === '/stack'
                  ? 'text-foreground font-medium'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t.nav.techStack}
            </button>
          </nav>
        </div>

        {/* Right: Search, Theme Toggle, Language Switcher & Compact Bordered Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenSearch}
            className="h-7 px-2 rounded-md border border-border bg-background hover:bg-card hover:border-ring text-muted-foreground hover:text-foreground text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            aria-label="Global Search"
            title="Search (⌘K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-mono text-[10px] opacity-75">⌘K</span>
          </button>

          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Language Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                setLangOpen((prev) => !prev);
                setDropdownOpen(false);
              }}
              className="h-7 px-2 rounded-md border border-border bg-background hover:bg-card hover:border-ring text-secondary-foreground hover:text-foreground text-xs font-medium flex items-center gap-1 transition-colors cursor-pointer"
              aria-label="Select Language"
            >
              <Globe className="w-3.5 h-3.5 text-muted-foreground" />
              <span>{currentLangMeta.short}</span>
            </button>

            {langOpen && (
              <div className="absolute right-0 top-full pt-1.5 w-40 z-50">
                <div className="bg-popover rounded-lg border border-border p-1 space-y-0.5">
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
                      <span className="text-[10px] font-mono text-muted-foreground">{item.short}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNav('/about')}
            className="hidden sm:inline-flex h-7 px-2.5 rounded-md border border-border bg-background hover:bg-card hover:border-ring text-secondary-foreground hover:text-foreground text-[13px] font-medium items-center transition-colors cursor-pointer whitespace-nowrap"
          >
            Submit
          </button>

          <button
            onClick={() => handleNav('/pro-bundle')}
            className="hidden md:inline-flex h-7 px-2.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-[13px] font-medium items-center gap-1 transition-opacity cursor-pointer whitespace-nowrap"
          >
            {t.nav.proBundle}
          </button>

          {/* Mobile / Tablet menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background px-4 py-3 space-y-1">
          <button
            onClick={() => handleNav('/')}
            className="w-full text-left px-3 py-2 rounded-md text-sm text-foreground hover:bg-accent"
          >
            {t.nav.home}
          </button>
          <div className="pl-2 border-l border-border ml-2 space-y-1 my-1">
            {blueprintLinks.map((bp) => (
              <button
                key={bp.path}
                onClick={() => handleNav(bp.path)}
                className="w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2"
              >
                {bp.icon}
                {bp.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => handleNav('/guides')}
            className="w-full text-left px-3 py-2 rounded-md text-sm text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-muted-foreground" /> Guides &amp; Roundups
          </button>
          <button
            onClick={() => handleNav('/compare')}
            className="w-full text-left px-3 py-2 rounded-md text-sm text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2"
          >
            <Scale className="w-4 h-4 text-muted-foreground" /> {t.nav.comparisons}
          </button>
          <button
            onClick={() => handleNav('/tools/stack-quiz')}
            className="w-full text-left px-3 py-2 rounded-md text-sm text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-primary" /> 30s Stack Quiz
          </button>
          <button
            onClick={() => handleNav('/tools/calculators')}
            className="w-full text-left px-3 py-2 rounded-md text-sm text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2"
          >
            <Calculator className="w-4 h-4 text-muted-foreground" /> {t.nav.calculators}
          </button>
          <button
            onClick={() => handleNav('/tools/skill-generator')}
            className="w-full text-left px-3 py-2 rounded-md text-sm text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2"
          >
            <Wand2 className="w-4 h-4 text-muted-foreground" /> {t.nav.skillBuilder}
          </button>
          <button
            onClick={() => handleNav('/stack')}
            className="w-full text-left px-3 py-2 rounded-md text-sm text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2"
          >
            <Layers className="w-4 h-4 text-muted-foreground" /> {t.nav.techStack}
          </button>
          <button
            onClick={() => handleNav('/about')}
            className="w-full text-left px-3 py-2 rounded-md text-sm text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2"
          >
            <Layers className="w-4 h-4 text-muted-foreground" /> About &amp; Submit Tool
          </button>
          <button
            onClick={() => handleNav('/pro-bundle')}
            className="w-full mt-2 py-2 px-3 rounded-md bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center gap-1.5"
          >
            <Crown className="w-4 h-4" /> {t.nav.proBundle}
          </button>
        </div>
      )}
    </header>
  );
};
