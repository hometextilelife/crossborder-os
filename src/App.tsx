import React, { useEffect, useState } from 'react';
import { Navbar, type RoutePath } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandSearch } from './components/CommandSearch';
import { HomePage } from './pages/HomePage';
import { RadarBlueprintPage } from './pages/RadarBlueprintPage';
import { UgcMatrixBlueprintPage } from './pages/UgcMatrixBlueprintPage';
import { OpsFinanceBlueprintPage } from './pages/OpsFinanceBlueprintPage';
import { GuidesPage } from './pages/GuidesPage';
import { ComparePage } from './pages/ComparePage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { SkillGeneratorPage } from './pages/SkillGeneratorPage';
import { StackQuizPage } from './pages/StackQuizPage';
import { SupplierRiskCheckPage } from './pages/SupplierRiskCheckPage';
import { UsccDecoderPage } from './pages/UsccDecoderPage';
import { CertificateCheckPage } from './pages/CertificateCheckPage';
import { ImportYetiCheckPage } from './pages/ImportYetiCheckPage';
import { LabsDirectoryPage } from './pages/LabsDirectoryPage';
import { LabDetailPage } from './pages/LabDetailPage';
import { RecallsDirectoryPage } from './pages/RecallsDirectoryPage';
import { RecallDetailPage } from './pages/RecallDetailPage';
import { CertificateDetailPage } from './pages/CertificateDetailPage';
import { getTestingLabBySlug } from './data/cnasLabs';
import { getCertificateBySlug, getCpscRecallById } from './data/certRegistry';
import {
  SupplierVerificationPage,
  SUPPLIER_VERIFICATION_FAQS,
  type VerificationPlanId,
} from './pages/SupplierVerificationPage';
import { OrderIntakePage } from './pages/OrderIntakePage';
import {
  ServiceLandingPage,
  SERVICE_LANDING_SPECS,
  type ServiceSlug,
} from './pages/ServiceLandingPage';
import { SuppliersDirectoryPage } from './pages/SuppliersDirectoryPage';
import { SupplierDetailPage } from './pages/SupplierDetailPage';
import { ClusterDetailPage } from './pages/ClusterDetailPage';
import {
  getClusterBySlug,
  getSupplierBySlug,
  INDEXABLE_TOP_SUPPLIER_SET,
} from './data/suppliers';
import { ProBundlePage } from './pages/ProBundlePage';
import { StackPage } from './pages/StackPage';
import { AboutPage } from './pages/AboutPage';
import { DisclosurePage } from './pages/DisclosurePage';
import { RefundPolicyPage, PrivacyPolicyPage, TermsOfServicePage } from './pages/LegalPages';
import { COMPARISONS } from './data/comparisons';
import { GUIDES, STATIC_GUIDES } from './data/guides';
import { OPS_FINANCE_FAQS, RADAR_FAQS, UGC_MATRIX_FAQS } from './data/blueprints';
import { SITE_CONFIG } from './config/site';
import { SITE_METRICS } from './config/metrics';
import { initAnalytics, trackEvent, trackPageView } from './utils/analytics';
import { I18nProvider, localizePath, parseLocaleFromPath } from './i18n/I18nContext';
import { TRANSLATIONS, type Locale } from './i18n/translations';
import { BLUEPRINT_I18N, COMPARISON_I18N } from './i18n/content-i18n';

export interface RouteMeta {
  title: string;
  description: string;
  schemaType?: 'WebSite' | 'CollectionPage' | 'FAQPage' | 'SoftwareApplication' | 'Organization';
  faqs?: { q: string; a: string }[];
}

