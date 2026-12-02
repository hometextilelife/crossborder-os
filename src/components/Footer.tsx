import React from 'react';
import { Radar, ShieldCheck } from 'lucide-react';
import type { RoutePath } from './Navbar';

interface FooterProps {
  navigate: (path: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
              <Radar className="w-5 h-5 text-emerald-400" />
              CrossBorderOS
            </div>
            <p className="text-sm leading-relaxed max-w-md text-slate-400">
              Practical AI Agent Skills, Notion & ClickUp operating systems, and lean cross-border
              ecommerce stacks built for Shopify, TikTok Shop, and Amazon global sellers.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 text-xs text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>FTC Compliant · Transparent Affiliate Recommendations</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Live AI Playbooks</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/blueprints/notion-ecom-radar-agent')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  #01 Notion AI Product Radar
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blueprints/global-ugc-matrix-agent')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  #02 Global UGC Matrix & beehiiv
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/blueprints/crossborder-ops-finance-os')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  #03 Cross-Border Ops & FX OS
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/pro-bundle')}
                  className="text-amber-400 hover:text-amber-300 font-semibold transition-colors cursor-pointer"
                >
                  ★ Pro Bundle (15+ Workflows)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">Tools & Compliance</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => navigate('/tools/calculators')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  ROAS & AI Stack Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/tools/skill-generator')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Free SKILL.md Generator
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/compare')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Tool Comparisons (10 Guides)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/stack')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Curated Tech Stack (23 Tools)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigate('/disclosure')}
                  className="hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  Affiliate Disclosure & Privacy
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CrossBorderOS. Built for independent global sellers.</p>
          <p className="max-w-lg sm:text-right">
            Affiliate Notice: Some links on this site are affiliate links. If you sign up through
            them, we may earn a commission at no extra cost to you.
          </p>
        </div>
      </div>
    </footer>
  );
};
