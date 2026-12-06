import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  FileBadge2,
  Globe2,
  Lock,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Ship,
  X,
} from 'lucide-react';
import {
  analyzeShipperNamePattern,
  CERT_REGISTRY_META,
  CPSC_RECALLS_META,
  getRegistrySlugForRecord,
  searchCertRegistry,
  searchCpscRecalls,
} from '../data/certRegistry';
import { SITE_METRICS } from '../config/metrics';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';
import type { VerificationPlanId } from './SupplierVerificationPage';

interface ImportYetiCheckPageProps {
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string, plan?: VerificationPlanId) => void;
}

const SAMPLE_SHIPPERS = [
  {
    label: 'Trading Arm (Ningbo)',
    value: 'Ningbo Haishu Global Imp & Exp Co., Ltd.',
  },
  {
    label: 'Freight Forwarder Trap',
    value: 'Shenzhen Pacific Logistics & Freight Forwarding Co., Ltd.',
  },
  {
    label: 'HK Offshore PI Entity',
    value: 'Kowloon Apex International Limited (Hong Kong)',
  },
  {
    label: 'FDA/BR Matched OEM',
    value: 'Shenzhen Jumper Medical Equipment Co.,Ltd.',
  },
];

const BLIND_SPOT_ROWS = [
  {
    dimension: 'U.S. Sea-Freight Bills of Lading (Shipper / Consignee)',
    importyeti: 'Visible (U.S. ocean freight only)',
    importyetiOk: true,
    sinodossier: 'Cross-checked against actual mainland legal manufacturer',
  },
  {
    dimension: 'Real Factory vs. 3-Person Trading Shell (Structure B vs. C)',
    importyeti: 'Blind spot — brokers & forwarders often appear as Shipper',
    importyetiOk: false,
    sinodossier: 'SAMR statutory scope, paid-in capital, social-security headcount & shareholder tree',
  },
  {
    dimension: 'Active China Court Enforcements, Plant Auctions & Tax Arrears',
    importyeti: 'Blind spot — zero Chinese judicial records',
    importyetiOk: false,
    sinodossier: '3-year ZXGKW / Chinese court & debtor enforcement screening',
  },
  {
    dimension: 'Hong Kong Offshore PI Bank Beneficiary Alignment',
    importyeti: 'Blind spot — no HK ICRIS director or PI checks',
    importyetiOk: false,
    sinodossier: 'HK ICRIS / BRN directors cross-checked against mainland SAMR shareholders',
  },
  {
    dimension: 'CE / FDA / FCC / UL / UN38.3 PDF & CNAS Lab Authenticity',
    importyeti: 'Blind spot — cannot validate test report serials',
    importyetiOk: false,
    sinodossier: 'Live CNAS ISO 17025 lab scope + direct lab serial & openFDA/NANDO audit',
  },
  {
    dimension: 'Air-Freight, EU / UK / Brazil / Non-U.S. Supply Chains',
    importyeti: 'Blind spot — U.S. maritime ports only',
    importyetiOk: false,
    sinodossier: 'US openFDA + EU EUDAMED + BR ANVISA/ANATEL + mainland China SAMR',
  },
];

