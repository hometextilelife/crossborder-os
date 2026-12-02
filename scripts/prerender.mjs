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
  const { ALL_ROUTES, renderRoute } = entryModule;
  const template = fs.readFileSync(templatePath, 'utf8');

  let renderedCount = 0;
  for (const route of ALL_ROUTES) {
    const { html, title, description, fullUrl, ogImageUrl, jsonLd } = renderRoute(route);

    const headBlock = [
      `<meta name="description" content="${escapeAttr(description)}" />`,
      `<link rel="canonical" href="${escapeAttr(fullUrl)}" />`,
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

    let pageHtml = template
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
      .replace(/<!--ssr-head-->[\s\S]*?<!--\/ssr-head-->/, headBlock)
      .replace('<!--ssr-outlet-->', html);

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf8');
    renderedCount++;
  }

  // 清理临时 SSR 构建目录
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`✅ SSG 静态预渲染完成：已生成 ${renderedCount} 个独立 SEO/GEO HTML 页面（含 OG 图与 JSON-LD）`);
}

run().catch((err) => {
  console.error('❌ SSG 预渲染失败:', err);
  process.exit(1);
});