export const ROUTE_META: Record<string, RouteMeta> = {
  '/': {
    title: 'China Supplier Verification Reports & CNAS Lab Checks | SinoDossier',
    description:
      'Standardized B2B China supplier due-diligence PDF reports: $99 Certificate & CNAS Lab Verification Report (instant automated delivery) and $299 Supplier Registry & PI Verification Dossier (instant automated delivery).',
    schemaType: 'WebSite',
  },
  '/blueprints/notion-ecom-radar-agent': {
    title: 'Notion AI Product Research Radar Blueprint + Free SKILL.md | SinoDossier',
    description:
      'Automate winning product scoring, 1-3 star review mining, and Shopify drafts with Notion, Make/n8n, Apify, and Pipiads. Free JSON & SKILL.md included.',
    schemaType: 'FAQPage',
    faqs: RADAR_FAQS,
  },
  '/blueprints/global-ugc-matrix-agent': {
    title: 'Global Multilingual UGC Matrix & beehiiv Retention Agent | SinoDossier',
    description:
      'Turn 1 winning product video into native US, Spanish, and German UGC creatives with ElevenLabs, HeyGen, AdsPower, and automated beehiiv email drafts.',
    schemaType: 'FAQPage',
    faqs: UGC_MATRIX_FAQS,
  },
  '/blueprints/crossborder-ops-finance-os': {
    title: 'Cross-Border Multi-Store Support, Review & FX Margin Agent | SinoDossier',
    description:
      'Monitor Amazon & Shopify 1-star reviews with Firecrawl, route P0 tasks into ClickUp, and stop bank FX fee leakage with Wise Business.',
    schemaType: 'FAQPage',
    faqs: OPS_FINANCE_FAQS,
  },
  '/guides': {
    title: 'China Supplier Due-Diligence Blog & Verification Guides | SinoDossier',
    description:
      'Daily primary-source China compliance briefings, U.S. CPSC recall analyses, and pre-wire verification playbooks covering SAMR, CNAS lab checks, and Hong Kong PI beneficiaries.',
  },
  '/guides/self-host-n8n-hostinger-vps': {
    title: STATIC_GUIDES[0].seoTitle,
    description: STATIC_GUIDES[0].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[0].faqs,
  },
  '/guides/notion-to-shopify-make-automation': {
    title: STATIC_GUIDES[1].seoTitle,
    description: STATIC_GUIDES[1].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[1].faqs,
  },
  '/guides/save-shopify-amazon-fx-fees-wise': {
    title: STATIC_GUIDES[2].seoTitle,
    description: STATIC_GUIDES[2].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[2].faqs,
  },
  '/guides/best-ai-agents-for-shopify': {
    title: STATIC_GUIDES[3].seoTitle,
    description: STATIC_GUIDES[3].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[3].faqs,
  },
  '/guides/best-antidetect-browsers-tiktok-shop': {
    title: STATIC_GUIDES[4].seoTitle,
    description: STATIC_GUIDES[4].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[4].faqs,
  },
  '/guides/best-notion-clickup-templates-ecommerce': {
    title: STATIC_GUIDES[5].seoTitle,
    description: STATIC_GUIDES[5].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[5].faqs,
  },
  '/guides/verify-chinese-supplier-before-wiring-deposit': {
    title: STATIC_GUIDES[6].seoTitle,
    description: STATIC_GUIDES[6].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[6].faqs,
  },
  '/guides/alibaba-verified-supplier-limits-due-diligence': {
    title: STATIC_GUIDES[7].seoTitle,
    description: STATIC_GUIDES[7].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[7].faqs,
  },
  '/guides/five-china-supplier-red-flags-before-deposit': {
    title: STATIC_GUIDES[8].seoTitle,
    description: STATIC_GUIDES[8].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[8].faqs,
  },
  '/guides/verify-hong-kong-bank-account-china-proforma-invoice': {
    title: STATIC_GUIDES[9].seoTitle,
    description: STATIC_GUIDES[9].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[9].faqs,
  },
  '/guides/china-trading-company-vs-factory-how-to-tell': {
    title: STATIC_GUIDES[10].seoTitle,
    description: STATIC_GUIDES[10].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[10].faqs,
  },
  '/guides/verify-shenzhen-electronics-medical-oem-factory': {
    title: STATIC_GUIDES[11].seoTitle,
    description: STATIC_GUIDES[11].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[11].faqs,
  },
  '/guides/china-checkup-importyeti-vs-sinodossier': {
    title: STATIC_GUIDES[12].seoTitle,
    description: STATIC_GUIDES[12].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[12].faqs,
  },
  '/guides/spot-fake-chinese-ce-fda-fcc-test-report': {
    title: STATIC_GUIDES[13].seoTitle,
    description: STATIC_GUIDES[13].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[13].faqs,
  },
  '/guides/verify-eu-ce-nando-gpsr-china-supplier': {
    title: STATIC_GUIDES[14].seoTitle,
    description: STATIC_GUIDES[14].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[14].faqs,
  },
  '/guides/verify-australia-rcm-eess-china-electrical-supplier': {
    title: STATIC_GUIDES[15].seoTitle,
    description: STATIC_GUIDES[15].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[15].faqs,
  },
  '/guides/verify-uk-ukca-opss-china-supplier': {
    title: STATIC_GUIDES[16].seoTitle,
    description: STATIC_GUIDES[16].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[16].faqs,
  },
  '/guides/verify-brazil-anvisa-anatel-china-oem-factory': {
    title: STATIC_GUIDES[17].seoTitle,
    description: STATIC_GUIDES[17].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[17].faqs,
  },
  '/guides/verify-chinese-cnas-lab-report-iso-17025-scope': {
    title: STATIC_GUIDES[18].seoTitle,
    description: STATIC_GUIDES[18].subheadline,
    schemaType: 'FAQPage',
    faqs: STATIC_GUIDES[18].faqs,
  },
  '/compare': {
    title: 'Cross-Border & AI Tool Head-to-Head Comparisons (2026) | SinoDossier',
    description:
      'Side-by-side unit economics and workflow tests: Make vs n8n, AdsPower vs Multilogin, Notion vs ClickUp, Apify vs Firecrawl, Wise vs Payoneer & more.',
  },
  '/compare/make-vs-n8n': {
    title: COMPARISONS[0].seoTitle,
    description: COMPARISONS[0].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[0].faqs,
  },
  '/compare/adspower-vs-multilogin': {
    title: COMPARISONS[1].seoTitle,
    description: COMPARISONS[1].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[1].faqs,
  },
  '/compare/notion-vs-clickup': {
    title: COMPARISONS[2].seoTitle,
    description: COMPARISONS[2].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[2].faqs,
  },
  '/compare/apify-vs-firecrawl': {
    title: COMPARISONS[3].seoTitle,
    description: COMPARISONS[3].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[3].faqs,
  },
  '/compare/wise-vs-payoneer': {
    title: COMPARISONS[4].seoTitle,
    description: COMPARISONS[4].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[4].faqs,
  },
  '/compare/beehiiv-vs-klaviyo': {
    title: COMPARISONS[5].seoTitle,
    description: COMPARISONS[5].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[5].faqs,
  },
  '/compare/elevenlabs-vs-heygen': {
    title: COMPARISONS[6].seoTitle,
    description: COMPARISONS[6].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[6].faqs,
  },
  '/compare/helium-10-vs-jungle-scout': {
    title: COMPARISONS[7].seoTitle,
    description: COMPARISONS[7].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[7].faqs,
  },
  '/compare/pipiads-vs-kalodata': {
    title: COMPARISONS[8].seoTitle,
    description: COMPARISONS[8].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[8].faqs,
  },
  '/compare/gumloop-vs-lindy': {
    title: COMPARISONS[9].seoTitle,
    description: COMPARISONS[9].subheadline,
    schemaType: 'FAQPage',
    faqs: COMPARISONS[9].faqs,
  },
  '/tools/calculators': {
    title: 'Free Cross-Border Profit, Break-Even ROAS & AI Stack Cost Calculator | SinoDossier',
    description:
      'Calculate real Shopify/Amazon net margin, break-even ROAS, annual bank FX fee leakage, and compare Make vs Zapier vs self-hosted n8n costs.',
    schemaType: 'SoftwareApplication',
  },
  '/tools/skill-generator': {
    title: 'Free Cross-Border AI SKILL.md Generator (Claude, Cursor & n8n) | SinoDossier',
    description:
      'Generate custom production-ready ecommerce SKILL.md files with strict JSON output schemas for Shopify, TikTok Shop, Amazon, Notion, and ClickUp.',
    schemaType: 'SoftwareApplication',
  },
  '/tools/stack-quiz': {
    title: '30-Second Cross-Border AI Tech Stack Matcher Quiz | SinoDossier',
    description:
      'Answer 3 quick questions to get a custom lean 3-layer ecommerce AI tool stack, monthly cost breakdown, and free matching n8n/Make blueprints.',
    schemaType: 'SoftwareApplication',
  },
  '/tools/supplier-risk-check': {
    title: 'Free China Supplier Pre-Wire Risk Self-Check (8 Checks) | SinoDossier',
    description:
      'Score your Chinese supplier across 8 practical pre-wire checks before sending a deposit: license verification, factory vs. trading entity, SWIFT match & QC terms.',
    schemaType: 'SoftwareApplication',
  },
  '/tools/uscc-decoder': {
    title: 'Free China 18-Digit USCC Business License Decoder & PI Bank Check | SinoDossier',
    description:
      'Decode any 18-digit Chinese Unified Social Credit Code (GB 32100-2015 checksum, corporate vs. sole proprietorship, registered city cluster) and screen PI wire beneficiaries locally.',
    schemaType: 'SoftwareApplication',
  },
  '/tools/cert-check': {
    title: `Free China CE / FDA / 510(k) / FCC Certificate Reality Check (${SITE_METRICS.totalEntities.toLocaleString()} Entities) | SinoDossier`,
    description: `Cross-check Chinese supplier names, US FDA 510(k) K-numbers, FDA Establishment IDs, EU EUDAMED SRNs, 18-digit USCCs, and CNAS lab codes against ${SITE_METRICS.totalEntities.toLocaleString()} entities & ${SITE_METRICS.totalFilings.toLocaleString()} official filings before Amazon FBA shipment.`,
    schemaType: 'SoftwareApplication',
  },
  '/tools/importyeti-check': {
    title: 'Free ImportYeti & Alibaba China Supplier Blind-Spot Screener | SinoDossier',
    description:
      'Found a Chinese supplier on ImportYeti or Alibaba? Screen for freight-forwarder shippers, Hong Kong offshore PI shells, trading arms, openFDA/EUDAMED matches, and U.S. CPSC recalls in seconds.',
    schemaType: 'SoftwareApplication',
  },
  '/labs': {
    title: 'China CNAS / ISO 17025 Testing Labs & EU Notified Body Verification Directory | SinoDossier',
    description:
      'Official verification portals, common PDF tampering traps, and Amazon compliance checks for 24 high-frequency China testing labs (SGS, TÜV, Intertek, UL, CTI, EMTEK, LCS, BCTC, AGC, NB 1282 & NB 2797).',
    schemaType: 'CollectionPage',
  },
  '/recalls': {
    title: 'China-Origin U.S. CPSC Product Recalls & Compliance Failure Radar (300 Recalls) | SinoDossier',
    description:
      'Search 300 recent official U.S. CPSC China-manufactured product recalls (batteries, chargers, toys, appliances) and see which CNAS, UL, CPC, and UN38.3 documents importers must verify before shipping.',
    schemaType: 'CollectionPage',
  },
  '/supplier-verification': {
    title: 'China Certificate Report ($99) & Supplier Registry Dossier ($299) | SinoDossier',
    description:
      'Order standardized, fixed-scope B2B PDF reports: China Certificate & CNAS Lab Verification Report ($99 · instant automated delivery) and China Supplier Registry & PI Verification Dossier ($299 · instant automated delivery). 100% refund if untraceable.',
    schemaType: 'FAQPage',
    faqs: SUPPLIER_VERIFICATION_FAQS,
  },
  '/order-intake': {
    title: 'Order Intake & Digital Report Fulfillment | SinoDossier',
    description:
      'Submit your Waffo Pancake Order ID and target Chinese supplier, Proforma Invoice (PI), or certificate reference to start report generation. Track delivery SLA and refund guarantees.',
  },
  '/services/china-certificate-verification': {
    title: SERVICE_LANDING_SPECS['china-certificate-verification'].seoTitle,
    description: SERVICE_LANDING_SPECS['china-certificate-verification'].seoDescription,
    schemaType: 'FAQPage',
    faqs: SERVICE_LANDING_SPECS['china-certificate-verification'].faqs,
  },
  '/services/hong-kong-company-verification': {
    title: SERVICE_LANDING_SPECS['hong-kong-company-verification'].seoTitle,
    description: SERVICE_LANDING_SPECS['hong-kong-company-verification'].seoDescription,
    schemaType: 'FAQPage',
    faqs: SERVICE_LANDING_SPECS['hong-kong-company-verification'].faqs,
  },
  '/services/pre-payment-due-diligence': {
    title: SERVICE_LANDING_SPECS['pre-payment-due-diligence'].seoTitle,
    description: SERVICE_LANDING_SPECS['pre-payment-due-diligence'].seoDescription,
    schemaType: 'FAQPage',
    faqs: SERVICE_LANDING_SPECS['pre-payment-due-diligence'].faqs,
  },
  '/suppliers': {
    title:
      'Public China Exporter & Manufacturer Directory (FDA / EUDAMED / ANVISA) | SinoDossier',
    description: `Browse ${SITE_METRICS.publishedProfiles.toLocaleString()} public China manufacturer snapshots from our ${SITE_METRICS.totalEntities.toLocaleString()}-entity official FDA, EUDAMED, ANVISA & ANATEL index (B2B corporate registry records only, no personal contacts).`,
    schemaType: 'CollectionPage',
  },
  '/pro-bundle': {
    title: 'SinoDossier Pro Bundle — 15+ Ecommerce AI Workflows & SKILL.md Pack ($39)',
    description:
      'One-time purchase: 15+ importable n8n & Make workflows, 10 ecommerce SKILL.md packs, relational Notion + ClickUp OS, and setup walkthrough videos.',
  },
  '/stack': {
    title: 'Curated Cross-Border × AI Tech Stack (23 Tools) | SinoDossier',
    description:
      '23 verified productivity, AI automation, scraping, multi-account, and cross-border finance tools powering lean global ecommerce stores.',
  },
  '/about': {
    title: 'About SinoDossier — Independent China Supplier Due-Diligence Methodology',
    description:
      'Learn how SinoDossier conducts 100% buyer-funded Chinese corporate registry, parent-plant, and 3-year judicial due diligence with zero factory commissions.',
  },
  '/disclosure': {
    title: 'Independence, Compliance Disclosure & Privacy Policy | SinoDossier',
    description:
      'SinoDossier buyer-funded independence charter, commercial due-diligence scope boundaries, confidentiality policy, and FTC 16 CFR Part 255 disclosure.',
  },
  '/refund': {
    title: 'Refund Policy & Digital Delivery SLA Guarantee | SinoDossier',
    description:
      '14-day refund for unstarted report orders, 100% full refund if untraceable in Chinese registries or if the 24/7 Instant Automated business-hour delivery SLA is missed.',
  },
  '/privacy': {
    title: 'Privacy Policy, Buyer Confidentiality & 30-Day Auto-Deletion | SinoDossier',
    description:
      'Strict buyer non-disclosure, optional Mutual NDA, 30-day automatic document deletion, and local-first browser privacy at SinoDossier.',
  },
  '/terms': {
    title: 'Terms of Service & B2B Digital Report Scope | SinoDossier',
    description:
      'Fixed-scope B2B digital PDF report terms, business-hour turnaround SLAs, strict B2B non-consumer boundaries, and 48-hour supplier correction terms for SinoDossier.',
  },
};

