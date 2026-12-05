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

  for (const target of targets) {
    const {
      html,
      locale,
      urlPath,
      title,
      description,
      fullUrl,
      ogImageUrl,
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
      `<link rel="canonical" href="${escapeAttr(fullUrl)}" />`,
      ...hreflangTags,
      `<meta property="og:site_name" content="SinoDossier" />`,
      `<meta property="og:title" content="${escapeAttr(title)}" />`,
      `<meta property="og:description" content="${escapeAttr(description)}" />`,
      `<meta property="og:type" content="website" />`,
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

    sitemapEntries.push({
      loc: fullUrl,
      priority: target.baseRoute === '/' ? (locale === 'en' ? '1.0' : '0.9') : '0.85',
    });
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

  // 自动生成包含全部预渲染 URL（含 lastmod）的 sitemap.xml（同步写入 dist/ 与 public/）
  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries.map(
      (e) =>
        `  <url>\n    <loc>${escapeAttr(e.loc)}</loc>\n    <lastmod>${escapeAttr(lastModDate)}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
    ),
    '</urlset>',
    '',
  ].join('\n');

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemapXml, 'utf8');

  // 清理临时 SSR 目录
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(
    `✅ 纯英文尽调 SSG 静态预渲染完成：已生成 ${targets.length} 个独立页面（含 canonical、OG 图与 JSON-LD）并更新 sitemap.xml`
  );
}

run().catch((err) => {
  console.error('❌ SSG 预渲染失败:', err);
  process.exit(1);
});
