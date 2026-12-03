import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  Info,
  Scale,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { COMPARISONS, type ComparisonArticle } from '../data/comparisons';
import { AFFILIATE_TOOLS } from '../data/affiliates';
import { useI18n } from '../i18n/I18nContext';
import { COMPARISON_I18N } from '../i18n/content-i18n';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface ComparePageProps {
  slug?: string;
  navigate: (path: RoutePath) => void;
}

export const ComparePage: React.FC<ComparePageProps> = ({ slug, navigate }) => {
  const { locale, t } = useI18n();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const article: ComparisonArticle | undefined = slug
    ? COMPARISONS.find((c) => c.slug === slug)
    : undefined;

  // --- Index View (/compare) ---
  if (!article) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-3">
            <Scale className="w-3.5 h-3.5" />
            {t.compare.badge}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            {t.compare.title}
          </h1>
          <p className="text-slate-600 max-w-2xl text-base">{t.compare.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPARISONS.map((item) => {
            const toolA = AFFILIATE_TOOLS[item.toolAId];
            const toolB = AFFILIATE_TOOLS[item.toolBId];
            return (
              <div
                key={item.slug}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-emerald-300 hover:shadow-md transition-all"
              >
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wide bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full mb-3">
                    {item.badge}
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 leading-snug mb-2">
                    {item.headline}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">{item.subheadline}</p>

                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 mb-5">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {toolA?.name}
                    </span>
                    <span className="text-slate-400">vs.</span>
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200">
                      {toolB?.name}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => navigate(item.route)}
                  className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  {t.compare.readFull}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // --- Detail View (/compare/[slug]) ---
  const toolA = AFFILIATE_TOOLS[article.toolAId];
  const toolB = AFFILIATE_TOOLS[article.toolBId];
  const bonusTool = article.bonusToolId ? AFFILIATE_TOOLS[article.bonusToolId] : undefined;
  const otherComparisons = COMPARISONS.filter((c) => c.slug !== article.slug).slice(0, 3);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <button
        onClick={() => navigate('/compare')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 mb-5 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> {t.compare.allComparisons}
      </button>

      {/* FTC Disclosure */}
      <div className="mb-8 rounded-xl bg-slate-100 border border-slate-200 px-4 py-3 flex items-start gap-2.5 text-xs text-slate-600">
        <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <p>
          <strong>Affiliate Disclosure:</strong> This comparison contains affiliate links to{' '}
          {toolA?.name} and {toolB?.name}
          {bonusTool ? ` (plus ${bonusTool.name})` : ''}. Signing up through our links supports our
          free blueprints at no extra cost to you.
        </p>
      </div>

      {/* Article Header */}
      <div className="mb-10">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-4">
          <Scale className="w-3.5 h-3.5" />
          {article.badge} · 2026 Breakdown
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-[1.12] mb-4">
          {COMPARISON_I18N[article.slug]?.[locale]?.headline || article.headline}
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">{article.subheadline}</p>
      </div>

      {/* Quick Verdict Box (GEO / AI Search Citation Magnet) */}
      <section className="mb-12 rounded-2xl bg-slate-900 border border-slate-800 text-white p-6 sm:p-8 shadow-lg">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-3">
          <Trophy className="w-4 h-4" />
          {t.compare.quickVerdict}
        </div>
        <p className="text-base sm:text-lg font-semibold leading-relaxed text-white mb-6">
          {COMPARISON_I18N[article.slug]?.[locale]?.bottomLine || article.quickVerdict.bottomLine}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider mb-1">
                Pick {toolA?.name} When:
              </div>
              <p className="text-sm text-slate-200 leading-relaxed mb-4">
                {article.quickVerdict.chooseA}
              </p>
            </div>
            {toolA && (
              <a
                href={toolA.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="w-full py-2.5 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                {toolA.ctaLabel} ({toolA.perkBadge})
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="rounded-xl bg-slate-800/80 border border-slate-700 p-4 flex flex-col justify-between">
            <div>
              <div className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">
                Pick {toolB?.name} When:
              </div>
              <p className="text-sm text-slate-200 leading-relaxed mb-4">
                {article.quickVerdict.chooseB}
              </p>
            </div>
            {toolB && (
              <a
                href={toolB.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="w-full py-2.5 px-4 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                {toolB.ctaLabel} ({toolB.perkBadge})
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {bonusTool && (
          <div className="mt-4 rounded-xl bg-slate-800/50 border border-slate-700/80 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-300">
            <span>
              <strong className="text-white">Bonus Alternative — {bonusTool.name}:</strong>{' '}
              {bonusTool.tagline}
            </span>
            <a
              href={bonusTool.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="shrink-0 font-bold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 underline"
            >
              {bonusTool.ctaLabel} <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}
      </section>

      {/* Feature-by-Feature Matrix */}
      <section className="mb-12">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-4">
          {t.compare.specTableTitle}
        </h2>
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4 font-semibold">{t.compare.criteria}</th>
                  <th className="py-3.5 px-4 font-semibold text-emerald-800">{toolA?.name}</th>
                  <th className="py-3.5 px-4 font-semibold text-indigo-800">{toolB?.name}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {article.tableRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4 font-semibold text-slate-900">{row.feature}</td>
                    <td className="py-3.5 px-4 text-slate-700">
                      <div className="flex items-start gap-1.5">
                        {row.winner === 'A' && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                        <span className={row.winner === 'A' ? 'font-semibold text-slate-900' : ''}>
                          {row.toolAValue}
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700">
                      <div className="flex items-start gap-1.5">
                        {row.winner === 'B' && (
                          <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                        )}
                        <span className={row.winner === 'B' ? 'font-semibold text-slate-900' : ''}>
                          {row.toolBValue}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Real-World Workflow Context + Internal Link to Free Blueprint */}
      <section className="mb-12 rounded-2xl bg-gradient-to-br from-emerald-50 to-indigo-50 border border-emerald-200 p-6 sm:p-8">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
          <Sparkles className="w-4 h-4" />
          Real Ecommerce Workflow Context
        </div>
        <p className="text-sm sm:text-base text-slate-800 leading-relaxed mb-5">
          {article.realWorldScenario}
        </p>
        <button
          onClick={() => navigate(article.relatedBlueprintRoute)}
          className="px-5 py-3 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
        >
          {article.relatedBlueprintLabel}
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Contextual Supplier Due Diligence Conversion Card */}
      <section className="mb-12 dir-card p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary mb-1.5">
            <ShieldCheck className="w-3.5 h-3.5" /> Pre-Wire Supplier Due Diligence
          </div>
          <h3 className="text-base font-semibold text-foreground mb-1">
            Sourcing inventory from China alongside this stack?
          </h3>
          <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
            Run our free 60-second pre-wire risk self-check or order an independent corporate
            registry &amp; linked-factory verification report ($299 pilot) before wiring your next
            deposit.
          </p>
        </div>
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
          <button
            onClick={() => {
              trackEvent('verification_cta_click', {
                placement: `compare-${article.slug}`,
              });
              navigate('/supplier-verification');
            }}
            className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
          >
            View Sample &amp; Pilot
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => navigate('/tools/supplier-risk-check')}
            className="h-9 px-3.5 rounded-md border border-border bg-background hover:border-ring text-foreground text-xs font-medium cursor-pointer"
          >
            Free 60s Check
          </button>
        </div>
      </section>

      {/* FAQs */}
      <section className="mb-14">
        <h2 className="text-2xl font-extrabold text-slate-900 mb-4">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {article.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.q}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 text-sm sm:text-base cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Related Comparisons */}
      <section>
        <h3 className="text-lg font-bold text-slate-900 mb-4">More Cross-Border Comparisons</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherComparisons.map((c) => (
            <button
              key={c.slug}
              onClick={() => navigate(c.route)}
              className="text-left bg-white rounded-xl border border-slate-200 p-4 hover:border-emerald-300 hover:shadow-sm transition-all cursor-pointer"
            >
              <div className="text-[11px] font-bold text-emerald-700 mb-1">{c.badge}</div>
              <div className="font-bold text-slate-900 text-sm leading-snug mb-2">{c.headline}</div>
              <span className="text-xs font-semibold text-slate-600 inline-flex items-center gap-1">
                Compare <ArrowRight className="w-3 h-3" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
