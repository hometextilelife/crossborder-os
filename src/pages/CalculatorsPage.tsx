import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  Check,
  CheckCircle2,
  Cpu,
  DollarSign,
  ExternalLink,
  Share2,
  TrendingUp,
} from 'lucide-react';
import { AFFILIATE_TOOLS } from '../data/affiliates';
import { useI18n } from '../i18n/I18nContext';
import { trackEvent } from '../utils/analytics';

function readNumParam(key: string, fallback: number, min: number, max: number): number {
  if (typeof window === 'undefined') return fallback;
  const val = Number(new URLSearchParams(window.location.search).get(key));
  if (!Number.isFinite(val) || val < min || val > max) return fallback;
  return val;
}

export const CalculatorsPage: React.FC = () => {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<'profit' | 'stack'>(() => {
    if (typeof window === 'undefined') return 'profit';
    return new URLSearchParams(window.location.search).get('tab') === 'stack' ? 'stack' : 'profit';
  });
  const [copiedLink, setCopiedLink] = useState(false);

  // --- Tab 1: Cross-Border Profit, Break-Even ROAS & FX Leakage ---
  const [retailPrice, setRetailPrice] = useState(() => readNumParam('price', 49, 15, 200));
  const [landedCost, setLandedCost] = useState(() => readNumParam('cost', 13, 2, 100));
  const [adCpa, setAdCpa] = useState(() => readNumParam('cpa', 16, 2, 80));
  const [paymentFeePct, setPaymentFeePct] = useState(() => readNumParam('fee', 2.9, 0, 10));
  const [monthlyOrders, setMonthlyOrders] = useState(() => readNumParam('orders', 300, 1, 50000));
  const [bankFxMarkupPct, setBankFxMarkupPct] = useState(() => readNumParam('fx', 3.2, 1, 5));

  // --- Tab 2: AI Agent & Ecom Automation Stack Monthly Cost ---
  const [productsPerMonth, setProductsPerMonth] = useState(() => readNumParam('products', 120, 20, 1000));
  const [opsPerProduct, setOpsPerProduct] = useState(() => readNumParam('ops', 18, 5, 40));
  const [vaHourlyRate, setVaHourlyRate] = useState(() => readNumParam('va', 8, 4, 35));

  // Sync current calculator parameters cleanly into URL query for instant team sharing
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    params.set('tab', activeTab);
    if (activeTab === 'profit') {
      params.set('price', String(retailPrice));
      params.set('cost', String(landedCost));
      params.set('cpa', String(adCpa));
      params.set('fee', String(paymentFeePct));
      params.set('orders', String(monthlyOrders));
      params.set('fx', String(bankFxMarkupPct));
    } else {
      params.set('products', String(productsPerMonth));
      params.set('ops', String(opsPerProduct));
      params.set('va', String(vaHourlyRate));
    }
    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState({}, '', nextUrl);
  }, [
    activeTab,
    retailPrice,
    landedCost,
    adCpa,
    paymentFeePct,
    monthlyOrders,
    bankFxMarkupPct,
    productsPerMonth,
    opsPerProduct,
    vaHourlyRate,
  ]);

  const handleShareReport = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = window.location.href;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    trackEvent('calculator_share', { tab: activeTab });
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2200);
  };

  const paymentFeePerOrder = (retailPrice * paymentFeePct) / 100 + 0.3;
  const grossMarginBeforeAds = retailPrice - landedCost - paymentFeePerOrder;
  const netProfitPerOrder = grossMarginBeforeAds - adCpa;
  const breakEvenRoas = grossMarginBeforeAds > 0 ? retailPrice / grossMarginBeforeAds : 0;
  const currentRoas = adCpa > 0 ? retailPrice / adCpa : 0;
  const monthlyRevenue = retailPrice * monthlyOrders;
  const monthlyNetProfit = netProfitPerOrder * monthlyOrders;
  const annualBankFxLeakage = monthlyRevenue * 12 * (bankFxMarkupPct / 100);
  const wiseEstimatedFee = monthlyRevenue * 12 * 0.0045;
  const annualFxSavingsWithWise = Math.max(0, annualBankFxLeakage - wiseEstimatedFee);

  const totalMonthlyOps = productsPerMonth * opsPerProduct;
  // Cost Models
  const manualHours = productsPerMonth * 0.5; // 30 mins per product manually
  const manualVaCost = manualHours * vaHourlyRate;
  const zapierCost = totalMonthlyOps <= 750 ? 29.99 : totalMonthlyOps <= 2000 ? 73.5 : totalMonthlyOps <= 5000 ? 133.5 : 229;
  const makeCost = totalMonthlyOps <= 1000 ? 0 : totalMonthlyOps <= 10000 ? 10.59 : 18.82;
  const n8nCloudCost = totalMonthlyOps <= 2500 ? 24 : 60;
  const hostingerN8nCost = 4.99; // flat KVM VPS
  const apifyAndLlmEst = Math.max(0, productsPerMonth * 0.035 - 5) + productsPerMonth * 0.03;

  const bestIsMake = totalMonthlyOps <= 1500;
  const recommendedAutomationCost = bestIsMake ? makeCost : hostingerN8nCost;
  const totalLeanAgentCost = recommendedAutomationCost + apifyAndLlmEst;
  const annualSavingsVsManual = Math.max(0, (manualVaCost - totalLeanAgentCost) * 12);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full mb-3">
          <Calculator className="w-3.5 h-3.5" />
          {t.calculators.badge}
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
          {t.calculators.title}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
          {t.calculators.subtitle}
        </p>
      </div>

      {/* Mode Switcher + Shareable Report URL Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="inline-flex p-1.5 rounded-2xl bg-slate-200/70 gap-1">
          <button
            onClick={() => setActiveTab('profit')}
            className={`px-4 sm:px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'profit'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <DollarSign className="w-4 h-4 text-emerald-600" />
            {t.calculators.tabProfit}
          </button>
          <button
            onClick={() => setActiveTab('stack')}
            className={`px-4 sm:px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'stack'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Cpu className="w-4 h-4 text-indigo-600" />
            {t.calculators.tabStack}
          </button>
        </div>

        <button
          onClick={handleShareReport}
          className="h-9 px-3.5 rounded-lg border border-border bg-card hover:border-ring text-xs font-semibold text-foreground inline-flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {copiedLink ? (
            <Check className="w-3.5 h-3.5 text-trend-green" />
          ) : (
            <Share2 className="w-3.5 h-3.5 text-primary" />
          )}
          {copiedLink ? 'Share Link Copied!' : 'Copy Shareable Report Link'}
        </button>
      </div>

      {/* TAB 1: PROFIT & ROAS CALCULATOR */}
      {activeTab === 'profit' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Inputs */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <h2 className="font-bold text-slate-900 text-lg">{t.calculators.unitEconomics}</h2>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <label>{t.calculators.retailPrice}</label>
                <span className="font-mono text-emerald-700">${retailPrice}</span>
              </div>
              <input
                type="range"
                min={15}
                max={200}
                value={retailPrice}
                onChange={(e) => setRetailPrice(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <label>{t.calculators.landedCost}</label>
                <span className="font-mono text-slate-900">${landedCost}</span>
              </div>
              <input
                type="range"
                min={2}
                max={100}
                value={landedCost}
                onChange={(e) => setLandedCost(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <label>{t.calculators.adCpa}</label>
                <span className="font-mono text-slate-900">${adCpa}</span>
              </div>
              <input
                type="range"
                min={2}
                max={80}
                value={adCpa}
                onChange={(e) => setAdCpa(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.calculators.monthlyOrders}
                </label>
                <input
                  type="number"
                  min={10}
                  max={50000}
                  value={monthlyOrders}
                  onChange={(e) => setMonthlyOrders(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.calculators.paymentFee}
                </label>
                <input
                  type="number"
                  step={0.1}
                  min={0}
                  max={10}
                  value={paymentFeePct}
                  onChange={(e) => setPaymentFeePct(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <label>{t.calculators.bankFxMarkup}</label>
                <span className="font-mono text-rose-600">{bankFxMarkupPct}%</span>
              </div>
              <input
                type="range"
                min={1}
                max={5}
                step={0.1}
                value={bankFxMarkupPct}
                onChange={(e) => setBankFxMarkupPct(Number(e.target.value))}
                className="w-full accent-rose-500"
              />
            </div>
          </div>

          {/* Results & Contextual Affiliate Recommendations */}
          <div className="lg:col-span-7 space-y-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-white rounded-2xl border border-slate-200 p-4">
                <div className="text-xs font-medium text-slate-500 mb-1">
                  {t.calculators.breakEvenRoas}
                </div>
                <div className="text-2xl font-extrabold text-slate-900 font-mono">
                  {breakEvenRoas > 0 ? `${breakEvenRoas.toFixed(2)}x` : 'N/A'}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Current: {currentRoas.toFixed(2)}x
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 p-4">
                <div className="text-xs font-medium text-slate-500 mb-1">
                  {t.calculators.netProfitOrder}
                </div>
                <div
                  className={`text-2xl font-extrabold font-mono ${
                    netProfitPerOrder >= 0 ? 'text-trend-green text-emerald-600' : 'text-rose-500'
                  }`}
                >
                  ${netProfitPerOrder.toFixed(2)}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  {retailPrice > 0 ? ((netProfitPerOrder / retailPrice) * 100).toFixed(1) : 0}% net
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 bg-slate-900 border border-slate-800 text-white rounded-2xl p-4">
                <div className="text-xs font-medium text-slate-400 mb-1">
                  {t.calculators.estMonthlyProfit}
                </div>
                <div
                  className={`text-2xl font-extrabold font-mono ${
                    monthlyNetProfit >= 0 ? 'text-trend-green text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  ${monthlyNetProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  On ${monthlyRevenue.toLocaleString()} rev/mo
                </div>
              </div>
            </div>

            {/* FX Leakage Callout -> Wise Business Affiliate Conversion */}
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-base">
                    Hidden Cross-Border FX Fee Leakage:{' '}
                    <span className="text-rose-600 font-mono">
                      ${annualBankFxLeakage.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                      /year
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                    Receiving USD/EUR payouts into traditional banks or high-markup gateways quietly
                    erodes your net profit. Switching to mid-market FX rails like{' '}
                    <strong>Wise Business</strong> could recover roughly{' '}
                    <strong className="text-emerald-700">
                      ${annualFxSavingsWithWise.toLocaleString(undefined, { maximumFractionDigits: 0 })}/year
                    </strong>{' '}
                    straight back into your margin.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href={AFFILIATE_TOOLS.wise.url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-600 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                      Save FX Fees with Wise Business
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={AFFILIATE_TOOLS.shopify.url}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="px-4 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                      Launch Store on Shopify ($1/mo)
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Actionable Margin Advice */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 mb-1">
                  <TrendingUp className="w-4 h-4" /> Want Lower CPA & Higher Winning Rate?
                </div>
                <p className="text-xs text-slate-600">
                  Test proven high-velocity creatives from Pipiads and filter weak products before
                  spending ad budget.
                </p>
              </div>
              <a
                href={AFFILIATE_TOOLS.pipiads.url}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="shrink-0 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                Spy Winning Ads (Pipiads)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: AI STACK COST COMPARATOR */}
      {activeTab === 'stack' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <h2 className="font-bold text-slate-900 text-lg">Monthly Automation Volume</h2>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <label>Products Scraped & Scored / Month</label>
                <span className="font-mono text-indigo-700">{productsPerMonth} products</span>
              </div>
              <input
                type="range"
                min={20}
                max={1000}
                step={10}
                value={productsPerMonth}
                onChange={(e) => setProductsPerMonth(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <label>Automation Operations per Product</label>
                <span className="font-mono text-slate-900">{opsPerProduct} ops</span>
              </div>
              <input
                type="range"
                min={5}
                max={40}
                value={opsPerProduct}
                onChange={(e) => setOpsPerProduct(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Total estimated volume:{' '}
                <strong className="font-mono text-slate-800">
                  {totalMonthlyOps.toLocaleString()} ops/mo
                </strong>
              </p>
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1.5">
                <label>Manual VA Hourly Cost ($/hr)</label>
                <span className="font-mono text-slate-900">${vaHourlyRate}/hr</span>
              </div>
              <input
                type="range"
                min={4}
                max={35}
                value={vaHourlyRate}
                onChange={(e) => setVaHourlyRate(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
              <strong>Est. Apify + LLM API cost:</strong>{' '}
              <span className="font-mono font-bold text-slate-900">
                ~${apifyAndLlmEst.toFixed(2)}/mo
              </span>{' '}
              (includes Apify $5/mo free tier + ~$0.03/product Claude/GPT scoring).
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {/* Savings Hero */}
            <div className="rounded-2xl bg-slate-900 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-1">
                  Recommended Lean Agent Bill
                </div>
                <div className="text-3xl font-extrabold font-mono">
                  ${totalLeanAgentCost.toFixed(2)}
                  <span className="text-sm font-normal text-slate-400"> / mo</span>
                </div>
                <p className="text-xs text-slate-300 mt-1">
                  Saves{' '}
                  <strong className="text-emerald-400">
                    ${annualSavingsVsManual.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    /year
                  </strong>{' '}
                  compared to hiring manual research labor (${manualVaCost.toFixed(0)}/mo).
                </p>
              </div>
              <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold self-start sm:self-center">
                {bestIsMake ? 'Best Pick: Make.com' : 'Best Pick: Self-Hosted n8n'}
              </span>
            </div>

            {/* Side-by-side platform breakdown */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                className={`rounded-2xl border p-5 ${
                  bestIsMake
                    ? 'bg-emerald-50/40 border-emerald-400 ring-1 ring-emerald-400/40'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-slate-900">Make.com</span>
                  {bestIsMake && (
                    <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                      BEST FOR YOU
                    </span>
                  )}
                </div>
                <div className="text-2xl font-extrabold font-mono text-slate-900 mb-1">
                  ${makeCost.toFixed(2)}
                  <span className="text-xs font-normal text-slate-500">/mo</span>
                </div>
                <p className="text-xs text-slate-600 mb-4">
                  Easiest visual builder. Zero server setup, 1,000 free ops every month.
                </p>
                <a
                  href={AFFILIATE_TOOLS.make.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  Start Free on Make <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div
                className={`rounded-2xl border p-5 ${
                  !bestIsMake
                    ? 'bg-emerald-50/40 border-emerald-400 ring-1 ring-emerald-400/40'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-slate-900">Self-Hosted n8n (VPS)</span>
                  {!bestIsMake && (
                    <span className="text-[10px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                      BEST FOR SCALE
                    </span>
                  )}
                </div>
                <div className="text-2xl font-extrabold font-mono text-slate-900 mb-1">
                  ${hostingerN8nCost.toFixed(2)}
                  <span className="text-xs font-normal text-slate-500">/mo</span>
                </div>
                <p className="text-xs text-slate-600 mb-4">
                  Unlimited executions on Hostinger KVM VPS with 1-click n8n installer.
                </p>
                <a
                  href={AFFILIATE_TOOLS.hostinger.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  Deploy n8n on Hostinger <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="font-bold text-slate-900 mb-1">n8n Cloud (Managed)</div>
                <div className="text-2xl font-extrabold font-mono text-slate-900 mb-1">
                  ~${n8nCloudCost}
                  <span className="text-xs font-normal text-slate-500">/mo</span>
                </div>
                <p className="text-xs text-slate-600 mb-4">
                  Official hosted n8n with zero DevOps and native AI Agent nodes.
                </p>
                <a
                  href={AFFILIATE_TOOLS.n8n.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="w-full py-2 px-3 rounded-lg bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-semibold flex items-center justify-center gap-1.5"
                >
                  Try n8n Cloud Free <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="font-bold text-slate-500 mb-1">Zapier (Benchmark)</div>
                <div className="text-2xl font-extrabold font-mono text-rose-600 mb-1">
                  ~${zapierCost.toFixed(0)}
                  <span className="text-xs font-normal text-slate-500">/mo</span>
                </div>
                <p className="text-xs text-slate-500 mb-3">
                  Per-task billing scales aggressively for AI scraping & multi-step agents.
                </p>
                <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Save $
                  {Math.max(0, (zapierCost - recommendedAutomationCost) * 12).toFixed(0)}/yr with
                  Make or n8n
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
