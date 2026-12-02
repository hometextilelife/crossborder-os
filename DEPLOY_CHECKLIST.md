# CrossBorderOS 正式上线 & 变现检查清单

按以下 5 步走完，即可将本地项目转为正式赚美元的海外联盟独立站：

---

## 第 1 步：推送代码并免费上线（5 分钟）

推荐使用 **Cloudflare Pages** 或 **Vercel**（均有慷慨的免费商用额度）：

1. 在 GitHub 创建一个新仓库（如 `crossborder-os`），推送本地代码：
   ```bash
   git remote add origin https://github.com/你的用户名/crossborder-os.git
   git branch -M main
   git push -u origin main
   ```
2. 登录 **Vercel** 或 **Cloudflare Pages** 导入仓库：
   - Build Command: `npm run build`
   - Output Directory: `dist`
3. 绑定一个易记的英文域名（如 `crossborderos.com` / `ecomskillstack.io`）。

---

## 第 2 步：替换正式域名与环境变量（3 分钟）

1. 在 `public/sitemap.xml` 和 `public/robots.txt` 中将 `YOUR_DOMAIN.com` 替换为你的正式域名。
2. 在 Vercel / Cloudflare Pages 后台配置环境变量（参考 `.env.example`）：
   - `VITE_SITE_URL=https://你的正式域名`
   - `VITE_GA_ID=G-你的GA4衡量ID`（自动开启联盟点击、下载与 SKILL 复制事件追踪）
   - `VITE_NEWSLETTER_ENDPOINT=你的beehiiv或Formspree表单端点`
3. 将 `https://你的正式域名/sitemap.xml` 提交到 **Google Search Console** 和 **Bing Webmaster Tools**。

---

## 第 3 步：集中过审高佣金联盟账号（15 分钟）

拿着上线后的正式域名按优先级集中申请：
1. **PartnerStack（一次申 6 家）**：Notion、ClickUp、monday.com、n8n、ElevenLabs、Payoneer
2. **Impact（跨境大头）**：Shopify、Helium 10
3. **FirstPromoter & Dub Partners**：Apify（FirstPromoter）、Firecrawl & Lindy（Dub）
4. **官网直营 / 秒开高佣**：
   - Make.com（后台直接开 35%）
   - beehiiv（50%–60%）
   - AdsPower（30%）/ Multilogin
   - Pipiads（20% 终身）
   - Hostinger（40%+）
   - HeyGen（35%）/ Gumloop（20%）
   - Wise Business（Partnerize 永久 Cookie）

---

## 第 4 步：填入追踪链接并跑自检脚本（2 分钟）

1. 打开 `src/data/affiliates.ts`，将每个工具的 `url` 改为你的真实推广链接。
2. 运行自检脚本确认无遗漏占位符、模板文件全量通过：
   ```bash
   npm run check:launch
   npm run build
   ```
3. `git commit && git push` 自动触发线上更新。

---

## 第 5 步：按 7 天排期发社媒引流

直接打开 `docs/social-scripts.md`，按内置的 **7 天错峰首发排期表** 在 YouTube Shorts、TikTok、X (Twitter)、Pinterest 与 Reddit 发布内容，导流至你的 3 个蓝图页、5 篇对比页和 2 个免费交互工具！
