import React, { useState } from 'react';
import {
  Radar,
  Menu,
  X,
  Calculator,
  Layers,
  Sparkles,
  ChevronDown,
  Globe2,
  ShieldAlert,
  Scale,
  Wand2,
  Crown,
} from 'lucide-react';

export type RoutePath =
  | '/'
  | '/blueprints/notion-ecom-radar-agent'
  | '/blueprints/global-ugc-matrix-agent'
  | '/blueprints/crossborder-ops-finance-os'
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
  | '/pro-bundle'
  | '/stack'
  | '/disclosure';

interface NavbarProps {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, navigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const blueprintLinks: {
    label: string;
    sub: string;
    path: RoutePath;
    icon: React.ReactNode;
  }[] = [
    {
      label: '#01 Notion Product Radar',
      sub: 'Notion + Make/n8n + Apify + Pipiads + Shopify',
      path: '/blueprints/notion-ecom-radar-agent',
      icon: <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />,
    },
    {
      label: '#02 Global UGC Matrix & beehiiv',
      sub: 'ElevenLabs + HeyGen + AdsPower + beehiiv',
      path: '/blueprints/global-ugc-matrix-agent',
      icon: <Globe2 className="w-4 h-4 text-indigo-600 shrink-0" />,
    },
    {
      label: '#03 Cross-Border Ops & FX OS',
      sub: 'ClickUp + Firecrawl + Wise + Helium 10',
      path: '/blueprints/crossborder-ops-finance-os',
      icon: <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />,
    },
  ];

  const isBlueprintActive = currentPath.startsWith('/blueprints/');

  const handleNav = (path: RoutePath) => {
    navigate(path);
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => handleNav('/')}
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-slate-900 text-emerald-400 flex items-center justify-center shadow-sm group-hover:bg-emerald-600 group-hover:text-white transition-colors">
            <Radar className="w-5 h-5" />
          </div>
          <div>
            <div className="font-extrabold text-slate-900 tracking-tight leading-none text-base">
              CrossBorder<span className="text-emerald-600">OS</span>
            </div>
            <div className="text-[11px] font-medium text-slate-500 mt-0.5">
              AI Skills × Ecom Stack
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 shrink-0">
          <button
            onClick={() => handleNav('/')}
            className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
              currentPath === '/'
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            Home
          </button>

          {/* Blueprints Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
                isBlueprintActive
                  ? 'bg-emerald-50 text-emerald-800'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              AI Blueprints (3)
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            </button>

            {dropdownOpen && (
              <div className="absolute left-0 top-full pt-1.5 w-80">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xl p-2 space-y-1">
                  {blueprintLinks.map((bp) => (
                    <button
                      key={bp.path}
                      onClick={() => handleNav(bp.path)}
                      className={`w-full text-left p-2.5 rounded-xl flex items-start gap-2.5 transition-colors cursor-pointer ${
                        currentPath === bp.path
                          ? 'bg-slate-100'
                          : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="mt-0.5">{bp.icon}</div>
                      <div>
                        <div className="text-xs font-bold text-slate-900">{bp.label}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5">{bp.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNav('/tools/calculators')}
            className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              currentPath === '/tools/calculators'
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Calculator className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
            Calculators
          </button>

          <button
            onClick={() => handleNav('/tools/skill-generator')}
            className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              currentPath === '/tools/skill-generator'
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Wand2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            SKILL Builder
          </button>

          <button
            onClick={() => handleNav('/compare')}
            className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              currentPath.startsWith('/compare')
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Scale className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            Comparisons
          </button>

          <button
            onClick={() => handleNav('/stack')}
            className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap flex items-center gap-1.5 transition-colors cursor-pointer ${
              currentPath === '/stack'
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            Tech Stack
          </button>
        </nav>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            onClick={() => handleNav('/pro-bundle')}
            className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white text-sm font-semibold whitespace-nowrap shadow-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            Pro Bundle ($39)
          </button>
        </div>

        {/* Mobile / Tablet menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-lg">
          <button
            onClick={() => handleNav('/')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium ${
              currentPath === '/' ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
            }`}
          >
            Home
          </button>
          <div className="pt-1 pb-1 pl-2 border-l-2 border-emerald-200 ml-2 space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2">
              Live AI Blueprints
            </div>
            {blueprintLinks.map((bp) => (
              <button
                key={bp.path}
                onClick={() => handleNav(bp.path)}
                className={`w-full text-left px-2.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 ${
                  currentPath === bp.path
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {bp.icon}
                {bp.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => handleNav('/tools/calculators')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
              currentPath === '/tools/calculators' ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
            }`}
          >
            <Calculator className="w-4 h-4 text-indigo-600" />
            Free Calculators
          </button>
          <button
            onClick={() => handleNav('/tools/skill-generator')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
              currentPath === '/tools/skill-generator' ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
            }`}
          >
            <Wand2 className="w-4 h-4 text-emerald-600" />
            Free SKILL.md Builder
          </button>
          <button
            onClick={() => handleNav('/compare')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
              currentPath.startsWith('/compare') ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
            }`}
          >
            <Scale className="w-4 h-4 text-emerald-600" />
            Tool Comparisons
          </button>
          <button
            onClick={() => handleNav('/stack')}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 ${
              currentPath === '/stack' ? 'bg-slate-100 text-slate-900' : 'text-slate-700'
            }`}
          >
            <Layers className="w-4 h-4 text-slate-500" />
            Tech Stack
          </button>
          <button
            onClick={() => handleNav('/pro-bundle')}
            className="w-full mt-1 px-3 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold flex items-center justify-center gap-1.5"
          >
            <Crown className="w-4 h-4 text-amber-400" />
            Pro Bundle ($39 One-Time)
          </button>
        </div>
      )}
    </header>
  );
};
