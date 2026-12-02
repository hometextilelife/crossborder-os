import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
let hasErrors = false;

console.log('\n🔍 CrossBorderOS 上线前自动化自检...\n');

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

// 2. 扫描联盟链接占位符（提醒上线前替换）
const affiliatesFile = fs.readFileSync(path.join(root, 'src', 'data', 'affiliates.ts'), 'utf8');
const placeholderMatches = affiliatesFile.match(/YOUR_[A-Z0-9_]+_ID/g) || [];
if (placeholderMatches.length > 0) {
  console.log(
    `⚠️  尚有 ${placeholderMatches.length} 个联盟链接处于占位状态（上线后请到 src/data/affiliates.ts 替换）:`
  );
  console.log(`   ${placeholderMatches.join(', ')}`);
} else {
  console.log('✅ 所有联盟链接均已替换为正式追踪链接！');
}

// 3. 扫描域名占位符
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
console.log('🚀 基础完整性校验通过！可以执行 `npm run build` 构建上线。\n');
