import React, { useEffect, useState } from 'react';
import {
  Menu,
  X,
  Moon,
  Sun,
  Globe2,
  Search,
  BookOpen,
  ShieldCheck,
  ClipboardCheck,
  Info,
} from 'lucide-react';
import { SITE_METRICS } from '../config/metrics';
import { BrandLogo } from './BrandLogo';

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
  | '/guides/verify-hong-kong-bank-account-china-proforma-invoice'
  | '/guides/china-trading-company-vs-factory-how-to-tell'
  | '/guides/verify-shenzhen-electronics-medical-oem-factory'
  | '/guides/china-checkup-importyeti-vs-sinodossier'
  | '/guides/spot-fake-chinese-ce-fda-fcc-test-report'
  | '/guides/verify-eu-ce-nando-gpsr-china-supplier'
  | '/guides/verify-australia-rcm-eess-china-electrical-supplier'
  | '/guides/verify-uk-ukca-opss-china-supplier'
  | '/guides/verify-brazil-anvisa-anatel-china-oem-factory'
  | '/guides/verify-chinese-cnas-lab-report-iso-17025-scope'
  | `/guides/${string}`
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
  | '/tools/uscc-decoder'
  | '/tools/cert-check'
  | '/tools/importyeti-check'
  | '/supplier-verification'
  | '/order-intake'
  | '/services/china-certificate-verification'
  | '/services/hong-kong-company-verification'
  | '/services/pre-payment-due-diligence'
  | '/suppliers'
  | `/suppliers/${string}`
  | `/clusters/${string}`
  | '/labs'
  | `/labs/${string}`
  | '/recalls'
  | `/recalls/${string}`
  | `/certificates/${string}`
  | '/pro-bundle'
  | '/stack'
  | '/about'
  | '/disclosure'
  | '/refund'
  | '/privacy'
  | '/terms';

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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, []);

  const handleNav = (path: RoutePath) => {
    navigate(path);
    setMobileOpen(false);
  };

  const handleLinkClick = (path: RoutePath) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    handleNav(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/70">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        {/* Left: SinoDossier Brand + 7 Semantic Navigation Links */}
        <div className="flex items-center gap-6 xl:gap-8 min-w-0">
          <a
            href="/"
            onClick={handleLinkClick('/')}
            className="flex items-center text-left group cursor-pointer shrink-0"
            aria-label="SinoDossier Home"
          >
            <BrandLogo iconSize={20} textClassName="text-sm" />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 shrink-0">
            <a
              href="/supplier-verification"
              onClick={handleLinkClick('/supplier-verification')}
              className={`h-14 inline-flex items-center border-b-2 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath === '/supplier-verification'
                  ? 'border-primary text-foreground font-semibold'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Verification
            </a>

            <a
              href="/suppliers"
              onClick={handleLinkClick('/suppliers')}
              className={`h-14 inline-flex items-center border-b-2 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath.startsWith('/suppliers') ||
                currentPath.startsWith('/clusters') ||
                currentPath.startsWith('/labs')
                  ? 'border-primary text-foreground font-semibold'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Directory
            </a>

            <a
              href="/tools/cert-check"
              onClick={handleLinkClick('/tools/cert-check')}
              className={`h-14 inline-flex items-center border-b-2 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath === '/tools/cert-check' || currentPath.startsWith('/certificates')
                  ? 'border-primary text-foreground font-semibold'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Cert Check
            </a>

            <a
              href="/tools/supplier-risk-check"
              onClick={handleLinkClick('/tools/supplier-risk-check')}
              className={`h-14 inline-flex items-center border-b-2 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath === '/tools/supplier-risk-check' ||
                currentPath === '/tools/importyeti-check'
                  ? 'border-primary text-foreground font-semibold'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Risk Check
            </a>

            <a
              href="/tools/uscc-decoder"
              onClick={handleLinkClick('/tools/uscc-decoder')}
              className={`h-14 inline-flex items-center border-b-2 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath === '/tools/uscc-decoder'
                  ? 'border-primary text-foreground font-semibold'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              USCC Decoder
            </a>

            <a
              href="/guides"
              onClick={handleLinkClick('/guides')}
              className={`h-14 inline-flex items-center border-b-2 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath.startsWith('/guides') || currentPath.startsWith('/recalls')
                  ? 'border-primary text-foreground font-semibold'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              Blog
            </a>

            <a
              href="/about"
              onClick={handleLinkClick('/about')}
              className={`h-14 inline-flex items-center border-b-2 text-[13.5px] whitespace-nowrap transition-colors cursor-pointer ${
                currentPath === '/about'
                  ? 'border-primary text-foreground font-semibold'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              About
            </a>
          </nav>
        </div>

        {/* Right: Compact Utility Controls + Primary Verification CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onOpenSearch}
            className="h-8 px-2.5 rounded-md border border-border bg-card/60 hover:bg-card hover:border-ring text-muted-foreground hover:text-foreground text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
            aria-label="Search Suppliers"
            title="Search Suppliers & Guides (⌘K)"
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

          <a
            href="/supplier-verification"
            onClick={handleLinkClick('/supplier-verification')}
            className="hidden md:inline-flex h-8 px-3.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold items-center gap-1.5 transition-opacity cursor-pointer whitespace-nowrap btn-primary-peach"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Order Report
          </a>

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

      {/* Focused Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background px-4 py-4 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <a
              href="/supplier-verification"
              onClick={handleLinkClick('/supplier-verification')}
              className="w-full py-2.5 px-3 rounded-md bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center gap-1.5 btn-primary-peach cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Order Compliance Audit
            </a>
            <a
              href="/tools/cert-check"
              onClick={handleLinkClick('/tools/cert-check')}
              className="w-full py-2.5 px-3 rounded-md border border-border bg-card text-foreground text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4 text-trend-green" />
              Free CE/FDA Cert Check
            </a>
          </div>

          <div className="space-y-0.5">
            <div className="px-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              Due Diligence &amp; Research
            </div>
            <a
              href="/supplier-verification"
              onClick={handleLinkClick('/supplier-verification')}
              className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-primary" /> Supplier Verification &amp;
              Monitoring
            </a>
            <a
              href="/suppliers"
              onClick={handleLinkClick('/suppliers')}
              className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
            >
              <Globe2 className="w-3.5 h-3.5 text-trend-green" /> Public Exporter Directory (
              {SITE_METRICS.publishedProfilesFormatted})
            </a>
            <a
              href="/tools/cert-check"
              onClick={handleLinkClick('/tools/cert-check')}
              className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-primary hover:bg-accent flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-primary" /> CE / FDA / FCC Certificate Reality
              Check (Free)
            </a>
            <a
              href="/tools/uscc-decoder"
              onClick={handleLinkClick('/tools/uscc-decoder')}
              className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
            >
              <ClipboardCheck className="w-3.5 h-3.5 text-primary" /> 18-Digit USCC License Decoder
            </a>
            <a
              href="/tools/importyeti-check"
              onClick={handleLinkClick('/tools/importyeti-check')}
              className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
            >
              <Globe2 className="w-3.5 h-3.5 text-primary" /> ImportYeti / Alibaba Blind-Spot Check
            </a>
            <a
              href="/labs"
              onClick={handleLinkClick('/labs')}
              className="w-full text-left px-2.5 py-2 rounded-md text-xs font-medium text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-trend-green" /> CNAS Testing Lab Directory (24)
            </a>
            <a
              href="/guides"
              onClick={handleLinkClick('/guides')}
              className="w-full text-left px-2.5 py-2 rounded-md text-xs text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-muted-foreground" /> Research Blog &amp; Guides
            </a>
            <a
              href="/about"
              onClick={handleLinkClick('/about')}
              className="w-full text-left px-2.5 py-2 rounded-md text-xs text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 text-muted-foreground" /> About &amp; Methodology
            </a>
            <a
              href="/disclosure"
              onClick={handleLinkClick('/disclosure')}
              className="w-full text-left px-2.5 py-2 rounded-md text-xs text-secondary-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-trend-green" /> Disclosure &amp; Privacy
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
