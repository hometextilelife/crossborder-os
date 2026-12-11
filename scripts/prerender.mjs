import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

function escapeAttr(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

async function run() {
  const entryModule = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
  const { getAllPrerenderTargets, renderLocalizedRoute } = entryModule;
  const template = fs.readFileSync(templatePath, 'utf8');

  const targets = getAllPrerenderTargets();
  const sitemapEntries = [];

  // 保留一份干净的 SPA 回退壳（dist/_spa.html），供 Vercel cleanUrls:true 下未预渲染的动态实体/证书路由使用，
  // 避免 rewrite 到 /index.html 触发 308/404，同时默认输出 noindex, follow 防止长尾动态页稀释核心索引权重
  const spaFallbackHtml = template
    .replace(
      /<!--ssr-head-->[\s\S]*?<!--\/ssr-head-->/,
      '<meta name="robots" content="noindex, follow" />'
    )
    .replace('<!--ssr-outlet-->', '');
  fs.writeFileSync(path.join(distDir, '_spa.html'), spaFallbackHtml, 'utf8');

  for (const target of targets) {
    const {
      html,
      locale,
      urlPath,
      title,
      description,
      fullUrl,
      ogImageUrl,
      ogType,
      robotsContent,
      inSitemap,
      priority,
      changefreq,
      hreflangs,
      defaultHref,
      jsonLd,
    } = renderLocalizedRoute(target.baseRoute, target.locale);

    const hreflangTags = [
      ...hreflangs.map(
        (h) => `<link rel="alternate" hreflang="${h.lang}" href="${escapeAttr(h.href)}" />`
      ),
      `<link rel="alternate" hreflang="x-default" href="${escapeAttr(defaultHref)}" />`,
    ];

    const headBlock = [
      `<meta name="description" content="${escapeAttr(description)}" />`,
      `<meta name="robots" content="${escapeAttr(robotsContent)}" />`,
      `<link rel="canonical" href="${escapeAttr(fullUrl)}" />`,
      ...hreflangTags,
      `<meta property="og:site_name" content="SinoDossier" />`,
      `<meta property="og:title" content="${escapeAttr(title)}" />`,
      `<meta property="og:description" content="${escapeAttr(description)}" />`,
      `<meta property="og:type" content="${escapeAttr(ogType || 'website')}" />`,
      `<meta property="og:url" content="${escapeAttr(fullUrl)}" />`,
      `<meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${escapeAttr(title)}" />`,
      `<meta name="twitter:description" content="${escapeAttr(description)}" />`,
      `<meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />`,
      `<script type="application/ld+json">${jsonLd}</script>`,
    ].join('\n    ');

    const pageHtml = template
      .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
      .replace(/<!--ssr-head-->[\s\S]*?<!--\/ssr-head-->/, headBlock)
      .replace('<!--ssr-outlet-->', html);

    const outPath =
      urlPath === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, urlPath.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf8');

    if (inSitemap) {
      sitemapEntries.push({
        loc: fullUrl,
        priority: priority || '0.80',
        changefreq: changefreq || 'weekly',
      });
    }
  }

  let lastModDate = new Date().toISOString().slice(0, 10);
  try {
    const metricsRaw = JSON.parse(
      fs.readFileSync(path.join(root, 'src', 'config', 'registry-metrics.json'), 'utf8')
    );
    if (metricsRaw.generated_at) lastModDate = String(metricsRaw.generated_at);
  } catch {
    // fallback to current UTC date
  }

  let dailyGuidesForSitemap = [];
  try {
    dailyGuidesForSitemap = JSON.parse(
      fs.readFileSync(path.join(root, 'src', 'data', 'daily-guides.json'), 'utf8')
    );
  } catch {
    dailyGuidesForSitemap = [];
  }
  const dailyDateByUrl = new Map(
    dailyGuidesForSitemap.map((g) => [
      `https://www.sinodossier.com/guides/${g.slug}`,
      String(g.updatedAt || lastModDate),
    ])
  );
  const latestDailyDate =
    dailyGuidesForSitemap[0]?.updatedAt && String(dailyGuidesForSitemap[0].updatedAt) > lastModDate
      ? String(dailyGuidesForSitemap[0].updatedAt)
      : lastModDate;

  // 仅将高价值核心索引池（indexable + inSitemap）写入 sitemap.xml，并按真实更新时间输出精确 lastmod
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries.map((e) => {
      const urlLastMod =
        dailyDateByUrl.get(e.loc) ||
        (e.loc === 'https://www.sinodossier.com/' || e.loc === 'https://www.sinodossier.com/guides'
          ? latestDailyDate
          : lastModDate);
      const cf =
        dailyDateByUrl.has(e.loc) ||
        e.loc === 'https://www.sinodossier.com/' ||
        e.loc === 'https://www.sinodossier.com/guides'
          ? 'daily'
          : e.changefreq || 'weekly';
      return `  <url>\n    <loc>${escapeAttr(e.loc)}</loc>\n    <lastmod>${escapeAttr(urlLastMod)}</lastmod>\n    <changefreq>${cf}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

  // 自动生成 GEO 核心索引文件 llms.txt 与 RSS 订阅源 rss.xml（同步写入 dist/ 与 public/）
  const siteUrl = 'https://www.sinodossier.com';
  let dailyGuides = [];
  try {
    dailyGuides = JSON.parse(
      fs.readFileSync(path.join(root, 'src', 'data', 'daily-guides.json'), 'utf8')
    );
  } catch {
    dailyGuides = [];
  }

  let registryMetrics = {
    totalEntities: 4874,
    totalFilings: 8609,
    publishedProfiles: 601,
  };
  try {
    const m = JSON.parse(
      fs.readFileSync(path.join(root, 'src', 'config', 'registry-metrics.json'), 'utf8')
    );
    registryMetrics = {
      totalEntities: m.total_entities || 4874,
      totalFilings: m.total_registrations || m.total_filings || 8609,
      publishedProfiles: m.published_profiles || 601,
    };
  } catch {
    // use defaults
  }

  let cpscCount = 300;
  try {
    const cpsc = JSON.parse(
      fs.readFileSync(path.join(root, 'src', 'data', 'cpsc-recalls-cn.json'), 'utf8')
    );
    if (cpsc.indexed_count) cpscCount = cpsc.indexed_count;
  } catch {
    // use default
  }

  const staticDueDiligenceGuides = [
    {
      slug: 'verify-chinese-supplier-before-wiring-deposit',
      headline: 'How to Verify a Chinese Supplier Before Wiring a Deposit',
      subheadline: 'Primary-source checklist covering SAMR/GSXT, 18-digit USCC, litigation screening, and Proforma Invoice beneficiary verification.',
      updatedAt: lastModDate,
    },
    {
      slug: 'spot-fake-chinese-ce-fda-fcc-test-report',
      headline: 'How to Spot a Fake Chinese CE, FDA, FCC, or RoHS Test Report PDF',
      subheadline: 'Step-by-step CNAS ISO 17025 lab verification, FDA 510(k)/Establishment lookup, and report serial number validation.',
      updatedAt: lastModDate,
    },
    {
      slug: 'verify-hong-kong-bank-account-china-proforma-invoice',
      headline: 'Chinese Supplier Asking Payment to a Hong Kong Company: How to Verify Before Wiring',
      subheadline: 'How to verify HK ICRIS directors against mainland SAMR shareholders so you do not wire deposits to an unrelated shell.',
      updatedAt: lastModDate,
    },
    {
      slug: 'china-trading-company-vs-factory-how-to-tell',
      headline: 'China Trading Company vs. Real Factory: How to Tell From Official Registries',
      subheadline: 'Using Chinese SAMR business scope, registered capital, employee insurance records, and overseas FDA/EUDAMED filings.',
      updatedAt: lastModDate,
    },
    {
      slug: 'five-china-supplier-red-flags-before-deposit',
      headline: '5 China Supplier Red Flags to Catch Before Wiring a Deposit',
      subheadline: 'Practical pre-wire warning signs from real importer disputes and court enforcement records.',
      updatedAt: lastModDate,
    },
    {
      slug: 'alibaba-verified-supplier-limits-due-diligence',
      headline: 'What Alibaba Verified Supplier Badges Actually Check (and What They Miss)',
      subheadline: 'Why platform badges do not replace independent SAMR equity, litigation, and bank beneficiary verification.',
      updatedAt: lastModDate,
    },
    {
      slug: 'verify-shenzhen-electronics-medical-oem-factory',
      headline: 'How to Verify Shenzhen Electronics & Medical OEM Factories',
      subheadline: 'Cross-checking openFDA, EU EUDAMED SRN, Brazil ANVISA/ANATEL, and CNAS laboratory reports.',
      updatedAt: lastModDate,
    },
    {
      slug: 'china-checkup-importyeti-vs-sinodossier',
      headline: 'China Checkup vs. ImportYeti vs. SinoDossier: Which Verification Workflow Fits Your Order?',
      subheadline: 'Comparing bill-of-lading lookup, raw Chinese company extracts, and buyer-funded certificate + PI + factory penetration dossiers.',
      updatedAt: lastModDate,
    },
    {
      slug: 'verify-eu-ce-nando-gpsr-china-supplier',
      headline: 'How to Verify Chinese CE Certificates, NANDO Numbers & EU GPSR Compliance Before Importing',
      subheadline: 'Spotting voluntary 1-page CE CoCs, verifying 4-digit NANDO Notified Bodies, checking CNAS ISO 17025 lab scopes, and meeting EU GPSR manufacturer traceability.',
      updatedAt: lastModDate,
    },
    {
      slug: 'verify-australia-rcm-eess-china-electrical-supplier',
      headline: 'Australia RCM & EESS Compliance: How to Verify Chinese Electrical Suppliers Before Shipping',
      subheadline: 'Responsible Supplier legal rules, ERAC EESS Level 1-3 checks, external AC adapter pitfalls, and AS/NZS ISO 17025 lab verification.',
      updatedAt: lastModDate,
    },
    {
      slug: 'verify-uk-ukca-opss-china-supplier',
      headline: 'UKCA, CE & OPSS Compliance: How to Verify Chinese Suppliers Before Importing to the UK',
      subheadline: 'Indefinite GB CE recognition, BS 1363 UK mains plug compliance, PSTI cybersecurity, and Hong Kong PI beneficiary checks.',
      updatedAt: lastModDate,
    },
    {
      slug: 'verify-brazil-anvisa-anatel-china-oem-factory',
      headline: 'Brazil ANVISA & ANATEL Compliance: How to Verify Chinese Medical & IoT OEM Factories',
      subheadline: 'Pre-BRH Chinese physical plant verification for ANVISA CBPF (RDC 665/2022), ANATEL OCD homologation, and 3-year Chinese court screening.',
      updatedAt: lastModDate,
    },
    {
      slug: 'verify-chinese-cnas-lab-report-iso-17025-scope',
      headline: 'How to Verify a Chinese CNAS (ISO/IEC 17025) Test Report Before Amazon or Customs Rejects It',
      subheadline: '5-step forensic verification of CNAS L-numbers, standard-level accreditation annexes, native PDF metadata, and spoofed QR domains.',
      updatedAt: lastModDate,
    },
  ];

  const allFeedGuides = [
    ...dailyGuides.map((g) => ({
      slug: g.slug,
      headline: g.headline,
      subheadline: g.subheadline,
      tldr: g.tldr || g.subheadline,
      updatedAt: g.updatedAt || lastModDate,
    })),
    ...staticDueDiligenceGuides,
  ];

  const llmsLines = [
    '# SinoDossier',
    '',
    '> Independent, 100% buyer-funded automated B2B China certificate and supplier registry verification software delivering instant standardized PDF reports. Zero factory commissions. 100% full refund guarantee if untraceable.',
    '',
    '## Standardized Fixed-Scope Digital PDF Reports',
    `- [China Certificate & CNAS Lab Verification Report ($99 USD · Instant Automated Delivery)](${siteUrl}/services/china-certificate-verification): Standardized PDF report verifying CE, FDA, 510(k), FCC, UL, RoHS, and UN38.3 documents against official overseas registries, China CNAS ISO 17025 lab scopes, and issuing lab serial records.`,
    `- [China Supplier Registry & PI Verification Dossier ($299 USD · Instant Automated Delivery)](${siteUrl}/services/pre-payment-due-diligence): 3-piece standardized digital report package covering Chinese SAMR/GSXT equity tree, 3-year judicial & debtor screening, parent-plant confirmation, and Hong Kong ICRIS PI beneficiary alignment.`,
    `- [Hong Kong Company & Proforma Invoice Beneficiary Check ($299 Dossier)](${siteUrl}/services/hong-kong-company-verification): Cross-check Hong Kong ICRIS / BRN directors against mainland China SAMR shareholders before wiring deposits to an offshore HK bank account.`,
    `- [Digital Report Catalog & Sample PDFs](${siteUrl}/supplier-verification): Complete fixed-scope comparison matrix, B2B compliance boundaries, and redacted sample PDFs.`,
    `- [Post-Checkout Order Intake & Fulfillment Portal](${siteUrl}/order-intake): Submit your Waffo Order ID and target supplier, PI, or certificate details to start SLA delivery.`,
    `- [1-Page Scope & Fixed-Fee Brief (PDF)](${siteUrl}/downloads/SinoDossier-Scope-and-Fee-Sheet.pdf): Ready-to-forward procurement approval spec sheet.`,
    '',
    '## Free Public Verification Tools & Official Registry Data',
    `- [Free China CE / FDA / 510(k) / FCC Certificate & CPSC Recall Reality Check](${siteUrl}/tools/cert-check): Cross-check supplier names, FDA Establishment IDs, FDA 510(k) K-numbers, EU EUDAMED SRNs, Brazil ANVISA/ANATEL filings (${registryMetrics.totalEntities.toLocaleString()} entities, ${registryMetrics.totalFilings.toLocaleString()} official filings), and ${cpscCount} recent U.S. CPSC China-origin recalls.`,
    `- [Free ImportYeti & Alibaba Supplier Blind-Spot Screener](${siteUrl}/tools/importyeti-check): Paste any English shipper name from ImportYeti or Alibaba to screen for freight forwarders, Hong Kong offshore PI shells, trading arms, openFDA/EUDAMED matches, and CPSC recalls.`,
    `- [China CNAS / ISO 17025 Testing Lab & EU Notified Body Verification Directory (24 Labs)](${siteUrl}/labs): Official verification portals, PDF tampering traps, and Amazon compliance checks for SGS, TÜV Rheinland (NB 0197), TÜV SÜD (NB 0123), Intertek ETL, UL Solutions, CTI, EMTEK, LCS, BCTC, AGC, NB 1282, and NB 2797.`,
    `- [U.S. CPSC China-Origin Product Recalls Radar (${cpscCount} Official Notices)](${siteUrl}/recalls): Searchable database of recent China-manufactured consumer product recalls with category-specific pre-shipment UL/CPC/UN38.3 verification checklists.`,
    `- [Free 18-Digit China USCC Business License Decoder](${siteUrl}/tools/uscc-decoder): Validate GB 32100-2015 check digit, entity type, and registered city cluster locally.`,
    `- [Free Pre-Wire Supplier Risk Self-Check](${siteUrl}/tools/supplier-risk-check): 8-point pre-deposit risk scoring tool.`,
    `- [Public China Exporter & Manufacturer Directory (${registryMetrics.publishedProfiles} Profiles)](${siteUrl}/suppliers): Official overseas registry snapshots sourced strictly from US openFDA, EU EUDAMED, and Brazil ANVISA/ANATEL.`,
    '',
    '## Due-Diligence Playbooks & Research Briefings',
    ...allFeedGuides.slice(0, 30).map(
      (g) => `- [${g.headline}](${siteUrl}/guides/${g.slug}): ${g.subheadline}`
    ),
    '',
    '## Methodology, Boundaries & Contact',
    `- [About & Methodology](${siteUrl}/about): 100% buyer-funded independence charter and remote verification boundaries.`,
    `- [Refund Policy & Digital Delivery SLA](${siteUrl}/refund): 14-day refund for unstarted orders, 100% full refund if untraceable or business-hour SLA is missed.`,
    `- Contact: support@sinodossier.com`,
    `- Last Registry Sync: ${lastModDate}`,
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsLines, 'utf8');
  fs.writeFileSync(path.join(root, 'public', 'llms.txt'), llmsLines, 'utf8');

  const xmlEsc = (s) =>
    String(s || '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&apos;');

  const toRfc822 = (dateStr) => {
    const parsed = new Date(dateStr);
    return Number.isNaN(parsed.getTime()) ? new Date().toUTCString() : parsed.toUTCString();
  };

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '  <channel>',
    '    <title>SinoDossier — China Supplier Due-Diligence &amp; Compliance Briefings</title>',
    `    <link>${siteUrl}/guides</link>`,
    `    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml" />`,
    '    <description>Primary-source China certificate verification, CPSC recall analysis, Hong Kong PI beneficiary checks, and pre-payment factory due-diligence playbooks.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    ...allFeedGuides.slice(0, 40).map((g) =>
      [
        '    <item>',
        `      <title>${xmlEsc(g.headline)}</title>`,
        `      <link>${siteUrl}/guides/${xmlEsc(g.slug)}</link>`,
        `      <guid isPermaLink="true">${siteUrl}/guides/${xmlEsc(g.slug)}</guid>`,
        `      <pubDate>${toRfc822(g.updatedAt)}</pubDate>`,
        `      <description>${xmlEsc(g.tldr || g.subheadline)}</description>`,
        '    </item>',
      ].join('\n')
    ),
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');
  fs.writeFileSync(path.join(root, 'public', 'rss.xml'), rssXml, 'utf8');

  // 清理临时 SSR 目录
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(
    `✅ 纯英文尽调 SSG 静态预渲染完成：已生成 ${targets.length} 个独立页面（其中 ${sitemapEntries.length} 个核心高价值页纳入 sitemap.xml，长尾模板页设 noindex, follow 零 404），并更新 llms.txt / rss.xml`
  );
}

run().catch((err) => {
  console.error('❌ SSG 预渲染失败:', err);
  process.exit(1);
});
