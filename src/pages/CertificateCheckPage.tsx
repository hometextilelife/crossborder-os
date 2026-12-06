import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileBadge2,
  FileSearch,
  Globe2,
  Scale,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CERT_RED_FLAGS,
  CERT_REGISTRY_META,
  CERT_STANDARDS,
  CPSC_RECALLS_META,
  detectIdentifier,
  getRegistrySlugForRecord,
  scoreCertificateRisk,
  searchCertRegistry,
  searchCpscRecalls,
  type CertStandardId,
} from '../data/certRegistry';
import { trackEvent } from '../utils/analytics';
import { EvidenceShowcase } from '../components/EvidenceShowcase';
import { VerificationMatrix } from '../components/VerificationMatrix';
import type { RoutePath } from '../components/Navbar';

interface CertificateCheckPageProps {
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (
    supplierName: string,
    plan?: 'cert-audit' | 'pilot-single' | 'shortlist-3' | 'annual-watch'
  ) => void;
}

const SAMPLE_QUERIES = [
  { label: 'FDA 510(k) K263868', value: 'K263868' },
  { label: 'FDA #3006787036', value: '3006787036' },
  { label: 'EUDAMED CN-MF-000022768', value: 'CN-MF-000022768' },
  { label: 'CNAS Lab L1234', value: 'CNAS L1234' },
  { label: 'CPSC Recall: Battery', value: 'battery' },
];

