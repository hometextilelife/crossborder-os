import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Calculator,
  ClipboardCheck,
  ExternalLink,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Wand2,
  X,
} from 'lucide-react';
import { AFFILIATE_LIST } from '../data/affiliates';
import { BLUEPRINTS } from '../data/blueprints';
import { COMPARISONS } from '../data/comparisons';
import { GUIDES } from '../data/guides';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from './Navbar';

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  navigate: (path: RoutePath) => void;
}

export const CommandSearch: React.FC<CommandSearchProps> = ({ open, onClose, navigate }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matchedBlueprints = BLUEPRINTS.filter(
      (b) =>
        !q || b.title.toLowerCase().includes(q) || b.subtitle.toLowerCase().includes(q)
    ).slice(0, 3);

    const matchedTools = AFFILIATE_LIST.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.tagline.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q)
    ).slice(0, q ? 8 : 5);

    const matchedGuides = GUIDES.filter(
      (g) =>
        !q || g.headline.toLowerCase().includes(q) || g.badge.toLowerCase().includes(q)
    ).slice(0, q ? 4 : 2);

    const matchedComparisons = COMPARISONS.filter(
      (c) =>
        !q || c.headline.toLowerCase().includes(q) || c.badge.toLowerCase().includes(q)
    ).slice(0, q ? 4 : 2);

    const verificationItems: {
      title: string;
      desc: string;
      route: RoutePath;
      badge: string;
    }[] = [
      {
        title: 'Independent China Supplier Verification ($299 Pilot)',
        desc: 'Official registry, linked factory, 3-year judicial records & redacted sample report',
        route: '/supplier-verification',
        badge: 'Service',
      },
      {
        title: 'China Supplier Pre-Wire Risk Self-Check (60s Free Tool)',
        desc: '8 practical checks before wiring a deposit: license, factory vs. trading, SWIFT match',
        route: '/tools/supplier-risk-check',
        badge: 'Free Tool',
      },
    ];

    const matchedVerification = q
      ? verificationItems.filter(
          (v) =>
            v.title.toLowerCase().includes(q) ||
            v.desc.toLowerCase().includes(q) ||
            'supplier factory china verify due diligence trading scam deposit'.includes(q)
        )
      : [];

    return {
      matchedBlueprints,
      matchedTools,
      matchedGuides,
      matchedComparisons,
      matchedVerification,
    };
  }, [query]);

  if (!open) return null;

  const goInternal = (path: RoutePath) => {
    navigate(path);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xs flex items-start justify-center pt-[10vh] px-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-xl bg-popover border border-border overflow-hidden">
        {/* Search Input Header */}
        <div className="flex items-center gap-2.5 px-4 h-12 border-b border-border">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools (Wise, n8n, AdsPower), guides, blueprints, comparisons..."
            className="flex-1 bg-transparent border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-muted-foreground hover:text-foreground cursor-pointer"
            aria-label="Close Search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Results */}
        <div className="max-h-[65vh] overflow-y-auto p-2 space-y-4">
          {/* Quick Interactive Tools */}
          {!query && (
            <div>
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Interactive Free Tools &amp; Verification
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <button
                  onClick={() => goInternal('/tools/supplier-risk-check')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-trend-green mb-1" />
                  <div className="text-xs font-medium text-foreground">Supplier Risk Check</div>
                </button>
                <button
                  onClick={() => goInternal('/supplier-verification')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-ring text-left cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-primary mb-1" />
                  <div className="text-xs font-medium text-foreground">Verify Supplier</div>
                </button>
                <button
                  onClick={() => goInternal('/tools/calculators')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-primary mb-1" />
                  <div className="text-xs font-medium text-foreground">ROAS &amp; FX Calc</div>
                </button>
                <button
                  onClick={() => goInternal('/tools/skill-generator')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <Wand2 className="w-3.5 h-3.5 text-info mb-1" />
                  <div className="text-xs font-medium text-foreground">SKILL.md Builder</div>
                </button>
              </div>
            </div>
          )}

          {/* Verification Matches */}
          {results.matchedVerification.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Supplier Verification &amp; Risk Tools
              </div>
              <div className="space-y-0.5">
                {results.matchedVerification.map((item) => (
                  <button
                    key={item.route}
                    onClick={() => goInternal(item.route)}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-foreground truncate">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate">{item.desc}</div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-primary shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tools Direct Affiliate Links */}
          {results.matchedTools.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Tools (Direct Partner Links)
              </div>
              <div className="space-y-0.5">
                {results.matchedTools.map((tool) => (
                  <a
                    key={tool.id}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    onClick={() => {
                      trackEvent('affiliate_click', {
                        tool_id: tool.id,
                        placement: 'cmd-k-search',
                      });
                      onClose();
                    }}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent flex items-center justify-between gap-2 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-foreground truncate">
                        {tool.name}{' '}
                        <span className="text-[11px] text-muted-foreground font-normal">
                          · {tool.perkBadge}
                        </span>
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate">
                        {tool.tagline}
                      </div>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-primary shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Blueprints */}
          {results.matchedBlueprints.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                AI Blueprints (Free JSONs + SKILL.md)
              </div>
              <div className="space-y-0.5">
                {results.matchedBlueprints.map((bp) => (
                  <button
                    key={bp.slug}
                    onClick={() => goInternal(bp.route)}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                      <span className="text-xs font-medium text-foreground truncate">
                        {bp.title}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Guides */}
          {results.matchedGuides.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                How-To Guides &amp; 2026 Roundups
              </div>
              <div className="space-y-0.5">
                {results.matchedGuides.map((g) => (
                  <button
                    key={g.slug}
                    onClick={() => goInternal(g.route)}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <BookOpen className="w-3.5 h-3.5 text-info shrink-0" />
                      <span className="text-xs font-medium text-foreground truncate">
                        {g.headline}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Comparisons */}
          {results.matchedComparisons.length > 0 && (
            <div>
              <div className="px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Tool Comparisons
              </div>
              <div className="space-y-0.5">
                {results.matchedComparisons.map((c) => (
                  <button
                    key={c.slug}
                    onClick={() => goInternal(c.route)}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Scale className="w-3.5 h-3.5 text-trend-green shrink-0" />
                      <span className="text-xs font-medium text-foreground truncate">
                        {c.headline}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Empty state with conversion fallback */}
          {query.trim() &&
            results.matchedTools.length === 0 &&
            results.matchedBlueprints.length === 0 &&
            results.matchedGuides.length === 0 &&
            results.matchedComparisons.length === 0 &&
            results.matchedVerification.length === 0 && (
              <div className="py-8 px-4 text-center space-y-3">
                <div className="text-sm font-medium text-foreground">
                  No direct matches for &ldquo;{query.trim()}&rdquo;
                </div>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                  Try searching for Wise, n8n, Make, AdsPower, Notion, or Shopify — or let our
                  30-second quiz match your stack automatically.
                </p>
                <div className="flex items-center justify-center gap-2 pt-1">
                  <button
                    onClick={() => goInternal('/supplier-verification')}
                    className="h-8 px-3 rounded-md bg-primary text-primary-foreground text-xs font-medium cursor-pointer btn-primary-peach"
                  >
                    Verify a Supplier ($299)
                  </button>
                  <button
                    onClick={() => goInternal('/about')}
                    className="h-8 px-3 rounded-md border border-border bg-card hover:border-ring text-foreground text-xs font-medium cursor-pointer"
                  >
                    About &amp; Methodology
                  </button>
                </div>
              </div>
            )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2 border-t border-border bg-card flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Tip: Press ⌘K / Ctrl+K anytime to search</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