export const ALL_ROUTES = Object.keys(ROUTE_META) as RoutePath[];

export function getBaseRouteMeta(route: RoutePath): RouteMeta {
  if (ROUTE_META[route]) return ROUTE_META[route];
  if (route.startsWith('/suppliers/')) {
    const slug = route.replace('/suppliers/', '');
    const supplier = getSupplierBySlug(slug);
    if (supplier) {
      const bodyLabels = Array.from(
        new Set(
          (supplier.compliance_badges || []).map((b) =>
            b.body === 'FDA_510K' ? 'FDA 510(k)' : b.body
          )
        )
      ).slice(0, 3);
      const regPhrase =
        bodyLabels.length > 0 ? bodyLabels.join(' / ') : supplier.target_markets.join(' / ');
      const topIds = (supplier.compliance_badges || [])
        .map((b) => b.reg_id)
        .filter(Boolean)
        .slice(0, 1);
      const primaryCat = supplier.primary_categories?.[0];
      const catSnippet = primaryCat ? ` (${primaryCat})` : '';
      const idSnippet = topIds.length > 0 ? ` [${topIds[0]}]` : '';
      return {
        title: `${supplier.canonical_name_en}: Factory Check & ${regPhrase} Record | SinoDossier`,
        description: `Verify ${supplier.canonical_name_en} official ${regPhrase} compliance filing${catSnippet}${idSnippet}. Confirm manufacturer vs. trading shell status before wiring a deposit.`,
        schemaType: 'Organization',
      };
    }
  }
  if (route.startsWith('/guides/')) {
    const slug = route.replace('/guides/', '');
    const guide = GUIDES.find((g) => g.slug === slug);
    if (guide) {
      return {
        title: `${guide.seoTitle} | SinoDossier`,
        description: guide.subheadline,
        schemaType: 'FAQPage',
        faqs: guide.faqs,
      };
    }
  }
  if (route.startsWith('/clusters/')) {
    const slug = route.replace('/clusters/', '');
    const cluster = getClusterBySlug(slug);
    if (cluster) {
      return {
        title: `Verified China ${cluster.name} Factories (${cluster.count}) | SinoDossier`,
        description: `Browse ${cluster.count}+ China ${cluster.name} manufacturers with public FDA, EUDAMED & ANVISA records. Order a standardized $299 China Supplier Registry & PI Verification Dossier.`,
      };
    }
  }
  if (route.startsWith('/labs/')) {
    const slug = route.replace('/labs/', '');
    const lab = getTestingLabBySlug(slug);
    if (lab) {
      return {
        title: `How to Verify ${lab.shortName} Test Reports & Certificates (CNAS / Official Check) | SinoDossier`,
        description: `Official verification portal, common PDF forgery traps, and Amazon FBA compliance rules for ${lab.name} (${lab.typicalStandards.slice(0, 3).join(', ')}).`,
        schemaType: 'FAQPage',
        faqs: lab.faqs,
      };
    }
  }
  if (route.startsWith('/recalls/')) {
    const id = route.replace('/recalls/', '');
    const recall = getCpscRecallById(id);
    if (recall) {
      return {
        title: `CPSC Recall #${recall.id} (China Origin): ${recall.p || recall.t} | SinoDossier`,
        description: `Official U.S. CPSC recall #${recall.id} (${recall.d}) — ${recall.h.slice(0, 155)}`,
      };
    }
  }
  if (route.startsWith('/certificates/')) {
    const slug = route.replace('/certificates/', '');
    const cert = getCertificateBySlug(slug);
    if (cert) {
      const bodyLabel = cert.body === 'FDA_510K' ? 'US FDA 510(k)' : `${cert.region} ${cert.body}`;
      return {
        title: `${cert.regId} (${bodyLabel}) Verification & Registered China Factory | SinoDossier`,
        description: `Verify official ${bodyLabel} filing ${cert.regId} held by ${cert.holders[0]?.name || 'registered China manufacturer'}. Confirm your Proforma Invoice entity matches the certificate holder before shipping.`,
      };
    }
  }
  return ROUTE_META['/'];
}

