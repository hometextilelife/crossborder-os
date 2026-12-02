import React, { useState } from 'react';
import { ExternalLink, Filter, ShieldCheck } from 'lucide-react';
import { AFFILIATE_LIST, type ToolCategory } from '../data/affiliates';

export const StackPage: React.FC = () => {
  const [filter, setFilter] = useState<'all' | ToolCategory>('all');

  const tabs: { id: 'all' | ToolCategory; label: string }[] = [
    { id: 'all', label: `All Tools (${AFFILIATE_LIST.length})` },
    { id: 'productivity', label: 'Productivity & Email' },
    { id: 'ai-automation', label: 'AI & Automation' },
    { id: 'cross-border', label: 'Cross-Border Ecom' },
  ];

  const filtered =
    filter === 'all'
      ? AFFILIATE_LIST
      : AFFILIATE_LIST.filter((t) => t.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          Curated 2026 Stack · Affiliate Disclosure Applies
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          The Lean Cross-Border × AI Tech Stack
        </h1>
        <p className="text-slate-600 max-w-2xl text-base">
          Every tool listed here is used inside our Notion templates, Make/n8n workflows, or cross-border store operations. Click any card to claim available free tiers or trials.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <span className="text-xs font-semibold text-slate-500 flex items-center gap-1 mr-1">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </span>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
              filter === tab.id
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((tool) => (
          <div
            key={tool.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-emerald-300 hover:shadow-md transition-all"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold uppercase tracking-wide text-slate-500">
                  {tool.categoryLabel}
                </span>
                <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                  {tool.perkBadge}
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">{tool.name}</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{tool.tagline}</p>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {tool.recommendedFor.map((tag) => (
                  <span
                    key={tag}
                    className="text-[11px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                  Starts At
                </div>
                <div className="text-sm font-bold text-slate-800">{tool.startingPrice}</div>
              </div>
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
              >
                {tool.ctaLabel}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
