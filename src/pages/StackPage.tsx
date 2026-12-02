import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  DollarSign,
  ExternalLink,
  Search,
  ShieldCheck,
  Tag,
  TrendingUp,
} from 'lucide-react';
import { AFFILIATE_LIST, type ToolCategory } from '../data/affiliates';
import { useI18n } from '../i18n/I18nContext';
import { trackEvent } from '../utils/analytics';

export const StackPage: React.FC = () => {
  const { t } = useI18n();
  const [filter, setFilter] = useState<'all' | ToolCategory>('all');
  const [query, setQuery] = useState('');

  const tabs: { id: 'all' | ToolCategory; label: string }[] = [
    { id: 'all', label: `${t.stack.allTools} (${AFFILIATE_LIST.length})` },
    { id: 'productivity', label: t.stack.catProd },
    { id: 'ai-automation', label: t.stack.catAi },
    { id: 'cross-border', label: t.stack.catCross },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AFFILIATE_LIST.filter((tool) => {
      const okCat = filter === 'all' || tool.category === filter;
      if (!okCat) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.tagline.toLowerCase().includes(q) ||
        tool.recommendedFor.some((r) => r.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  return (
    <div className="max-w-[1088px] mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-sm mb-4">
          <ShieldCheck className="w-3.5 h-3.5 text-success-text" />
          {t.stack.badge}
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
          {t.stack.title}
        </h1>
        <p className="text-secondary-foreground max-w-2xl text-sm sm:text-base">
          {t.stack.subtitle}
        </p>
      </div>

      {/* Search + Category Filter Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools by name or use case..."
            className="w-full h-9 pl-8 pr-3 rounded-md border border-border bg-card text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`h-8 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-accent border-ring text-foreground'
                  : 'bg-background border-border text-muted-foreground hover:text-foreground hover:bg-card'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3-Column Matte Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((tool) => (
          <a
            key={tool.id}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            onClick={() =>
              trackEvent('affiliate_click', {
                tool_id: tool.id,
                placement: 'stack-directory',
              })
            }
            className="dir-card p-5 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <h2 className="text-[17px] font-semibold text-foreground truncate group-hover:text-primary transition-colors">
                    {tool.name}
                  </h2>
                  <BadgeCheck className="w-4 h-4 text-verified-gold shrink-0" />
                </div>
                <span className="shrink-0 px-1.5 py-0.5 rounded-sm bg-border/60 text-secondary-foreground text-[11px] font-medium">
                  {tool.category === 'ai-automation'
                    ? 'AI'
                    : tool.category === 'cross-border'
                    ? 'Ecom'
                    : 'Ops'}
                </span>
              </div>

              <p className="text-[13px] text-secondary-foreground leading-relaxed mb-5">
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
                <span className="font-medium text-trend-green truncate max-w-[155px]">
                  {tool.perkBadge}
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-muted-foreground inline-flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 opacity-70" />
                  {t.stack.startsAt}
                </span>
                <span className="meta-leader" />
                <span className="font-medium text-foreground">{tool.startingPrice}</span>
              </div>
              <div className="flex items-center">
                <span className="text-muted-foreground inline-flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 opacity-70" />
                  CTA
                </span>
                <span className="meta-leader" />
                <span className="font-medium text-primary inline-flex items-center gap-1">
                  {tool.ctaLabel}
                  <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};
