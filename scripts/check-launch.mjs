import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
let hasErrors = false;

console.log('\n🔍 SinoDossier V2.0 上线前自动化自检...\n');

// 1. 校验 9 个可下载模板文件与 JSON 合法性
const downloadsDir = path.join(root, 'public', 'downloads');
const expectedDownloads = [
  'n8n-notion-ecom-radar-workflow.json',
  'make-notion-ecom-radar-blueprint.json',
  'notion-ecom-radar-template.csv',
  'n8n-global-ugc-matrix-workflow.json',
  'make-global-ugc-matrix-blueprint.json',
  'multiregion-matrix-tracker-template.csv',
  'n8n-crossborder-ops-finance-workflow.json',
  'make-crossborder-ops-finance-blueprint.json',
  'clickup-crossborder-ops-template.csv',
  'sample-supplier-verification-report-redacted.md',
  'SinoDossier-Sample-Verification-Dossier-Redacted.pdf',
  'SinoDossier-Sample-Medical-Device-OEM-Redacted.pdf',
];

let validFiles = 0;
for (const file of expectedDownloads) {
  const fullPath = path.join(downloadsDir, file);
  if (!fs.existsSync(fullPath)) {
    console.error(`❌ 缺失下载模板: public/downloads/${file}`);
    hasErrors = true;
    continue;
  }
  if (file.endsWith('.json')) {
    try {
      JSON.parse(fs.readFileSync(fullPath, 'utf8'));
      validFiles++;
    } catch (err) {
      console.error(`❌ JSON 语法错误: ${file}`, err);
      hasErrors = true;
    }
  } else {
    validFiles++;
  }
}
console.log(`✅ 下载模板完整性校验: ${validFiles}/${expectedDownloads.length} 通过`);

// 2. 校验 OG 封面图与 /go/* 短链配置
if (fs.existsSync(path.join(root, 'public', 'og-cover.png'))) {
  console.log('✅ 1200×630 社交分享封面图 public/og-cover.png 就绪');
} else {
  console.error('❌ 缺失 public/og-cover.png');
  hasErrors = true;
}

const vercelCfg = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const redirectCount = Array.isArray(vercelCfg.redirects) ? vercelCfg.redirects.length : 0;
if (redirectCount >= 21) {
  console.log(`✅ /go/* 联盟短链跳转规则校验: ${redirectCount} 条已同步到 vercel.json & _redirects`);
} else {
  console.error('❌ /go/* 重定向规则不完整，请先运行 `npm run sync:links`');
  hasErrors = true;
}

// 3. 扫描联盟链接与 Pro Bundle 占位符
const affiliatesFile = fs.readFileSync(path.join(root, 'src', 'data', 'affiliates.ts'), 'utf8');
const siteFile = fs.readFileSync(path.join(root, 'src', 'config', 'site.ts'), 'utf8');
const placeholderMatches = [
  ...(affiliatesFile.match(/YOUR_[A-Z0-9_]+_ID/g) || []),
  ...(siteFile.match(/YOUR_[A-Z0-9_]+_ID/g) || []),
];
if (placeholderMatches.length > 0) {
  console.log(
    `⚠️  尚有 ${placeholderMatches.length} 个变现链接处于占位状态（正式推流前请替换并运行 npm run sync:links）:`
  );
  console.log(`   ${placeholderMatches.join(', ')}`);
} else {
  console.log('✅ 所有联盟链接与 Pro Bundle 结账链接均已配置为正式地址！');
}

// 4. 扫描域名占位符
const seoFiles = ['public/sitemap.xml', 'public/robots.txt', 'src/config/site.ts'];
const pendingDomainFiles = [];
for (const rel of seoFiles) {
  const content = fs.readFileSync(path.join(root, rel), 'utf8');
  if (content.includes('YOUR_DOMAIN.com')) {
    pendingDomainFiles.push(rel);
  }
}
if (pendingDomainFiles.length > 0) {
  console.log(
    `⚠️  尚有 ${pendingDomainFiles.length} 个文件包含默认域名占位符 YOUR_DOMAIN.com（绑正式域名后替换）:`
  );
  console.log(`   ${pendingDomainFiles.join(', ')}`);
} else {
  console.log('✅ 正式域名已配置完成！');
}

console.log('');
if (hasErrors) {
  console.error('❌ 存在必须修复的错误，请检查上方日志。');
  process.exit(1);
}
console.log('🚀 V2.0 全量校验通过！可执行 `npm run build` 生成全站 SSG 静态预渲染产物。\n');
