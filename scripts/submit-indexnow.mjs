import fs from 'node:fs';
import path from 'node:path';

/**
 * 将 public/sitemap.xml 中的全部 632 个正式 URL 一键推送到 IndexNow（Bing / ChatGPT Search / Yandex）。
 * 使用方式：node scripts/submit-indexnow.mjs
 */
const INDEXNOW_KEY = '8f4c2a9e7b1d4065a3e8c9f2d6b1470a';
const HOST = 'www.sinodossier.com';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;

const sitemapPath = path.join(process.cwd(), 'public', 'sitemap.xml');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const urlList = Array.from(sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g), (m) => m[1].trim()).filter(
  Boolean
);

if (urlList.length === 0) {
  console.error('❌ 未在 public/sitemap.xml 中找到任何 URL');
  process.exit(1);
}

console.log(`📡 准备向 IndexNow 推送 ${urlList.length} 个 URL（keyLocation: ${KEY_LOCATION}）...`);

const payload = {
  host: HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList,
};

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

const text = await res.text();
console.log(`IndexNow 响应状态: HTTP ${res.status} ${res.statusText}`);
if (text) console.log('响应正文:', text.slice(0, 300));

if (res.status === 200 || res.status === 202) {
  console.log(`✅ 成功推送全部 ${urlList.length} 个页面至 IndexNow（Bing / ChatGPT Search 索引通道）！`);
} else {
  console.error('⚠️ IndexNow 推送返回非 200/202 状态，请检查 key 文件是否已在线上生效。');
  process.exit(1);
}