export const ImportYetiCheckPage: React.FC<ImportYetiCheckPageProps> = ({
  navigate,
  onVerifySupplier,
}) => {
  const [query, setQuery] = useState('');
  const [hasHkBank, setHasHkBank] = useState(false);
  const [hasCertPdf, setHasCertPdf] = useState(false);

  // Free public watchlist alert signup (uses existing /api/inquiry, zero paid subscription)
  const [alertEmail, setAlertEmail] = useState('');
  const [alertSubmitting, setAlertSubmitting] = useState(false);
  const [alertSent, setAlertSent] = useState(false);
  const [alertError, setAlertError] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const incoming = (sp.get('supplier') || '').trim().slice(0, 160);
    if (incoming) setQuery(incoming);
  }, []);

  const trimmed = query.trim();
  const signal = useMemo(
    () => (trimmed.length >= 2 ? analyzeShipperNamePattern(trimmed) : null),
    [trimmed]
  );
  const registryMatches = useMemo(() => searchCertRegistry(trimmed, 6), [trimmed]);
  const cpscMatches = useMemo(() => searchCpscRecalls(trimmed, 4), [trimmed]);

  useEffect(() => {
    if (trimmed.length < 3) return;
    const timer = window.setTimeout(() => {
      trackEvent('importyeti_blindspot_search', {
        signal_category: signal?.category || 'none',
        registry_hits: registryMatches.length,
        cpsc_hits: cpscMatches.length,
      });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [trimmed, signal?.category, registryMatches.length, cpscMatches.length]);

  const handleOrder = (plan: VerificationPlanId, placement: string) => {
    trackEvent('importyeti_check_cta_click', {
      plan,
      placement,
      signal: signal?.category || 'empty',
    });
    if (onVerifySupplier) {
      onVerifySupplier(trimmed || 'ImportYeti / Alibaba Supplier Audit', plan);
    } else {
      navigate('/supplier-verification');
    }
  };

  const handleWatchlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlertError('');
    const cleanEmail = alertEmail.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setAlertError('Please enter a valid work email address.');
      return;
    }
    setAlertSubmitting(true);
    try {
      const res = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'free_watchlist_alert',
          email: cleanEmail,
          supplierName: trimmed || 'General China Supplier Watchlist',
          source: 'importyeti-blindspot-screener',
          primaryConcern: [
            signal?.badge,
            hasHkBank ? 'HK PI offshore account' : '',
            hasCertPdf ? 'Needs CE/FDA/UL cert check' : '',
          ]
            .filter(Boolean)
            .join(' | '),
          notes:
            'Requested free public registry / U.S. CPSC recall watchlist alert from /tools/importyeti-check.',
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setAlertSent(true);
      trackEvent('free_watchlist_alert_signup', { source: 'importyeti-check' });
    } catch {
      setAlertError('Could not save your alert right now. Please email support@sinodossier.com.');
    } finally {
      setAlertSubmitting(false);
    }
  };

  const toneStyle =
    signal?.tone === 'danger'
      ? 'border-rose-500/50 bg-rose-500/10'
      : signal?.tone === 'warning'
      ? 'border-amber-500/50 bg-amber-500/10'
      : signal?.tone === 'success'
      ? 'border-emerald-500/40 bg-emerald-500/10'
      : 'border-border bg-card';

  return (
    <div className="bg-background text-foreground">
      {/* HERO — Balanced 12-Col Layout */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] font-mono text-secondary-foreground mb-4">
                <Ship className="w-3.5 h-3.5 text-primary" />
                <span className="text-foreground font-semibold">
                  Free Companion for ImportYeti &amp; Alibaba Buyers
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-trend-green">100% Instant Local Screening</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-foreground tracking-[-0.025em] leading-[1.1]">
                Found a Supplier on ImportYeti or Alibaba?{' '}
                <span className="text-primary">Check What Shipping Manifests Can’t See.</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-secondary-foreground leading-relaxed max-w-2xl">
                ImportYeti is great for discovering U.S. sea-freight shippers—but bills of lading
                cannot tell you if the shipper is a freight forwarder, a 3-person trading shell with
                0 RMB paid-in capital, facing Chinese court auctions, or sending borrowed CE/FDA
                certificates. Paste the English supplier name, email, or domain below.
              </p>

              {/* SEARCH INPUT BOX */}
              <div className="mt-6">
            <div className="rounded-xl border border-ring/80 bg-card/95 p-2.5 shadow-xl space-y-2.5">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1 flex items-center">
                  <Search className="w-4 h-4 text-primary ml-3 shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Paste exact shipper name from ImportYeti, Alibaba, or Proforma Invoice..."
                    aria-label="Paste ImportYeti or Alibaba supplier name"
                    className="w-full h-11 px-3 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear supplier name"
                      className="p-1.5 mr-1 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => handleOrder('pilot-single', 'importyeti-hero-btn-299')}
                  className="h-10 px-4 rounded-lg bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer shrink-0 btn-primary-peach"
                >
                  Verify in China ($299)
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Optional Context Toggles */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-2 pt-2 border-t border-border/70 text-xs text-secondary-foreground">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasHkBank}
                    onChange={(e) => setHasHkBank(e.target.checked)}
                  />
                  <span>PI asks to wire to a Hong Kong / offshore bank account</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasCertPdf}
                    onChange={(e) => setHasCertPdf(e.target.checked)}
                  />
                  <span>Supplier sent CE / FDA / FCC / UL / UN38.3 PDF</span>
                </label>
              </div>

              {/* Sample Chips */}
              <div className="pt-2 border-t border-border/70 px-2 pb-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                <span>Try real patterns:</span>
                {SAMPLE_SHIPPERS.map((sample) => (
                  <button
                    key={sample.value}
                    type="button"
                    onClick={() => setQuery(sample.value)}
                    className="px-2 py-0.5 rounded bg-background border border-border hover:border-ring hover:text-foreground transition-colors cursor-pointer"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>

            {/* LIVE 3-PANEL DIAGNOSIS */}
            {trimmed.length >= 2 && signal && (
              <div className="mt-5 space-y-4">
                {/* 1. Naming & Structure Signal */}
                <div className={`rounded-xl border p-5 space-y-2.5 ${toneStyle}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded bg-background/80 border border-border font-mono text-[10.5px] font-semibold text-foreground">
                      {signal.badge}
                    </span>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      Matched signals: {signal.matchedKeywords.join(', ')}
                    </span>
                  </div>
                  <h2 className="text-base sm:text-lg font-semibold text-foreground">
                    {signal.headline}
                  </h2>
                  <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                    {signal.explanation}
                  </p>
                  {(hasHkBank || hasCertPdf) && (
                    <div className="pt-2 space-y-1.5 text-xs">
                      {hasHkBank && (
                        <div className="flex items-start gap-2 text-foreground">
                          <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                          <span>
                            <strong>Offshore PI Flag:</strong> Always verify Hong Kong ICRIS
                            directors share controlling equity with the mainland factory before
                            wiring your deposit.
                          </span>
                        </div>
                      )}
                      {hasCertPdf && (
                        <div className="flex items-start gap-2 text-foreground">
                          <FileBadge2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span>
                            <strong>Certificate Flag:</strong> Confirm the applicant on your CE/FDA/UL
                            PDF matches the contracting factory and authenticate the issuing lab’s
                            live CNAS ISO 17025 scope.
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                  <div className="pt-2 border-t border-border/60 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleOrder('pilot-single', 'importyeti-result-299')}
                      className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5 btn-primary-peach cursor-pointer"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Run Full China Registry &amp; PI Dossier ($299 · 48–72h)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOrder('cert-audit', 'importyeti-result-99')}
                      className="h-9 px-3.5 rounded-md border border-border bg-card hover:border-ring text-xs font-medium text-foreground inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileBadge2 className="w-3.5 h-3.5 text-primary" />
                      Audit Cert &amp; CNAS Lab ($99 · 24h)
                    </button>
                  </div>
                </div>

                {/* 2. Overseas Public Registry Collision */}
                <div className="rounded-xl border border-border bg-card p-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-foreground flex items-center gap-1.5">
                      <Globe2 className="w-4 h-4 text-trend-green" />
                      Overseas Regulatory Cross-Check ({CERT_REGISTRY_META.totalEntities.toLocaleString()}{' '}
                      Indexed Entities)
                    </span>
                    <span className="text-[11px] font-mono text-muted-foreground">
                      US openFDA · EU EUDAMED · BR ANVISA/ANATEL
                    </span>
                  </div>

                  {registryMatches.length > 0 ? (
                    <div className="space-y-2">
                      {registryMatches.map((rec, idx) => (
                        <div
                          key={`${rec.n}-${idx}`}
                          className="p-3 rounded-lg bg-background/80 border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-semibold text-foreground truncate">
                              {rec.n}
                            </div>
                            <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                              <span>{rec.c ? `${rec.c}, China` : 'China'}</span>
                              {rec.b.slice(0, 3).map((b, bi) => (
                                <span
                                  key={`${b[1]}-${b[2]}-${bi}`}
                                  className="px-1.5 py-0.5 rounded bg-card border border-border font-mono text-[10px] text-trend-green"
                                >
                                  {b[0]} {b[1]}: {b[2]}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {(() => {
                              const entitySlug = getRegistrySlugForRecord(rec);
                              return (
                                <a
                                  href={`/suppliers/${entitySlug}`}
                                  onClick={(e) => {
                                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                      e.preventDefault();
                                      navigate(`/suppliers/${entitySlug}` as RoutePath);
                                    }
                                  }}
                                  className="h-8 px-2.5 rounded border border-border bg-card hover:border-ring text-[11px] text-foreground inline-flex items-center"
                                >
                                  Inspect Snapshot
                                </a>
                              );
                            })()}
                            <button
                              type="button"
                              onClick={() => handleOrder('pilot-single', 'importyeti-match-299')}
                              className="h-8 px-2.5 rounded bg-primary text-primary-foreground text-[11px] font-medium cursor-pointer btn-primary-peach"
                            >
                              Verify ($299)
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-secondary-foreground leading-relaxed">
                      No direct US FDA / EU EUDAMED / BR ANATEL filing matched &ldquo;{trimmed}
                      &rdquo;. That is normal for general consumer goods, packaging, hardware, and
                      trading arms—which means domestic China SAMR/GSXT ownership penetration is the
                      only reliable way to verify the factory before wiring.
                    </p>
                  )}
                </div>

                {/* 3. CPSC Recall Collision */}
                {cpscMatches.length > 0 && (
                  <div className="rounded-xl border border-warning/45 bg-warning/5 p-5 space-y-2.5">
                    <div className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4 text-warning" />
                      U.S. CPSC China-Origin Recall Hits ({cpscMatches.length} of{' '}
                      {CPSC_RECALLS_META.indexedCount} recent recalls)
                    </div>
                    <div className="space-y-2">
                      {cpscMatches.map((r) => (
                        <div
                          key={r.id}
                          className="p-3 rounded-lg bg-background border border-border flex flex-col sm:flex-row sm:items-start justify-between gap-2"
                        >
                          <div className="space-y-1 text-xs">
                            <div className="font-mono text-[11px] text-warning">
                              CPSC #{r.id} · {r.d}
                            </div>
                            <div className="font-semibold text-foreground">{r.t}</div>
                            <div className="text-[11px] text-secondary-foreground">{r.h}</div>
                          </div>
                          <a
                            href={`/recalls/${r.id}`}
                            onClick={(e) => {
                              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                e.preventDefault();
                                navigate(`/recalls/${r.id}` as RoutePath);
                              }
                            }}
                            className="h-8 px-2.5 rounded border border-border bg-card hover:border-ring text-[11px] text-foreground inline-flex items-center gap-1 shrink-0"
                          >
                            Compliance Brief <ArrowRight className="w-3 h-3 text-primary" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
              </div>
            </div>

            {/* Right 5 cols: 4 Blind Spots Preview Card */}
            <aside className="lg:col-span-5 rounded-xl border border-border bg-card/95 p-5 space-y-3.5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-foreground">
                  4 Manifest Blind Spots Caught
                </span>
                <span className="text-[11px] font-mono text-warning font-medium">
                  PRE-WIRE CHECK
                </span>
              </div>
              <ul className="space-y-2.5 text-xs text-secondary-foreground">
                <li className="flex items-start gap-2">
                  <EyeOff className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Forwarders Listed as Shipper:</strong> LCL
                    consolidators routinely appear on U.S. Bills of Lading instead of the factory.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <EyeOff className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Structure B vs. C Equity:</strong> Only
                    China SAMR shareholder trees prove if a 4-staff export office owns the plant.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <EyeOff className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">HK Offshore PI Mismatch:</strong> Manifests
                    never check Hong Kong ICRIS directors against mainland factory owners.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <EyeOff className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Borrowed CE / FDA / UL PDFs:</strong> Verify
                    active CNAS ISO 17025 lab scope &amp; report serials in 24h ($99).
                  </span>
                </li>
              </ul>
              <div className="pt-2 border-t border-border flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleOrder('pilot-single', 'importyeti-aside-299')}
                  className="flex-1 h-8 px-3 rounded-md bg-primary text-primary-foreground text-[11px] font-semibold cursor-pointer btn-primary-peach"
                >
                  Full Dossier ($299)
                </button>
                <button
                  type="button"
                  onClick={() => handleOrder('cert-audit', 'importyeti-aside-99')}
                  className="flex-1 h-8 px-3 rounded-md border border-border bg-background hover:border-ring text-foreground text-[11px] font-medium cursor-pointer"
                >
                  Cert Audit ($99)
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* MAIN COMPARISON MATRIX + FREE WATCHLIST */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-12 space-y-12">
        {/* IMPORTYETI VS SINODOSSIER BLIND-SPOT TABLE */}
        <section className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                Use Both Together · Discovery + Pre-Wire Verification
              </div>
              <h2 className="mt-1 text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                What ImportYeti Shows vs. What SinoDossier Verifies Inside China
              </h2>
            </div>
            <a
              href="/guides/china-checkup-importyeti-vs-sinodossier"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  navigate('/guides/china-checkup-importyeti-vs-sinodossier');
                }
              }}
              className="text-xs font-medium text-primary hover:underline inline-flex items-center gap-1"
            >
              Read Full Comparison Guide
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-border text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="py-3 pr-4">Due-Diligence Dimension</th>
                  <th className="py-3 pr-4">ImportYeti (U.S. Sea Manifests)</th>
                  <th className="py-3">SinoDossier ($99 / $299 PDF Reports)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {BLIND_SPOT_ROWS.map((row) => (
                  <tr key={row.dimension}>
                    <td className="py-3.5 pr-4 font-medium text-foreground">{row.dimension}</td>
                    <td className="py-3.5 pr-4 text-secondary-foreground">
                      <span className="inline-flex items-start gap-1.5">
                        {row.importyetiOk ? (
                          <Eye className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        )}
                        <span>{row.importyeti}</span>
                      </span>
                    </td>
                    <td className="py-3.5 text-foreground">
                      <span className="inline-flex items-start gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                        <span>{row.sinodossier}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FREE PUBLIC WATCHLIST ALERT CAPTURE (100% FREE, CREEM-COMPLIANT) */}
        <section className="rounded-xl border border-ring/60 bg-card p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-secondary border border-border text-primary text-[11px] font-mono font-semibold">
              <Bell className="w-3.5 h-3.5" />
              FREE PUBLIC REGISTRY &amp; RECALL ALERT
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-foreground">
              Not Ready to Wire Yet? Get Free Public Recall &amp; Registry Alerts for This Supplier.
            </h2>
            <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
              We index {SITE_METRICS.totalEntitiesFormatted} public exporter records and U.S. CPSC
              China-origin recalls weekly. Leave your work email and we will notify you if public
              regulatory or recall flags appear—zero subscription fees, zero spam.
            </p>
          </div>

          <div className="lg:col-span-5">
            {alertSent ? (
              <div className="p-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-xs text-foreground space-y-1">
                <div className="font-semibold flex items-center gap-1.5 text-trend-green">
                  <CheckCircle2 className="w-4 h-4" />
                  Watchlist Alert Saved
                </div>
                <p className="text-secondary-foreground">
                  We recorded your free public recall/registry alert request for{' '}
                  <strong>{trimmed || 'your target supplier'}</strong>. Need an immediate pre-wire
                  audit? Order our 24h ($99) or 48–72h ($299) report anytime.
                </p>
              </div>
            ) : (
              <form onSubmit={handleWatchlistSubmit} className="space-y-2.5">
                <input
                  type="email"
                  required
                  value={alertEmail}
                  onChange={(e) => setAlertEmail(e.target.value)}
                  placeholder="your.name@company.com"
                  aria-label="Work email for free supplier watchlist alert"
                  className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring"
                />
                {alertError && <p className="text-xs text-rose-400">{alertError}</p>}
                <button
                  type="submit"
                  disabled={alertSubmitting}
                  className="w-full h-10 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer btn-primary-peach disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5" />
                  {alertSubmitting ? 'Saving Alert...' : 'Set Free Public Watchlist Alert'}
                </button>
                <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <Lock className="w-3 h-3 shrink-0" />
                  <span>Confidential · Never shared with factories or third parties.</span>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* CROSS-LINKS TO OTHER FREE TOOLS */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <a
            href="/labs"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/labs');
              }
            }}
            className="rounded-xl border border-border bg-card hover:border-ring p-5 space-y-1.5 transition-colors"
          >
            <div className="font-semibold text-foreground flex items-center justify-between">
              <span>CNAS &amp; Testing Lab Directory</span>
              <ArrowRight className="w-3.5 h-3.5 text-primary" />
            </div>
            <p className="text-secondary-foreground leading-relaxed">
              Check official verification portals and common forgery traps for SGS, TÜV, Intertek,
              CTI, EMTEK, LCS, BCTC, and EU Notified Bodies.
            </p>
          </a>
          <a
            href="/tools/cert-check"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/tools/cert-check');
              }
            }}
            className="rounded-xl border border-border bg-card hover:border-ring p-5 space-y-1.5 transition-colors"
          >
            <div className="font-semibold text-foreground flex items-center justify-between">
              <span>Free CE / FDA / 510(k) Cert Check</span>
              <ArrowRight className="w-3.5 h-3.5 text-primary" />
            </div>
            <p className="text-secondary-foreground leading-relaxed">
              Decode K-numbers, EUDAMED SRNs, FCC IDs, and score certificate red flags locally in
              your browser.
            </p>
          </a>
          <a
            href="/tools/uscc-decoder"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/tools/uscc-decoder');
              }
            }}
            className="rounded-xl border border-border bg-card hover:border-ring p-5 space-y-1.5 transition-colors"
          >
            <div className="font-semibold text-foreground flex items-center justify-between">
              <span>18-Digit China USCC Decoder</span>
              <ArrowRight className="w-3.5 h-3.5 text-primary" />
            </div>
            <p className="text-secondary-foreground leading-relaxed">
              Validate your supplier’s Chinese business license checksum (GB 32100-2015) and screen
              PI bank names.
            </p>
          </a>
        </section>
      </div>
    </div>
  );
};
