import React, { useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ExternalLink,
  FileSearch,
  Lock,
  Mail,
  MessageSquare,
  Scale,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SITE_METRICS, SITE_PRICING } from '../config/metrics';
import { HAS_PUBLIC_OPERATOR_ENTITY, OPERATOR_IDENTITY } from '../config/identity';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface AboutPageProps {
  navigate: (path: RoutePath) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  const [inquiryType, setInquiryType] = useState<'enterprise' | 'correction' | 'buyer_partner'>('enterprise');
  const [entityName, setEntityName] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [submitError, setSubmitError] = useState('');

  const charter = [
    {
      title: '1. 100% Buyer-Funded Independence',
      desc: 'SinoDossier never accepts factory commissions, supplier listing fees, sourcing kickbacks, or paid verification badges. Our only clients are overseas buyers seeking objective risk intelligence.',
    },
    {
      title: '2. Primary Chinese Sources, Never AI Guesswork',
      desc: 'Every verification dossier is generated automatically from indexed official corporate registries, equity linkage rules, and 5-source regulatory snapshots—backed by SHA-256 integrity hashes and printable PDF output.',
    },
    {
      title: '3. Strict Fact vs. Inference Separation',
      desc: 'We separate verifiable public registry records from analytical risk inferences, assign explicit confidence levels, and never label an entity a "fake factory" without primary documentary proof.',
    },
    {
      title: '4. Fixed-Scope Billing & 100% Refund Guarantee',
      desc: 'Every $99 China Certificate & CNAS Lab Verification Report (instant automated delivery) and $299 China Supplier Registry & PI Verification Dossier (instant automated delivery) has fixed inputs, fixed deliverables, and a 100% full refund guarantee if the target is untraceable or delivery misses SLA.',
    },
    {
      title: '5. Clear B2B Commercial Scope Boundaries',
      desc: 'SinoDossier publishes standardized B2B corporate registry PDF reports strictly for commercial supplier due diligence—never consumer background checks, people-search, lead lists, legal counsel, or physical on-site QC.',
    },
    {
      title: '6. Open Supplier Right-of-Correction',
      desc: `Both our ${SITE_METRICS.totalEntitiesFormatted}-entity cross-border compliance index (${SITE_METRICS.publishedProfilesFormatted} published public profiles) and private verification dossiers maintain a dedicated right-of-correction channel so suppliers can submit official updates at any time.`,
    },
  ];

  const dataLayers = [
    {
      label: 'Public Export & Certificate Compliance Layer (Free Tools · Snapshot Only)',
      detail: `${SITE_METRICS.totalEntitiesFormatted} public exporter records indexed and ${SITE_METRICS.totalFilingsFormatted} official registration/clearance filings merged from US openFDA (Reg + 510(k)), EU EUDAMED, and Brazil ANVISA & ANATEL open portals (${SITE_METRICS.publishedProfilesFormatted} published public profiles; synced ${SITE_METRICS.lastRegistrySyncDate}).`,
    },
    {
      label: `China Certificate & CNAS Lab Verification Report (${SITE_PRICING.certAuditLabel} · Instant Digital Delivery)`,
      detail:
        'China CNAS/CMA laboratory accreditation scope (Lxxxx standard annex check), direct lab portal & Mandarin anti-Photoshop report serial verification, US/EU registry cross-check, and SAMR holder alignment.',
    },
    {
      label: `China Supplier Registry & PI Verification Dossier (${SITE_PRICING.fullDossierLabel} · Instant Digital Delivery)`,
      detail:
        'SAMR/GSXT paid-in capital, headcount, statutory scope, Structure A/B/C parent-plant penetration, Hong Kong ICRIS offshore PI beneficiary checks, 3-year ZXGKW/Wenshu court screening, judicial asset auctions, tax arrears checks, and ongoing compliance alerts.',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!entityName.trim() || !contactEmail.trim()) return;
    setSubmitting(true);
    setSubmitError('');
    const endpoint = SITE_CONFIG.verificationEndpoint || '/api/inquiry';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          type: inquiryType,
          entityName: entityName.trim(),
          referenceUrl: referenceUrl.trim(),
          email: contactEmail.trim(),
          notes: notes.trim(),
          source: 'about-page',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit inquiry. Please email us directly.');
      }
      if (data.referenceId) {
        setReferenceId(String(data.referenceId));
      }
      trackEvent('about_inquiry_submit', {
        inquiry_type: inquiryType,
        entity_name: entityName.trim(),
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Network error submitting inquiry. Please send directly via email.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const targetEmail =
    inquiryType === 'correction' ? SITE_CONFIG.correctionEmail : SITE_CONFIG.contactEmail;

  const mailtoHref = `mailto:${targetEmail}?subject=${encodeURIComponent(
    `[SinoDossier ${
      inquiryType === 'correction'
        ? 'Supplier Record Correction'
        : inquiryType === 'buyer_partner'
        ? 'Buyer-Side Partner Referral'
        : 'Due-Diligence Inquiry'
    }] ${entityName}`
  )}&body=${encodeURIComponent(
    `Inquiry Type: ${inquiryType}\nCompany / Supplier Name: ${entityName}\nReference URL / Record Link: ${referenceUrl}\nContact Email: ${contactEmail}\nDetails:\n${notes}`
  )}`;

  return (
    <div className="max-w-[1088px] mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Hero / About Header */}
      <section className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-sm mb-4">
          <ShieldCheck className="w-3.5 h-3.5 text-trend-green" />
          About SinoDossier · Independent Due-Diligence Methodology
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          100% Buyer-Funded China Supplier Due Diligence.{' '}
          <span className="text-primary">Built to Beat AI Guesswork.</span>
        </h1>
        <p className="text-base text-secondary-foreground leading-relaxed">
          <strong>SinoDossier</strong> is an independent publisher of standardized B2B China
          supplier and certificate verification PDF reports built for overseas DTC brands, Amazon
          FBA sellers, and SMB importers wiring <strong>$10,000–$200,000+</strong> deposits to
          Chinese suppliers. We bridge the Chinese language and registry gap using primary
          documentary evidence—without taking factory commissions or trading-agent markups.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            onClick={() => navigate('/supplier-verification')}
            className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-opacity cursor-pointer btn-primary-peach"
          >
            <FileSearch className="w-3.5 h-3.5" />
            Order Cert Report ($99) or Registry Dossier ($299)
          </button>
          <a
            href="/suppliers"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                e.preventDefault();
                navigate('/suppliers');
              }
            }}
            className="h-9 px-4 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Building2 className="w-3.5 h-3.5 text-primary" />
            Browse {SITE_METRICS.publishedProfilesFormatted} Exporter Records
          </a>
          <button
            onClick={() => navigate('/tools/supplier-risk-check')}
            className="h-9 px-4 rounded-md border border-border bg-card hover:bg-accent hover:border-ring text-foreground text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ClipboardCheck className="w-3.5 h-3.5 text-trend-green" />
            Run Free 60s Risk Check
          </button>
        </div>
      </section>

      {/* 6-Pillar Due Diligence & Independence Charter */}
      <section>
        <div className="flex items-center gap-2 mb-5">
          <BadgeCheck className="w-5 h-5 text-verified-gold" />
          <h2 className="text-xl font-semibold text-foreground">
            Our 6-Pillar Independence &amp; Evidence Charter
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {charter.map((item) => (
            <div key={item.title} className="dir-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-[13px] text-secondary-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Three Data & Verification Layers */}
      <section className="dir-card p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="text-xs font-medium text-primary mb-1">
              How SinoDossier Combines Open Data &amp; Automated Verification Rules
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              Three-Layer Verification Architecture
            </h2>
          </div>
          <button
            onClick={() => navigate('/supplier-verification')}
            className="text-xs text-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            Inspect Redacted Sample Dossier <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dataLayers.map((layer) => (
            <div
              key={layer.label}
              className="rounded-lg border border-border bg-background/70 p-4 space-y-2"
            >
              <div className="text-sm font-semibold text-foreground">{layer.label}</div>
              <p className="text-sm text-secondary-foreground leading-relaxed">{layer.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Automated Verification Engine & Data Pipeline (Accountability & SLA) */}
      <section className="dir-card p-6 sm:p-8 space-y-5">
        <div>
          <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
            Accountability &amp; Review Chain
          </div>
          <h2 className="text-xl font-semibold text-foreground">
            How Every Dossier Is Researched, QA-Reviewed &amp; Governed
          </h2>
          <p className="text-sm text-secondary-foreground mt-1 max-w-2xl leading-relaxed">
            Our automated compliance data platform indexes mainland China’s core export manufacturing
            corridors—Pearl River Delta (Shenzhen, Dongguan, Guangzhou, Foshan) and Yangtze River
            Delta (Ningbo, Yongkang, Yiwu, Suzhou, Hangzhou).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm">
          <div className="rounded-lg border border-border bg-background/70 p-4 space-y-1.5">
            <div className="text-[11px] font-mono text-primary">01 · PRIMARY EXTRACTION</div>
            <div className="font-semibold text-foreground">Official CN &amp; Global Registries</div>
            <p className="text-xs sm:text-[13px] text-secondary-foreground leading-relaxed">
              Extracts primary SAMR/GSXT filings, shareholder trees, CNIPA patents, and 3-year court
              enforcement records with exact UTC timestamps.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-background/70 p-4 space-y-1.5">
            <div className="text-[11px] font-mono text-trend-green">02 · REVIEWED BY</div>
            <div className="font-semibold text-foreground">Bilingual Fact/Inference QA</div>
            <p className="text-xs sm:text-[13px] text-secondary-foreground leading-relaxed">
              Audits every statement to enforce strict Fact vs. Inference separation, PI beneficiary
              alignment, and confidence ratings before sign-off.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-background/70 p-4 space-y-1.5">
            <div className="text-[11px] font-mono text-info">03 · DELIVERED &amp; PURGED</div>
            <div className="font-semibold text-foreground">48–72h + 30-Day Deletion</div>
            <p className="text-xs sm:text-[13px] text-secondary-foreground leading-relaxed">
              3-file Evidence Pack delivered via private link; client PIs and quotes are auto-purged
              30 days post-delivery (Mutual NDA available).
            </p>
          </div>
          <div className="rounded-lg border border-border bg-background/70 p-4 space-y-1.5">
            <div className="text-[11px] font-mono text-warning">04 · DISPUTE SLA</div>
            <div className="font-semibold text-foreground">48-Hour Correction Review</div>
            <p className="text-xs sm:text-[13px] text-secondary-foreground leading-relaxed">
              Any supplier submitting updated official registry proof to{' '}
              <span className="font-mono text-foreground">{SITE_CONFIG.correctionEmail}</span>{' '}
              receives formal review within 48 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* How to Verify SinoDossier Before Sending Any PI or Payment */}
      <section id="verify-us" className="dir-card p-6 sm:p-8 space-y-5 border-ring/60">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-medium text-trend-green uppercase tracking-wider mb-1">
              Buyer Trust Protocol · Verify Us First
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              How to Verify SinoDossier Before Sharing Commercial Files
            </h2>
          </div>
          <a
            href={OPERATOR_IDENTITY.standardNdaPdfPath}
            download
            className="h-9 px-4 rounded-md border border-border bg-background hover:border-ring text-foreground text-xs font-medium inline-flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-primary" />
            Download Standard Mutual NDA (PDF)
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="rounded-lg border border-border bg-background/70 p-4 space-y-2">
            <div className="font-mono text-[11px] text-primary uppercase">
              01 · Operator Identity &amp; NDA
            </div>
            <div className="space-y-1 text-secondary-foreground leading-relaxed">
              <div className="text-foreground font-semibold">
                {OPERATOR_IDENTITY.legalEntityName}
              </div>
              <div>Operating Address: {OPERATOR_IDENTITY.registeredAddress}</div>
              {OPERATOR_IDENTITY.registrationNumber && (
                <div className="font-mono text-[11px]">
                  Reg #: {OPERATOR_IDENTITY.registrationNumber}
                </div>
              )}
              <div>Governing Law: {OPERATOR_IDENTITY.governingLaw}</div>
              <div>
                Support:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-foreground underline hover:text-primary font-mono"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
              {HAS_PUBLIC_OPERATOR_ENTITY && OPERATOR_IDENTITY.founderName && (
                <div className="pt-1">
                  Lead:{' '}
                  {OPERATOR_IDENTITY.founderLinkedIn ? (
                    <a
                      href={OPERATOR_IDENTITY.founderLinkedIn}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline inline-flex items-center gap-1"
                    >
                      {OPERATOR_IDENTITY.founderName}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-foreground">{OPERATOR_IDENTITY.founderName}</span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-background/70 p-4 space-y-2">
            <div className="font-mono text-[11px] text-trend-green uppercase">
              02 · Clear Order Intake &amp; Refund Guarantee
            </div>
            <p className="text-secondary-foreground leading-relaxed">
              Purchase either fixed-scope one-time PDF report via Waffo Pancake (Merchant of Record), then
              submit your target supplier or certificate at{' '}
              <a
                href="/order-intake"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    navigate('/order-intake');
                  }
                }}
                className="text-foreground underline hover:text-primary"
              >
                /order-intake
              </a>
              . Untraceable entities or missed business-hour SLAs receive a 100% full refund.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-background/70 p-4 space-y-2">
            <div className="font-mono text-[11px] text-info uppercase">
              03 · Verifiable Primary-Source Samples
            </div>
            <p className="text-secondary-foreground leading-relaxed">
              Inspect our{' '}
              <a
                href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                download
                className="text-foreground underline hover:text-primary"
              >
                Redacted Sample Dossier PDF
              </a>{' '}
              featuring embedded official portal captures, source URLs, UTC capture timestamps, and
              SHA-256 exhibit hashes you can independently audit.
            </p>
            {OPERATOR_IDENTITY.whatsappUrl && (
              <div className="pt-2 flex flex-wrap gap-2">
                <a
                  href={OPERATOR_IDENTITY.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-7 px-2.5 rounded border border-border bg-card text-foreground text-[11px] font-medium inline-flex items-center gap-1"
                >
                  <MessageSquare className="w-3 h-3 text-trend-green" /> Support Desk
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Enterprise Inquiry / Supplier Right-of-Correction Channel */}
      <section id="contact" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            <Scale className="w-3.5 h-3.5" /> Direct Desk &amp; Record Corrections
          </div>
          <h2 className="text-2xl font-semibold text-foreground tracking-tight">
            Order Support or Supplier Public Record Updates
          </h2>
          <p className="text-sm text-secondary-foreground leading-relaxed">
            Have a question about an existing PDF report order, need an optional pre-order
            traceability check, or want to submit an official correction to a public directory
            record? Reach our support desk directly at{' '}
            <span className="font-mono text-foreground">{SITE_CONFIG.contactEmail}</span>.
          </p>

          <div className="dir-card p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-secondary-foreground">Order Support &amp; Compliance Desk</span>
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-medium text-foreground hover:text-primary underline"
              >
                {SITE_CONFIG.contactEmail}
              </a>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-2.5">
              <span className="text-secondary-foreground">Supplier Record Corrections</span>
              <a
                href={`mailto:${SITE_CONFIG.correctionEmail}`}
                className="font-medium text-foreground hover:text-primary underline"
              >
                {SITE_CONFIG.correctionEmail}
              </a>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-2.5">
              <span className="text-secondary-foreground">Confidentiality Policy</span>
              <span className="font-medium text-trend-green inline-flex items-center gap-1">
                <Lock className="w-3 h-3" /> Buyer Identity Never Disclosed
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
            <button
              onClick={() => navigate('/disclosure')}
              className="inline-flex items-center gap-1 hover:text-foreground underline cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> Independence, Disclosure &amp; Privacy Policy
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 dir-card p-6">
          <div className="inline-flex flex-wrap p-1 rounded-md bg-background border border-border gap-1 mb-5">
            <button
              type="button"
              onClick={() => setInquiryType('enterprise')}
              className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
                inquiryType === 'enterprise'
                  ? 'bg-accent text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Buyer Order / Pre-Order Inquiry
            </button>
            <button
              type="button"
              onClick={() => setInquiryType('correction')}
              className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
                inquiryType === 'correction'
                  ? 'bg-accent text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Supplier Record Correction
            </button>
            <button
              type="button"
              onClick={() => setInquiryType('buyer_partner')}
              className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
                inquiryType === 'buyer_partner'
                  ? 'bg-accent text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Buyer-Side Partner (QC / Legal / Freight)
            </button>
          </div>
          {inquiryType === 'buyer_partner' && (
            <div className="mb-4 p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/5 text-xs text-secondary-foreground leading-relaxed">
              <strong className="text-foreground">Buyer-Side Ecosystem Only (Zero Factory Commissions):</strong>{' '}
              We welcome referral collaborations with independent on-site QC/PSI inspectors,
              freight forwarders, customs brokers, and cross-border trade attorneys serving buyers.
              We strictly decline all supplier sponsorships or factory referral commissions.
            </div>
          )}

          {submitted ? (
            <div className="rounded-lg bg-background border border-border p-6 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-trend-green mx-auto" />
              <div className="text-base font-semibold text-foreground">
                Message Logged — Thank You
              </div>
              {referenceId && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-card border border-border font-mono text-xs text-primary">
                  Reference ID: {referenceId}
                </div>
              )}
              <p className="text-xs text-secondary-foreground max-w-md mx-auto">
                Our platform support team handles technical questions and supplier record corrections
                within 1–2 business days. Use the button below to also send a direct email copy.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <a
                  href={mailtoHref}
                  className="h-8 px-3.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 btn-primary-peach"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send Direct Copy to {targetEmail}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setEntityName('');
                    setReferenceUrl('');
                    setNotes('');
                  }}
                  className="h-8 px-3 rounded-md border border-border bg-card hover:border-ring text-xs text-foreground cursor-pointer"
                >
                  Send Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError && (
                <div className="p-3 rounded-md border border-rose-500/40 bg-rose-500/10 text-xs text-rose-300 flex items-start justify-between gap-3">
                  <span>{submitError}</span>
                  <a href={mailtoHref} className="underline font-medium shrink-0 text-foreground">
                    Email directly
                  </a>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-secondary-foreground mb-1.5">
                    {inquiryType === 'correction'
                      ? 'Registered Entity Name (EN / CN) *'
                      : 'Company / Brand Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={entityName}
                    onChange={(e) => setEntityName(e.target.value)}
                    placeholder={
                      inquiryType === 'correction'
                        ? 'e.g. Shenzhen Example Tech Co., Ltd.'
                        : 'e.g. Acme Consumer Goods LLC'
                    }
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-ring"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary-foreground mb-1.5">
                    {inquiryType === 'correction'
                      ? 'SinoDossier Page URL or Official Registry Link'
                      : 'Company Website / Store URL'}
                  </label>
                  <input
                    type="url"
                    value={referenceUrl}
                    onChange={(e) => setReferenceUrl(e.target.value)}
                    placeholder={
                      inquiryType === 'correction'
                        ? 'https://www.sinodossier.com/suppliers/...'
                        : 'https://yourbrand.com'
                    }
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-ring"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-secondary-foreground mb-1.5">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-ring"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-secondary-foreground mb-1.5">
                  {inquiryType === 'correction'
                    ? 'Specific public record to update & supporting registration/USCC reference'
                    : 'Number of suppliers to vet/monitor, target deposit size & timeline'}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={
                    inquiryType === 'correction'
                      ? 'Cite the exact field and official filing number (FDA / EUDAMED / ANVISA / CN USCC)...'
                      : 'Share how many Chinese suppliers you want vetted or monitored...'
                  }
                  className="w-full p-3 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-ring"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="h-9 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center gap-2 transition-opacity cursor-pointer disabled:opacity-60 btn-primary-peach"
              >
                <Send className="w-3.5 h-3.5" />
                {submitting
                  ? 'Submitting...'
                  : inquiryType === 'correction'
                  ? 'Submit Record Correction'
                  : 'Contact Platform Support'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