export function resolveBaseRoute(basePath: string): RoutePath | null {
  const lowered = (basePath || '/').toLowerCase();
  const normalized = lowered.length > 1 && lowered.endsWith('/') ? lowered.slice(0, -1) : lowered;
  if (ALL_ROUTES.includes(normalized as RoutePath)) return normalized as RoutePath;
  if (normalized.startsWith('/suppliers/')) {
    const slug = normalized.replace('/suppliers/', '');
    if (getSupplierBySlug(slug)) return normalized as RoutePath;
  }
  if (normalized.startsWith('/guides/')) {
    const slug = normalized.replace('/guides/', '');
    if (GUIDES.some((g) => g.slug === slug)) return normalized as RoutePath;
  }
  if (normalized.startsWith('/clusters/')) {
    const slug = normalized.replace('/clusters/', '');
    if (getClusterBySlug(slug)) return normalized as RoutePath;
  }
  if (normalized.startsWith('/labs/')) {
    const slug = normalized.replace('/labs/', '');
    if (getTestingLabBySlug(slug)) return normalized as RoutePath;
  }
  if (normalized.startsWith('/recalls/')) {
    const id = normalized.replace('/recalls/', '');
    if (getCpscRecallById(id)) return normalized as RoutePath;
  }
  if (normalized.startsWith('/certificates/')) {
    const slug = normalized.replace('/certificates/', '');
    if (getCertificateBySlug(slug)) return normalized as RoutePath;
  }
  return null;
}

