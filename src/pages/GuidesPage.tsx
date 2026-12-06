import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Info,
  Sparkles,
} from 'lucide-react';
import { DAILY_GUIDES, GUIDES, type GuideArticle } from '../data/guides';
import { SITE_METRICS, SITE_PRICING } from '../config/metrics';
import { AFFILIATE_TOOLS } from '../data/affiliates';
import { trackEvent } from '../utils/analytics';
import { useI18n } from '../i18n/I18nContext';
import type { RoutePath } from '../components/Navbar';

interface GuidesPageProps {
  slug?: string;
  navigate: (path: RoutePath) => void;
}

const DUE_DILIGENCE_GUIDE_SLUGS = new Set([
  'verify-chinese-supplier-before-wiring-deposit',
  'alibaba-verified-supplier-limits-due-diligence',
  'five-china-supplier-red-flags-before-deposit',
  'verify-hong-kong-bank-account-china-proforma-invoice',
  'china-trading-company-vs-factory-how-to-tell',
  'verify-shenzhen-electronics-medical-oem-factory',
  'china-checkup-importyeti-vs-sinodossier',
  'spot-fake-chinese-ce-fda-fcc-test-report',
]);

export const GuidesPage: React.FC<GuidesPageProps> = ({ slug, navigate }) => {
  const { t } = useI18n();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const dailySlugSet = new Set(DAILY_GUIDES.map((g) => g.slug));
  const dueDiligenceGuides = GUIDES.filter(
    (g) => dailySlugSet.has(g.slug) || DUE_DILIGENCE_GUIDE_SLUGS.has(g.slug)
  );

  const handleLinkClick = (path: RoutePath) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  const article: GuideArticle | undefined = slug
    ? GUIDES.find((g) => g.slug === slug)
    : undefined;

  // --- Directory Index (/guides) ---
  if (!article) {
    return (
      <div className="max-w-[1088px] mx-auto px-4 sm:px-6 py-12">
        <div className="mb-8 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-sm mb-3">
            <BookOpen className="w-3.5 h-3.5 text-primary" />
            Pre-Wire Due-Diligence Playbooks
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-2">
            China Supplier Due-Diligence Guides
          </h1>
          <p className="text-secondary-foreground text-sm sm:text-base leading-relaxed">
            Practical, primary-source playbooks written for DTC founders, Amazon FBA sellers, and
            SMB importers vetting Chinese factories, shareholder linkages, and Proforma Invoice
            beneficiaries before wiring deposits.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dueDiligenceGuides.map((g) => (
            <a
              key={g.slug}
              href={g.route}
              onClick={handleLinkClick(g.route)}
              className="dir-card p-5 text-left flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2 py-0.5 rounded-sm bg-border/60 text-secondary-foreground text-[11px] font-medium">
                    {g.badge}
                  </span>
                  <span className="text-[11px] text-muted-foreground inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {g.readTime}
                  </span>
                </div>
                <h2 className="text-base font-semibold text-foreground leading-snug group-hover:text-primary transition-colors mb-2">
                  {g.headline}
                </h2>
                <p className="text-[13px] text-secondary-foreground leading-relaxed line-clamp-3 mb-4">
                  {g.subheadline}
                </p>
              </div>
              <span className="text-xs font-medium text-primary inline-flex items-center gap-1">
                Read Full Guide <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 dir-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-foreground">
              Need primary-source verification on a Chinese certificate or factory?
            </div>
            <p className="text-xs text-secondary-foreground mt-1">
              Start with a free 2–4 hour registry traceability check before paying{' '}
              {SITE_PRICING.certAuditLabel} (24h Cert Audit) or {SITE_PRICING.fullDossierLabel}{' '}
              (Full Factory Dossier).
            </p>
          </div>
          <a
            href="/supplier-verification"
            onClick={handleLinkClick('/supplier-verification')}
            className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-opacity cursor-pointer shrink-0 btn-primary-peach"
          >
            Start Free Traceability Check
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    );
  }

  // --- Guide Detail View (/guides/[slug]) ---
  const featuredTools = article.featuredToolIds
    .map((id) => AFFILIATE_TOOLS[id])
    .filter(Boolean);
  const moreGuides = dueDiligenceGuides.filter((g) => g.slug !== article.slug).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <a
        href="/guides"
        onClick={handleLinkClick('/guides')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground mb-5 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> All Due-Diligence Guides ({dueDiligenceGuides.length})
      </a>

      {/* Independent Research Note & E-E-A-T Verification Metadata */}
      <div className="mb-8 rounded-lg bg-card border border-border px-4 py-3 flex items-start gap-2.5 text-xs text-secondary-foreground">
        <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
        <p>
          <strong className="text-foreground">Editorial &amp; Compliance Review:</strong> Compiled
          by the SinoDossier Due-Diligence Research Desk (100% buyer-funded, zero factory
          commissions). Last regulatory check:{' '}
          <span className="font-mono text-foreground">{SITE_METRICS.regulatoryLastReviewed}</span>.
          Regulatory pathways vary by product class and marketplace policy—read our{' '}
          <a
            href="/disclosure"
            onClick={handleLinkClick('/disclosure')}
            className="underline text-foreground hover:text-primary cursor-pointer"
          >
            Independence &amp; Scope Charter
          </a>
          .
        </p>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
          <span className="px-2 py-0.5 rounded-sm bg-card border border-border text-primary font-medium">
            {article.badge}
          </span>
          <span className="text-muted-foreground">· {article.readTime}</span>
          <span className="text-muted-foreground">· {article.updatedAt}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight leading-tight mb-3">
          {article.headline}
        </h1>
        <p className="text-base text-secondary-foreground leading-relaxed">{article.subheadline}</p>
      </div>

      {/* TL;DR Summary Box (GEO Citation Block) */}
      <div className="dir-card p-5 mb-10">
        <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Quick Summary (TL;DR)
        </div>
        <p className="text-sm text-foreground leading-relaxed mb-4">{article.tldr}</p>
        <div className="flex flex-wrap gap-2">
          {featuredTools.map((tool) => (
            <a
              key={tool.id}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              onClick={() =>
                trackEvent('affiliate_click', {
                  tool_id: tool.id,
                  placement: `guide-tldr-${article.slug}`,
                })
              }
              className="h-8 px-3 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 btn-primary-peach"
            >
              {tool.name}: {tool.ctaLabel}
              <ExternalLink className="w-3 h-3" />
            </a>
          ))}
        </div>
      </div>

      {/* Article Sections */}
      <div className="space-y-8 mb-12">
        {article.sections.map((sec) => (
          <section key={sec.heading} className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold text-foreground mb-3">{sec.heading}</h2>
            <p className="text-sm text-secondary-foreground leading-relaxed mb-4">{sec.body}</p>

            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="space-y-2 mb-4">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {sec.codeSnippet && (
              <pre className="p-4 rounded-md border border-border text-xs font-mono text-foreground overflow-x-auto mb-4">
                <code>{sec.codeSnippet}</code>
              </pre>
            )}

            {sec.recommendedToolIds && sec.recommendedToolIds.length > 0 && (
              <div className="pt-3 border-t border-border flex flex-wrap gap-2">
                {sec.recommendedToolIds.map((id) => {
                  const tool = AFFILIATE_TOOLS[id];
                  if (!tool) return null;
                  return (
                    <a
                      key={id}
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      onClick={() =>
                        trackEvent('affiliate_click', {
                          tool_id: tool.id,
                          placement: `guide-body-${article.slug}`,
                        })
                      }
                      className="h-8 px-3 rounded-md border border-border bg-background hover:border-ring text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
                    >
                      <span>
                        {tool.name} ({tool.perkBadge})
                      </span>
                      <ExternalLink className="w-3 h-3 text-primary" />
                    </a>
                  );
                })}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Internal Link CTA to Pre-Wire Verification / Free Tools */}
      <div className="dir-card p-6 mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-ring/70">
        <div>
          <div className="text-xs font-medium text-primary mb-1">
            Next Step · Verify-First ($0 Upfront)
          </div>
          <div className="text-base font-semibold text-foreground">
            Need primary Chinese registry proof before wiring your deposit?
          </div>
        </div>
        <a
          href={article.relatedBlueprintRoute}
          onClick={handleLinkClick(article.relatedBlueprintRoute)}
          className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0 btn-primary-peach"
        >
          {article.relatedBlueprintLabel}
          <ArrowRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* FAQs */}
      {article.faqs.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            {t.blueprintCommon.faqTitle}
          </h2>
          <div className="space-y-2.5">
            {article.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className="bg-card border border-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 text-sm font-medium text-foreground cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-2 border-t border-border text-sm text-secondary-foreground leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* More Guides */}
      <section>
        <h3 className="text-base font-semibold text-foreground mb-4">More Guides &amp; Roundups</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {moreGuides.map((g) => (
            <a
              key={g.slug}
              href={g.route}
              onClick={handleLinkClick(g.route)}
              className="dir-card p-4 text-left cursor-pointer group block"
            >
              <div className="text-[11px] font-medium text-primary mb-1">{g.badge}</div>
              <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors mb-2">
                {g.headline}
              </div>
              <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                Read <ArrowUpRight className="w-3 h-3" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