export const CertificateCheckPage: React.FC<CertificateCheckPageProps> = ({
  navigate,
  onVerifySupplier,
}) => {
  const [query, setQuery] = useState('');
  const [activeStandard, setActiveStandard] = useState<CertStandardId>('CE');
  const [selectedFlags, setSelectedFlags] = useState<string[]>([]);

  const trimmed = query.trim();
  const detection = useMemo(() => detectIdentifier(trimmed), [trimmed]);
  const matches = useMemo(() => searchCertRegistry(trimmed, 8), [trimmed]);
  const cpscMatches = useMemo(() => searchCpscRecalls(trimmed, 5), [trimmed]);
  const riskResult = useMemo(() => scoreCertificateRisk(selectedFlags), [selectedFlags]);

  const detectionKind = detection?.kind || 'keyword';
  useEffect(() => {
    if (trimmed.length < 3) return;
    const timer = window.setTimeout(() => {
      trackEvent('cert_check_search', {
        placement: 'cert-check-page',
        input_type: detectionKind,
        hit_count: matches.length,
        has_result: matches.length > 0,
      });
    }, 800);
    return () => window.clearTimeout(timer);
  }, [trimmed, detectionKind, matches.length]);

  const currentStandardObj =
    CERT_STANDARDS.find((s) => s.id === activeStandard) || CERT_STANDARDS[0];

  const visibleFlags = useMemo(
    () =>
      CERT_RED_FLAGS.filter(
        (f) => f.applicableTo === 'ALL' || f.applicableTo.includes(activeStandard)
      ),
    [activeStandard]
  );

  const toggleFlag = (id: string) => {
    setSelectedFlags((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const triggerOrder = (
    entityLabel: string,
    plan: 'cert-audit' | 'pilot-single',
    placement: string
  ) => {
    trackEvent('cert_check_cta_click', { plan, placement, standard: activeStandard });
    if (onVerifySupplier) {
      onVerifySupplier(entityLabel, plan);
    } else {
      navigate('/supplier-verification');
    }
  };

  return (
    <div className="bg-background text-foreground">
      {/* HERO — Balanced 12-Col Layout */}
      <section className="relative overflow-hidden border-b border-border bg-background">
        <div className="absolute inset-0 hero-grid-bg pointer-events-none" />
        <div className="relative max-w-[1120px] mx-auto px-4 sm:px-6 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 cols: Title + Live Search Box */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] font-mono text-secondary-foreground mb-4">
                <FileBadge2 className="w-3.5 h-3.5 text-primary" />
                <span className="text-foreground font-semibold">
                  Free Pre-Shipment &amp; Amazon FBA Tool
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-trend-green">
                  {CERT_REGISTRY_META.totalEntities.toLocaleString()} Entities ·{' '}
                  {CERT_REGISTRY_META.totalRegistrations.toLocaleString()} Filings
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-foreground tracking-[-0.025em] leading-[1.1]">
                China CE / FDA / FCC{' '}
                <span className="text-primary">Certificate Reality Check</span>
              </h1>

              <p className="mt-4 text-sm sm:text-base text-secondary-foreground leading-relaxed max-w-2xl">
                Don’t get your Amazon listing suspended or container detained over a Photoshopped CE,
                borrowed FDA number, or unaccredited Shenzhen lab PDF. Cross-check supplier names,
                domains/emails, FDA/EUDAMED numbers, 18-digit USCCs, and CNAS lab codes in
                seconds—then run a{' '}
                <strong className="text-foreground">24-hour $99 Lab &amp; Certificate Audit</strong>{' '}
                before you ship or wire.
              </p>

              {/* LIVE CROSS-REGISTRY SEARCH BOX */}
              <div className="mt-6">
            <div className="rounded-xl border border-ring/80 bg-card/95 p-2 shadow-xl">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1 flex items-center">
                  <Search className="w-4 h-4 text-primary ml-3 shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter supplier name, FDA #, EUDAMED SRN, CNAS Lxxxx, FCC ID, or 18-digit USCC..."
                    aria-label="Check China certificate or supplier registration"
                    className="w-full h-11 px-3 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear search"
                      className="p-1.5 mr-1 text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    triggerOrder(
                      trimmed || `${activeStandard} Certificate Audit Request`,
                      'cert-audit',
                      'cert-hero-primary-btn'
                    )
                  }
                  className="h-10 px-4 rounded-lg bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer shrink-0 btn-primary-peach"
                >
                  24h Cert Audit ($99)
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Quick Sample Chips */}
              <div className="mt-2 pt-2 border-t border-border/70 px-2 pb-1 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                <span>Try real lookup:</span>
                {SAMPLE_QUERIES.map((sample) => (
                  <button
                    key={sample.value}
                    type="button"
                    onClick={() => setQuery(sample.value)}
                    className="px-2 py-0.5 rounded bg-background border border-border hover:border-ring hover:text-foreground transition-colors cursor-pointer font-mono text-[10.5px]"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>

            {/* LIVE DETECTION & MATCH RESULTS */}
            {trimmed && detection && (
              <div className="mt-4 space-y-3">
                {/* Format Diagnostic Card */}
                <div
                  className={`p-4 rounded-lg border ${
                    detection.validFormat
                      ? 'bg-card border-ring/60'
                      : 'bg-rose-500/10 border-rose-500/50'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      {detection.validFormat ? (
                        <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0" />
                      ) : (
                        <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                      <span>{detection.label}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded bg-background border border-border font-mono text-[11px] text-primary">
                      {detection.normalized}
                    </span>
                  </div>
                  <p className="text-xs text-secondary-foreground leading-relaxed">
                    {detection.summary}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-1.5 leading-relaxed">
                    <strong className="text-foreground">Verification Next Step:</strong>{' '}
                    {detection.officialCheckTip}
                  </p>
                  {detection.officialPortalUrl && (
                    <div className="mt-2.5 pt-2.5 border-t border-border flex flex-wrap items-center gap-3 text-[11px]">
                      <a
                        href={detection.officialPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" />
                        {detection.officialPortalLabel || 'Open Official Government Portal'}
                      </a>
                      <a
                        href="https://ec.europa.eu/safety-gate-alerts/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-secondary-foreground hover:text-primary hover:underline"
                      >
                        <ExternalLink className="w-3 h-3" />
                        EU Safety Gate Recall Portal
                      </a>
                    </div>
                  )}
                </div>

                {/* Live U.S. CPSC China-Origin Recall Alerts */}
                {cpscMatches.length > 0 && (
                  <div className="dir-card p-4 border-warning/40 bg-warning/5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <ShieldAlert className="w-3.5 h-3.5 text-warning" />
                        U.S. CPSC Official China-Origin Recall Alerts ({cpscMatches.length} matched ·
                        2024–2026)
                      </span>
                      <a
                        href="https://www.cpsc.gov/Recalls"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-primary hover:underline inline-flex items-center gap-1"
                      >
                        CPSC Official Portal <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <div className="space-y-2">
                      {cpscMatches.map((r) => (
                        <div
                          key={r.id}
                          className="p-3 rounded-lg bg-background border border-border flex flex-col sm:flex-row sm:items-start justify-between gap-2.5"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-muted-foreground">
                              <span className="px-1.5 py-0.5 rounded bg-card border border-border text-warning font-semibold">
                                CPSC #{r.id}
                              </span>
                              <span>{r.d}</span>
                              {r.f && <span className="truncate">· {r.f}</span>}
                            </div>
                            <div className="text-xs font-semibold text-foreground leading-snug">
                              {r.t}
                            </div>
                            <p className="text-[11px] text-secondary-foreground leading-relaxed">
                              <strong className="text-foreground">Hazard:</strong> {r.h}
                            </p>
                          </div>
                          <a
                            href={r.u}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-8 px-3 rounded border border-border bg-card hover:border-ring text-[11px] font-medium text-foreground inline-flex items-center gap-1 shrink-0"
                          >
                            Official Notice
                            <ExternalLink className="w-3 h-3 text-primary" />
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Cross-Registry Entity Matches */}
                {matches.length > 0 ? (
                  <div className="dir-card p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-foreground flex items-center gap-1.5">
                        <Globe2 className="w-3.5 h-3.5 text-trend-green" />
                        Matched {matches.length} Official Public Filing
                        {matches.length > 1 ? 's' : ''} (US FDA · EU EUDAMED · BR ANVISA/ANATEL)
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        Always verify PI issuer matches registered holder
                      </span>
                    </div>

                    <div className="space-y-2">
                      {matches.map((rec, idx) => (
                        <div
                          key={`${rec.n}-${idx}`}
                          className="p-3 rounded-lg bg-background/80 border border-border hover:border-ring flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="text-xs sm:text-sm font-semibold text-foreground truncate">
                              {rec.n}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                              <span>{rec.c ? `${rec.c}, China` : 'China'}</span>
                              <span>·</span>
                              <span className="capitalize">{rec.pt.replace('_', ' ')}</span>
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
                                    trackEvent('cert_check_profile_click', {
                                      supplier_slug: entitySlug,
                                      placement: 'cert-check-page',
                                    });
                                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                                      e.preventDefault();
                                      navigate(`/suppliers/${entitySlug}` as RoutePath);
                                    }
                                  }}
                                  className="h-8 px-2.5 rounded border border-border bg-card hover:border-ring text-[11px] text-foreground inline-flex items-center cursor-pointer"
                                >
                                  Public File
                                </a>
                              );
                            })()}
                            <button
                              type="button"
                              onClick={() =>
                                triggerOrder(rec.n, 'cert-audit', 'cert-match-99-btn')
                              }
                              className="h-8 px-2.5 rounded bg-primary text-primary-foreground text-[11px] font-medium cursor-pointer btn-primary-peach"
                            >
                              Verify Cert ($99)
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                triggerOrder(rec.n, 'pilot-single', 'cert-match-299-btn')
                              }
                              className="h-8 px-2.5 rounded border border-emerald-500/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-[11px] font-medium text-foreground cursor-pointer"
                            >
                              Full Dossier ($299)
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="dir-card p-4 border-warning/40 bg-warning/5 space-y-2.5">
                    <div className="text-xs sm:text-sm font-semibold text-foreground flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4 text-warning shrink-0" />
                      No Public US FDA / EU EUDAMED / BR Filing Matched for &ldquo;{trimmed}&rdquo;
                    </div>
                    <p className="text-xs text-secondary-foreground leading-relaxed">
                      Most CE, FCC, UL/ETL, RoHS, and UN38.3 test reports are issued by domestic
                      Chinese labs and do <strong>not</strong> appear in US FDA or EU EUDAMED
                      databases. To confirm whether the PDF your supplier sent is genuine—not
                      Photoshopped or from an unaccredited lab—we verify the lab’s active{' '}
                      <strong className="text-foreground">CNAS/CMA accreditation scope</strong>,
                      authenticate the report serial number directly with the lab, and cross-check
                      Chinese SAMR factory ownership.
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          triggerOrder(trimmed, 'cert-audit', 'cert-unmatched-99-btn')
                        }
                        className="h-8 px-3.5 rounded-md bg-primary text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Run 24h Certificate &amp; CNAS Lab Audit ($99)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          triggerOrder(trimmed, 'pilot-single', 'cert-unmatched-299-btn')
                        }
                        className="h-8 px-3.5 rounded-md border border-border bg-card hover:border-ring text-xs font-medium text-foreground inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        Full Factory + PI + Cert Dossier ($299)
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
              </div>
            </div>

            {/* Right 5 cols: 5-Source Live Coverage & Audited Standards Panel */}
            <aside className="lg:col-span-5 rounded-xl border border-border bg-card/95 p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-foreground">
                  Live Official Registry Index
                </span>
                <span className="text-[11px] font-mono text-trend-green">
                  Synced {CERT_REGISTRY_META.generatedAt}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-lg bg-background/80 border border-border">
                  <div className="font-mono text-base font-bold text-foreground">
                    {(CERT_REGISTRY_META.bodies.FDA || 0).toLocaleString()}
                  </div>
                  <div className="text-[11px] text-muted-foreground">US openFDA Reg</div>
                </div>
                <div className="p-3 rounded-lg bg-background/80 border border-border">
                  <div className="font-mono text-base font-bold text-trend-green">
                    {(CERT_REGISTRY_META.bodies.FDA_510K || 0).toLocaleString()}
                  </div>
                  <div className="text-[11px] text-muted-foreground">US FDA 510(k)</div>
                </div>
                <div className="p-3 rounded-lg bg-background/80 border border-border">
                  <div className="font-mono text-base font-bold text-foreground">
                    {(CERT_REGISTRY_META.bodies.EUDAMED || 0).toLocaleString()}
                  </div>
                  <div className="text-[11px] text-muted-foreground">EU EUDAMED SRNs</div>
                </div>
                <div className="p-3 rounded-lg bg-background/80 border border-border">
                  <div className="font-mono text-base font-bold text-warning">
                    {CPSC_RECALLS_META.indexedCount.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-muted-foreground">US CPSC CN Recalls</div>
                </div>
              </div>

              <div className="pt-2 border-t border-border space-y-2 text-[11px]">
                <div className="font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Audited Standards (24h · $99)
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    'CE / NANDO',
                    'EU GPSR',
                    'UKCA / BS 1363',
                    'AU RCM / EESS',
                    'BR ANVISA / ANATEL',
                    'CNAS ISO 17025',
                    'FDA / 510(k)',
                    'FCC',
                    'UL / ETL',
                    'CPC / ASTM F963',
                    'UN38.3',
                    'RoHS / REACH',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-sm bg-background border border-border text-secondary-foreground font-mono text-[10.5px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href="/labs"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate('/labs');
                      }
                    }}
                    className="text-primary hover:underline font-medium inline-flex items-center gap-1"
                  >
                    24 CNAS / EU Lab Guides →
                  </a>
                  <a
                    href="/recalls"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate('/recalls');
                      }
                    }}
                    className="text-secondary-foreground hover:text-primary hover:underline font-medium inline-flex items-center gap-1"
                  >
                    300 U.S. + 150 EU Recalls →
                  </a>
                  <a
                    href="/guides/verify-eu-ce-nando-gpsr-china-supplier"
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        navigate('/guides/verify-eu-ce-nando-gpsr-china-supplier');
                      }
                    }}
                    className="text-secondary-foreground hover:text-primary hover:underline font-medium inline-flex items-center gap-1"
                  >
                    EU CE / NANDO Guide →
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 py-12 space-y-14">
        {/* INTERACTIVE FAKE CERTIFICATE & AMAZON DELISTING RED-FLAG SCREENER */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
                Interactive Pre-Shipment Screener · 100% Local Browser Check
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
                Spot Fake Chinese Test Reports Before Amazon or Customs Flags You
              </h2>
              <p className="text-sm text-secondary-foreground mt-1">
                Select the compliance standard your Chinese supplier sent, then check any warning
                signs you see on their PDF or Proforma Invoice.
              </p>
            </div>

            {/* Standard Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {CERT_STANDARDS.map((std) => (
                <button
                  key={std.id}
                  type="button"
                  onClick={() => setActiveStandard(std.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                    activeStandard === std.id
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card text-secondary-foreground border-border hover:border-ring hover:text-foreground'
                  }`}
                >
                  {std.name}
                </button>
              ))}
            </div>

            {/* Active Standard Brief */}
            <div className="dir-card p-4 bg-card/90 space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-foreground text-sm">
                  {currentStandardObj.name}
                </span>
                <span className="px-2 py-0.5 rounded bg-secondary border border-border text-[11px] text-secondary-foreground">
                  Market: {currentStandardObj.markets}
                </span>
              </div>
              <div className="text-rose-600 dark:text-rose-400">
                <strong>Suspension / Seizure Risk:</strong> {currentStandardObj.amazonRisk}
              </div>
              <div className="text-secondary-foreground leading-relaxed">
                <strong className="text-foreground">Most Common Chinese Supplier Scam:</strong>{' '}
                {currentStandardObj.commonScam}
              </div>
            </div>

            {/* Red-Flag Checklist */}
            <div className="space-y-2.5">
              {visibleFlags.map((flag) => {
                const checked = selectedFlags.includes(flag.id);
                return (
                  <label
                    key={flag.id}
                    className={`block p-3.5 rounded-lg border transition-colors cursor-pointer ${
                      checked
                        ? 'bg-rose-500/10 border-rose-500/50'
                        : 'bg-card border-border hover:border-ring'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleFlag(flag.id)}
                        className="mt-1 shrink-0"
                      />
                      <div className="space-y-1">
                        <div className="text-xs sm:text-sm font-medium text-foreground">
                          {flag.label}
                        </div>
                        <p className="text-[11.5px] text-secondary-foreground leading-relaxed">
                          {flag.explanation}
                        </p>
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: LIVE RISK VERDICT & $99 / $299 CONVERSION CARD */}
          <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
            <div className="dir-card p-6 border-ring space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  Compliance Risk Score
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded font-mono text-xs font-semibold ${
                    riskResult.level === 'PENDING'
                      ? 'bg-secondary text-muted-foreground border border-border'
                      : riskResult.level === 'CRITICAL'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : riskResult.level === 'ELEVATED'
                      ? 'bg-warning/20 text-warning border border-warning/40'
                      : 'bg-emerald-500/15 text-trend-green border border-emerald-500/40'
                  }`}
                >
                  {riskResult.score === null
                    ? 'AWAITING INPUT'
                    : `${riskResult.level} · ${riskResult.score}/100`}
                </span>
              </div>

              {/* Risk Meter Bar */}
              <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    riskResult.level === 'PENDING'
                      ? 'bg-muted-foreground/30'
                      : riskResult.level === 'CRITICAL'
                      ? 'bg-rose-500'
                      : riskResult.level === 'ELEVATED'
                      ? 'bg-warning'
                      : 'bg-trend-green'
                  }`}
                  style={{ width: `${riskResult.score === null ? 0 : Math.max(8, riskResult.score)}%` }}
                />
              </div>

              <h3 className="text-base font-semibold text-foreground leading-snug">
                {riskResult.verdict}
              </h3>

              <p className="text-xs text-secondary-foreground leading-relaxed">
                One Amazon compliance suspension or EU customs hold routinely costs{' '}
                <strong className="text-foreground">$15,000–$80,000</strong> in stranded inventory
                and lost BSR. Before you approve production or wire your deposit, let our bilingual
                compliance desk authenticate the lab scope, certificate serial, and parent factory
                directly in Chinese official systems.
              </p>

              {/* Entry Offer: $99 24h Certificate & CNAS Lab Audit */}
              <div className="p-4 rounded-lg bg-background/90 border border-primary/50 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-primary flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> Fastest Entry Check · 24h Turnaround
                  </span>
                  <span className="font-mono text-sm font-bold text-foreground">$99</span>
                </div>
                <div className="text-xs font-semibold text-foreground">
                  Certificate Authenticity &amp; CNAS Lab Audit
                </div>
                <ul className="space-y-1.5 text-[11.5px] text-secondary-foreground">
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      Verify issuing lab’s active <strong>CNAS / CMA / ISO 17025</strong> scope for
                      your exact standard
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      Direct lab/registry report-number authenticity check (CE / FDA / FCC / UL /
                      UN38.3)
                    </span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-trend-green shrink-0 mt-0.5" />
                    <span>
                      Cross-check certificate holder name vs. Chinese SAMR supplier &amp; PI entity
                    </span>
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={() =>
                    triggerOrder(
                      trimmed || `${activeStandard} Certificate Audit`,
                      'cert-audit',
                      'cert-screener-99-cta'
                    )
                  }
                  className="w-full h-9 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer btn-primary-peach"
                >
                  Order 24h Certificate Audit ($99)
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Full Dossier Upsell */}
              <div className="p-3.5 rounded-lg bg-card border border-border space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">
                    Need Factory Penetration + PI Bank + Certs?
                  </span>
                  <span className="font-mono font-bold text-trend-green">$299</span>
                </div>
                <p className="text-[11px] text-secondary-foreground leading-relaxed">
                  Our flagship 48–72h Verification Dossier includes certificate screening PLUS
                  parent-plant equity penetration, HK bank beneficiary alignment, 3-year court
                  records, and 2–3 backup factories.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    triggerOrder(
                      trimmed || `${activeStandard} Supplier Full Dossier`,
                      'pilot-single',
                      'cert-screener-299-cta'
                    )
                  }
                  className="w-full h-8 rounded-md border border-border bg-background hover:border-ring text-xs font-medium text-foreground inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  Upgrade to Full Pre-Wire Dossier ($299)
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-muted-foreground pt-1 border-t border-border">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-primary" /> 100% Refund if Untraceable
                </span>
                <span className="inline-flex items-center gap-1">
                  <Scale className="w-3.5 h-3.5 text-trend-green" /> 100% Buyer-Funded
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* REDACTED $99 CERTIFICATE AUDIT SAMPLE & PRIMARY-SOURCE COMPARISON MATRIX */}
        <EvidenceShowcase navigate={navigate} defaultCase="cert" />

        <VerificationMatrix
          onSelectPlan={(selectedPlan, placement) =>
            triggerOrder(
              trimmed || `${activeStandard} Verification Request`,
              selectedPlan === 'cert-audit' ? 'cert-audit' : 'pilot-single',
              placement
            )
          }
        />

        {/* WHY CROSS-CHECK CHINESE OFFICIAL SYSTEMS (TRUST & MOAT SECTION) */}
        <section className="dir-card p-6 sm:p-8 space-y-5">
          <div className="max-w-2xl">
            <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
              Why AI Chatbots &amp; Marketplace Badges Miss Fake PDFs
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
              The 5 Official Databases We Cross-Reference Behind Every Certificate Audit
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-lg bg-background/80 border border-border space-y-1.5">
              <div className="font-semibold text-foreground flex items-center gap-1.5">
                <FileSearch className="w-4 h-4 text-primary" />
                1. CNAS / CMA &amp; CNCA (China)
              </div>
              <p className="text-secondary-foreground leading-relaxed">
                Confirms the testing laboratory actually holds active ISO 17025 / CNAS accreditation
                for the exact EN/UL/IEC/UN38.3 standard on your PDF—not an expired or unrelated
                scope.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-background/80 border border-border space-y-1.5">
              <div className="font-semibold text-foreground flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-trend-green" />
                2. SAMR / GSXT &amp; HK CR
              </div>
              <p className="text-secondary-foreground leading-relaxed">
                Traces whether the applicant on the test report matches your Proforma Invoice issuer
                or shares verifiable controlling shareholders with the contracting export arm.
              </p>
            </div>
            <div className="p-4 rounded-lg bg-background/80 border border-border space-y-1.5">
              <div className="font-semibold text-foreground flex items-center gap-1.5">
                <Globe2 className="w-4 h-4 text-info" />
                3. OpenFDA · FCC EAS · EUDAMED · NANDO
              </div>
              <p className="text-secondary-foreground leading-relaxed">
                Cross-verifies overseas establishment registrations, FCC Grantee codes, EU Notified
                Body 4-digit designations, and EU GPSR traceability against domestic Chinese records.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