export function getLocalizedMeta(route: RoutePath, locale: Locale): { title: string; description: string } {
  const base = getBaseRouteMeta(route);
  if (locale === 'en') return { title: base.title, description: base.description };

  const ui = TRANSLATIONS[locale];
  const suffix = ` | SinoDossier (${locale.toUpperCase()})`;

  if (route === '/') {
    return {
      title: `SinoDossier — Independent China Supplier Verification${suffix}`,
      description: base.description,
    };
  }
  if (route.startsWith('/blueprints/')) {
    const slug = route.replace('/blueprints/', '') as keyof typeof BLUEPRINT_I18N;
    const loc = BLUEPRINT_I18N[slug]?.[locale];
    if (loc) return { title: `${loc.heroTitle}${suffix}`, description: loc.heroSubtitle };
  }
  if (route.startsWith('/compare/')) {
    const slug = route.replace('/compare/', '');
    const loc = COMPARISON_I18N[slug]?.[locale];
    if (loc) return { title: `${loc.headline}${suffix}`, description: loc.bottomLine };
  }
  if (route === '/tools/calculators') {
    return { title: `${ui.calculators.title}${suffix}`, description: ui.calculators.subtitle };
  }
  if (route === '/tools/skill-generator') {
    return { title: `${ui.skillGen.title}${suffix}`, description: ui.skillGen.subtitle };
  }
  if (route === '/compare') {
    return { title: `${ui.compare.title}${suffix}`, description: ui.compare.subtitle };
  }
  if (route === '/stack') {
    return { title: `${ui.stack.title}${suffix}`, description: ui.stack.subtitle };
  }
  if (route === '/pro-bundle') {
    return { title: `${ui.pro.proTierTitle}${suffix}`, description: ui.pro.subtitle };
  }
  if (route === '/disclosure') {
    return { title: `${ui.disclosure.title}${suffix}`, description: base.description };
  }
  return {
    title: `${base.title.replace(' | SinoDossier', '')}${suffix}`,
    description: base.description,
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

interface AppProps {
  initialPath?: string;
}

export function App({ initialPath }: AppProps = {}) {
  const initialRaw =
    initialPath !== undefined
      ? initialPath
      : typeof window !== 'undefined'
      ? window.location.pathname
      : '/';

  const parsedInitial = parseLocaleFromPath(initialRaw);

  const [locale, setLocaleState] = useState<Locale>(parsedInitial.locale);
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [searchOpen, setSearchOpen] = useState(false);
  const [prefillSupplier, setPrefillSupplier] = useState<string>('');
  const [prefillPlan, setPrefillPlan] = useState<VerificationPlanId | undefined>(undefined);
  const [currentRoute, setCurrentRoute] = useState<RoutePath | null>(() =>
    resolveBaseRoute(parsedInitial.basePath)
  );

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('dark', next === 'dark');
        document.documentElement.style.colorScheme = next;
      }
      try {
        window.localStorage.setItem('sinodossier_theme', next);
      } catch {
        // ignore
      }
      return next;
    });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const saved = window.localStorage.getItem('sinodossier_theme');
      if (saved === 'light' || saved === 'dark') {
        setTheme(saved);
        document.documentElement.classList.toggle('dark', saved === 'dark');
        document.documentElement.style.colorScheme = saved;
      } else {
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
      }
    } catch {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for instant search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Global 100% coverage click tracker for all /go/* affiliate links & /downloads/* assets
  useEffect(() => {
    const onGlobalClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a');
      if (!target) return;
      const href = target.getAttribute('href') || '';
      if (href.startsWith('/go/')) {
        trackEvent('affiliate_click', {
          tool_id: href.replace('/go/', ''),
          placement: target.dataset.placement || 'page-inline',
          page_path: window.location.pathname,
          locale,
        });
      } else if (href.startsWith('/downloads/')) {
        trackEvent('blueprint_download', {
          file: href.replace('/downloads/', ''),
          placement: target.dataset.placement || 'blueprint-download',
          page_path: window.location.pathname,
          locale,
        });
      }
    };
    document.addEventListener('click', onGlobalClick);
    return () => document.removeEventListener('click', onGlobalClick);
  }, [locale]);

  const navigate = (path: RoutePath) => {
    const nextUrl = localizePath(path, locale);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setCurrentRoute(path);
  };

  const handleVerifySupplier = (supplierName: string, plan?: VerificationPlanId) => {
    setPrefillSupplier(supplierName);
    setPrefillPlan(plan);
    const baseUrl = localizePath('/supplier-verification', locale);
    const params = new URLSearchParams();
    if (supplierName) params.set('supplier', supplierName);
    if (plan) params.set('plan', plan);
    const qs = params.toString();
    const nextUrl = qs ? `${baseUrl}?${qs}` : baseUrl;
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', nextUrl);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setCurrentRoute('/supplier-verification');
  };

  const setLocale = (nextLocale: Locale) => {
    const targetRoute: RoutePath = currentRoute ?? '/';
    const nextUrl = localizePath(targetRoute, nextLocale);
    setLocaleState(nextLocale);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', nextUrl);
      try {
        window.localStorage.setItem('crossborderos_lang', nextLocale);
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    const activePath: RoutePath = currentRoute ?? '/';
    const meta = currentRoute
      ? getLocalizedMeta(currentRoute, locale)
      : {
          title: `${TRANSLATIONS[locale].blueprintCommon.notFoundTitle} | SinoDossier`,
          description: ROUTE_META['/'].description,
        };

    document.documentElement.lang = locale;
    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);

    const isLegacyNonCore =
      !currentRoute ||
      activePath.startsWith('/blueprints/') ||
      activePath === '/compare' ||
      activePath.startsWith('/compare/') ||
      activePath === '/tools/calculators' ||
      activePath === '/tools/skill-generator' ||
      activePath === '/tools/stack-quiz' ||
      activePath === '/stack' ||
      activePath === '/pro-bundle' ||
      [
        '/guides/self-host-n8n-hostinger-vps',
        '/guides/notion-to-shopify-make-automation',
        '/guides/save-shopify-amazon-fx-fees-wise',
        '/guides/best-ai-agents-for-shopify',
        '/guides/best-antidetect-browsers-tiktok-shop',
        '/guides/best-notion-clickup-templates-ecommerce',
      ].includes(activePath);
    const isNoindexFollow =
      activePath === '/order-intake' ||
      activePath.startsWith('/certificates/') ||
      activePath.startsWith('/recalls/') ||
      (activePath.startsWith('/suppliers/') &&
        !INDEXABLE_TOP_SUPPLIER_SET.has(activePath.replace('/suppliers/', '').toLowerCase()));

    setMetaTag(
      'name',
      'robots',
      isLegacyNonCore
        ? 'noindex, nofollow'
        : isNoindexFollow
          ? 'noindex, follow'
          : 'index, follow, max-image-preview:large'
    );

    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);

    const localizedUrlPath = localizePath(activePath, locale);
    const fullUrl =
      localizedUrlPath === '/' ? `${SITE_CONFIG.siteUrl}/` : `${SITE_CONFIG.siteUrl}${localizedUrlPath}`;
    setMetaTag('property', 'og:site_name', SITE_CONFIG.name);
    setMetaTag('property', 'og:url', fullUrl);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    trackPageView(window.location.pathname, meta.title);
  }, [currentRoute, locale]);

  // Ensure every SPA route change resets viewport scroll to top unless targeting an explicit hash
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [currentRoute]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocaleFromPath(window.location.pathname);
      setLocaleState(parsed.locale);
      setCurrentRoute(resolveBaseRoute(parsed.basePath));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const compareSlug =
    currentRoute && currentRoute.startsWith('/compare/')
      ? currentRoute.replace('/compare/', '')
      : undefined;

  const guideSlug =
    currentRoute && currentRoute.startsWith('/guides/')
      ? currentRoute.replace('/guides/', '')
      : undefined;

  const supplierSlug =
    currentRoute && currentRoute.startsWith('/suppliers/')
      ? currentRoute.replace('/suppliers/', '')
      : undefined;

  const clusterSlug =
    currentRoute && currentRoute.startsWith('/clusters/')
      ? currentRoute.replace('/clusters/', '')
      : undefined;

  const labSlug =
    currentRoute && currentRoute.startsWith('/labs/')
      ? currentRoute.replace('/labs/', '')
      : undefined;

  const recallId =
    currentRoute && currentRoute.startsWith('/recalls/')
      ? currentRoute.replace('/recalls/', '')
      : undefined;

  const certSlug =
    currentRoute && currentRoute.startsWith('/certificates/')
      ? currentRoute.replace('/certificates/', '')
      : undefined;

  const serviceSlug =
    currentRoute && currentRoute.startsWith('/services/')
      ? (currentRoute.replace('/services/', '') as ServiceSlug)
      : undefined;

  const ui = TRANSLATIONS[locale];

  return (
    <I18nProvider locale={locale} setLocale={setLocale}>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar
          currentPath={currentRoute ?? '/'}
          navigate={navigate}
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenSearch={() => setSearchOpen(true)}
        />

        <main className="flex-1">
          {currentRoute === '/' && (
            <HomePage navigate={navigate} onVerifySupplier={handleVerifySupplier} />
          )}
          {currentRoute === '/blueprints/notion-ecom-radar-agent' && (
            <RadarBlueprintPage navigate={navigate} />
          )}
          {currentRoute === '/blueprints/global-ugc-matrix-agent' && (
            <UgcMatrixBlueprintPage navigate={navigate} />
          )}
          {currentRoute === '/blueprints/crossborder-ops-finance-os' && (
            <OpsFinanceBlueprintPage navigate={navigate} />
          )}
          {currentRoute && currentRoute.startsWith('/guides') && (
            <GuidesPage slug={guideSlug} navigate={navigate} />
          )}
          {currentRoute && currentRoute.startsWith('/compare') && (
            <ComparePage slug={compareSlug} navigate={navigate} />
          )}
          {currentRoute === '/tools/calculators' && <CalculatorsPage />}
          {currentRoute === '/tools/skill-generator' && (
            <SkillGeneratorPage navigate={navigate} />
          )}
          {currentRoute === '/tools/stack-quiz' && <StackQuizPage navigate={navigate} />}
          {currentRoute === '/tools/supplier-risk-check' && (
            <SupplierRiskCheckPage navigate={navigate} onVerifySupplier={handleVerifySupplier} />
          )}
          {currentRoute === '/tools/uscc-decoder' && (
            <UsccDecoderPage navigate={navigate} onVerifySupplier={handleVerifySupplier} />
          )}
          {currentRoute === '/tools/cert-check' && (
            <CertificateCheckPage navigate={navigate} onVerifySupplier={handleVerifySupplier} />
          )}
          {currentRoute === '/tools/importyeti-check' && (
            <ImportYetiCheckPage navigate={navigate} onVerifySupplier={handleVerifySupplier} />
          )}
          {currentRoute === '/labs' && (
            <LabsDirectoryPage navigate={navigate} onVerifySupplier={handleVerifySupplier} />
          )}
          {labSlug && (
            <LabDetailPage
              slug={labSlug}
              navigate={navigate}
              onVerifySupplier={handleVerifySupplier}
            />
          )}
          {currentRoute === '/recalls' && (
            <RecallsDirectoryPage navigate={navigate} onVerifySupplier={handleVerifySupplier} />
          )}
          {recallId && (
            <RecallDetailPage
              id={recallId}
              navigate={navigate}
              onVerifySupplier={handleVerifySupplier}
            />
          )}
          {certSlug && (
            <CertificateDetailPage
              slug={certSlug}
              navigate={navigate}
              onVerifySupplier={handleVerifySupplier}
            />
          )}
          {currentRoute === '/supplier-verification' && (
            <SupplierVerificationPage
              navigate={navigate}
              prefillSupplier={prefillSupplier}
              prefillPlan={prefillPlan}
            />
          )}
          {currentRoute === '/order-intake' && <OrderIntakePage navigate={navigate} />}
          {serviceSlug && SERVICE_LANDING_SPECS[serviceSlug] && (
            <ServiceLandingPage
              slug={serviceSlug}
              navigate={navigate}
              onVerifySupplier={handleVerifySupplier}
            />
          )}
          {currentRoute === '/suppliers' && (
            <SuppliersDirectoryPage
              navigate={navigate}
              onVerifySupplier={handleVerifySupplier}
            />
          )}
          {supplierSlug && (
            <SupplierDetailPage
              slug={supplierSlug}
              navigate={navigate}
              onVerifySupplier={handleVerifySupplier}
            />
          )}
          {clusterSlug && (
            <ClusterDetailPage
              slug={clusterSlug}
              navigate={navigate}
              onVerifySupplier={handleVerifySupplier}
            />
          )}
          {currentRoute === '/pro-bundle' && <ProBundlePage navigate={navigate} />}
          {currentRoute === '/stack' && <StackPage />}
          {currentRoute === '/about' && <AboutPage navigate={navigate} />}
          {currentRoute === '/disclosure' && <DisclosurePage />}
          {currentRoute === '/refund' && <RefundPolicyPage navigate={navigate} />}
          {currentRoute === '/privacy' && <PrivacyPolicyPage navigate={navigate} />}
          {currentRoute === '/terms' && <TermsOfServicePage navigate={navigate} />}

          {currentRoute === null && (
            <div className="max-w-xl mx-auto px-4 py-24 text-center">
              <div className="text-5xl font-extrabold text-muted-foreground font-mono mb-3">404</div>
              <h1 className="text-2xl font-bold text-foreground mb-2">
                {ui.blueprintCommon.notFoundTitle}
              </h1>
              <p className="text-sm text-secondary-foreground mb-6">
                {ui.blueprintCommon.notFoundDesc}
              </p>
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 rounded-md bg-primary hover:opacity-90 text-primary-foreground font-semibold text-sm transition-opacity cursor-pointer btn-primary-peach"
              >
                {ui.blueprintCommon.backHome}
              </button>
            </div>
          )}
        </main>

        <Footer currentPath={currentRoute ?? '/'} navigate={navigate} />

        <CommandSearch
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          navigate={navigate}
          onVerifySupplier={handleVerifySupplier}
        />
      </div>
    </I18nProvider>
  );
}

export default App;
