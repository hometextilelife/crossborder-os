import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

export const DisclosurePage: React.FC = () => {
  const { t } = useI18n();
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full mb-4">
        <ShieldCheck className="w-4 h-4" />
        {t.disclosure.badge}
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
        {t.disclosure.title}
      </h1>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">1. Affiliate Disclosure</h2>
          <p>
            In accordance with the Federal Trade Commission (FTC) 16 CFR Part 255 guidelines,
            CrossBorderOS discloses that certain outbound links on this website—including links to
            Notion, Make.com, n8n, Apify, Firecrawl, Pipiads, Shopify, ClickUp, beehiiv, AdsPower,
            Hostinger, Wise, Helium 10, and ElevenLabs—are affiliate referral links.
          </p>
          <p className="mt-2">
            If you click an affiliate link and sign up or make a purchase, we may receive a
            commission at <strong>zero additional cost to you</strong>. In many cases, our partner
            links unlock extended free trials, free monthly credits, or promotional discounts.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">2. Editorial Independence</h2>
          <p>
            Our blueprints, <code className="font-mono text-xs bg-slate-100 px-1.5 py-0.5 rounded">SKILL.md</code> files, and calculators are free for anyone to use. We only recommend software tools that we actively integrate into our automation workflows or verify for cross-border ecommerce operations.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">3. Privacy & Data Handling</h2>
          <p>
            All interactive calculators on CrossBorderOS run 100% locally inside your web browser.
            We do not store your product prices, ad costs, or revenue inputs on any server. If you
            voluntarily subscribe to our newsletter, your email is used solely to deliver requested
            AI Skills, workflow updates, and templates, and you may opt out at any time with one click.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold text-slate-900 mb-2">4. Earnings Disclaimer</h2>
          <p>
            Any profit, ROAS, or cost-saving examples displayed in our calculators or sample Notion
            databases are for illustrative and educational purposes only. Actual ecommerce results
            depend on product selection, ad creatives, supply chain execution, and market demand.
          </p>
        </section>
      </div>
    </div>
  );
};
