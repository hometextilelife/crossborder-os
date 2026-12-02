# CrossBorderOS — 海外 AI Agent × 效率软件 × 跨境工具 联盟独立站

面向全球跨境卖家（Shopify / TikTok Shop / Amazon FBA）的生产级 **AI Skill 与自动化蓝图联盟独立站**。

### 核心能力一览
- **3 大完整高转化蓝图页（全部 Live）**：带交互式架构演示、实时模拟预览器、`SKILL.md` 一键复制/下载、三层高佣金联盟卡片与 GEO 成本表
- **2 大免费 SEO/GEO 交互小工具**：
  - `/tools/calculators`：跨境利润/保本 ROAS/银行汇损计算器 + AI 工具栈成本对比器
  - `/tools/skill-generator`：跨境专属 `SKILL.md` 在线生成器（实时生成 + 智能推荐工具栈）
- **5 篇高购买意图品牌对比页（`/compare`）**：Make vs n8n、AdsPower vs Multilogin、Notion vs ClickUp、Apify vs Firecrawl、Wise vs Payoneer
- **20 款高佣金工具集中配置**：修改 `src/data/affiliates.ts` 一处即全站生效
- **9 个可直链下载的真实模板**（`public/downloads/`）：3 套 n8n JSON + 3 套 Make Blueprint JSON + 3 套 Notion/ClickUp/Matrix CSV
- **完整 SEO/GEO & 变现运营基建**：动态 Meta/OG/Canonical、GA4 事件埋点（联盟点击/下载/复制）、`sitemap.xml`、`robots.txt`（放行 AI 搜索爬虫）、FTC 披露页、上线自检脚本 `npm run check:launch` 与 `docs/social-scripts.md` 全平台引流脚本库

---

### 常用命令

```bash
npm install          # 安装依赖
npm run dev          # 本地开发预览
npm run check:launch # 上线前自动化自检（校验JSON模板 + 扫描未替换联盟链接/域名）
npm run build        # 生产构建（TypeScript 严格校验 + Vite 打包输出 dist/）
```

详细上线与联盟过审流程见 [`DEPLOY_CHECKLIST.md`](./DEPLOY_CHECKLIST.md)。
