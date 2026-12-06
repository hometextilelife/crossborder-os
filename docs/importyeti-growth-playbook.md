# SinoDossier × ImportYeti 增长借鉴与 Reddit 社区冷启动实战手册

> 本文档对应本次已落地到 `sinodossier.com` 的 6 大产品与增长升级，重点提供可直接执行的 **Reddit Build-in-Public + 免费排雷获客 SOP**、4 套高互动英文原帖模板及买家侧生态合作话术。

---

## 一、本次已落地到代码库的 6 大核心能力清单

1. **多维 pSEO 矩阵扩充（CNAS / EU Notified Body 实验室核验目录）**
   - 路由：`/labs` + 24 个独立 SSG 静态预渲染详情页 `/labs/:slug`（覆盖 SGS、TÜV Rheinland NB 0197、TÜV SÜD NB 0123、Intertek ETL、Bureau Veritas、UL Solutions、DEKRA NB 0344、Eurofins、CTI 华测、CVC 威凯、CCIC 中检、CQC、Pony 谱尼、GRGTest 广电计量、DGM 锂电鉴定、EMTEK 信测、LCS 立讯、BCTC 倍测、AGC 鑫宇环、STS 德普华、Anbotek 安博、NCT 诺测、ECM NB 1282、BSI NB 2797）。
   - 每个详情页均输出独立 SEO Title/Description、BreadcrumbList 与 `FAQPage` JSON-LD，自动写入 `sitemap.xml` 与 `llms.txt`。
2. **ImportYeti / Alibaba 盲区截流工具**
   - 路由：`/tools/importyeti-check`（支持 URL 参数 `?supplier=...` 预填）。
   - 功能：粘贴任意英文抬头即刻输出 4 维诊断（货代/香港离岸/贸易壳/制造信号识别 + 4,874 实体公开监管碰撞 + 300 条美国 CPSC 召回碰撞 + ImportYeti vs SinoDossier 6 大盲区对照表）。
3. **实体归一化模糊检索升级（Global Entity Resolution）**
   - 升级 `src/data/certRegistry.ts` 与 `src/components/CommandSearch.tsx`（⌘K）：自动剥离 `Co., Ltd.`、`Limited`、`Inc.` 等法律后缀噪音，支持乱序多词匹配；⌘K 全局搜索现已同时覆盖 **4,874 官方备案实体 + 24 家检测实验室 + 300 条 CPSC 召回 + 尽调指南 + 编号格式自动识别**。
4. **供应商详情页“公开可见 vs 境内黑盒”可视化雷达**
   - 升级 `/suppliers/:slug`：新增 2/8 覆盖度进度条、US/EU/BR 公开状态灯、6 项中国境内锁定风控点（实缴资本、社保人数、结构 B 股权穿透、3 年法院/司法拍卖、香港 PI 账户、CNAS 实验室范围），并联动 `/tools/importyeti-check`。
5. **免费公开监管/召回异动提醒（Creem 合规留存闭环）**
   - 在 `/suppliers/:slug` 与 `/tools/importyeti-check` 嵌入 100% 免费的 **Public Registry & Recall Watchlist Alert** 表单，复用 `/api/inquiry`（`type: 'supplier_watchlist_alert'` / `'free_watchlist_alert'`），不触碰 Creem 审核模式下的订阅红线，同时沉淀高意向买家邮箱。
6. **买家侧生态合作通道（严守零工厂佣金红线）**
   - 在 `/about` 联系面板新增 `Buyer-Side Partner (QC / Legal / Freight)` 专属通道（`type: 'buyer_partner'`），仅对接第三方验货机构（PSI/QC）、货代/清关行、跨境法务与独立采购顾问，公开声明绝不接受工厂付费推广。

---

## 二、借鉴 Dave Applegate（ImportYeti）的 4 周 Reddit 社区冷启动打法

### 核心原则（绝对不要发硬广！）
- **身份定位**：独立做中国供应链数据与合规核验的建造者 / 双语尽调研究者，**绝不自称“销售”或发推广链接**。
- **社区选点（精准高意向 Subreddits）**：
  1. `r/FulfillmentByAmazon`（亚马逊卖家，最怕假 CE/FDA/UL/CPC 报告导致封店与库存冻结）
  2. `r/ecommerce` / `r/Shopify`（独立站与 DTC 品牌，最怕首单 $10k–$100k 定金被贸易壳或香港离岸账户骗）
  3. `r/supplychain` / `r/ImportExport`（专业采购与进口商，高度认可 ImportYeti 互补工作流）
  4. `r/Entrepreneur` / `r/sourcing`（新手找厂人群，高频讨论 Alibaba 和 ImportYeti）
- **链接投放纪律**：
  - 帖子正文以 **100% 干货 + 真实结构化案例** 为主，不强塞付费链接；
  - 仅在合适位置作为“免费工具/官方查询清单”自然提及（或放在评论区回复用户提问时附上 `/tools/importyeti-check`、`/tools/cert-check`、`/labs`）。

---

### 第 1 周：蹭 ImportYeti 流量红利的“盲区拆解贴”
- **目标板块**：`r/FulfillmentByAmazon`、`r/ecommerce`
- **标题建议**：`I analyzed 50+ "factories" buyers found on ImportYeti & Alibaba — here are the 4 red flags U.S. bills of lading can't show you`
- **英文原帖模板（可直接微调发布）**：

```text
ImportYeti is honestly one of the best free sourcing tools out there for finding U.S. sea-freight shippers.

The problem is that a lot of newer importers treat a U.S. Bill of Lading as proof that a supplier is a legitimate, financially healthy factory — and then get burned right after wiring a 30% deposit.

After cross-checking dozens of Chinese suppliers against mainland Chinese corporate registries (SAMR/GSXT), court records, and lab databases, here are the 4 blind spots that show up over and over:

1. The "Shipper" on the manifest is actually a freight forwarder or NVOCC
Especially on LCL shipments, Chinese logistics consolidators routinely appear as Shipper of Record. You think you found a brand's OEM factory, when you actually found their forwarder.

2. Structure B (Factory Export Subsidiary) vs. Structure C (Unlinked Broker)
Seeing "Ningbo X Imp & Exp Co., Ltd." with 4 employees and 0 RMB paid-in capital doesn't automatically mean scam — plenty of real factories invoice through a small export arm. The ONLY way to tell the difference is checking Chinese shareholder linkage to see if the same controlling owners hold the actual industrial-park manufacturing plant.

3. Hong Kong PI bank mismatch
Quote comes from a Shenzhen factory, Proforma Invoice asks you to wire $30k to an unrelated "Kowloon Global Trading Limited" in Hong Kong. U.S. customs manifests don't show HK ICRIS directors vs. mainland shareholders.

4. Borrowed / Photoshopped CE, FDA, FCC & UL PDFs
Even real factories sometimes send an upstream OEM's FDA 510(k) number or a 1-page "CE Certificate of Compliance" from a lab whose CNAS ISO 17025 accreditation doesn't cover that standard.

Quick DIY checks you can do yourself for free before wiring:
- Always ask for the exact 18-digit Chinese Unified Social Credit Code (USCC) — prefixes starting with 92 are individual sole proprietorships, not LLCs.
- Never trust a 1-page "FDA Certificate" (FDA does not issue decorative registration certificates; check openFDA directly).
- If they send a CNAS/SGS/TÜV/LCS/BCTC test report, verify the serial number on the lab's actual domain — not the QR link printed inside the PDF.

Happy to help: if anyone is currently vetting a supplier they found on ImportYeti or Alibaba and wants a quick sanity check on the naming pattern / public FDA-EUDAMED-CPSC signals, drop the generic details (or DM if confidential) and I'll share what I see.
```

---

### 第 2 周：Amazon 卖家痛点核弹 —— “假证书 & 深圳实验室防踩坑”贴
- **目标板块**：`r/FulfillmentByAmazon`、`r/AmazonSeller`
- **标题建议**：`Why "genuine-looking" Chinese CE, UL, FCC & CPC test reports still get Amazon listings suspended (and how to verify them in 5 minutes)`
- **核心动作**：
  - 拆解 3 个最常见的真实踩坑模式（1 页纸自愿性 CE 证明 vs 完整 ISO 17025 报告；EU NB 1282 NANDO 指令超范围误用；电池电芯 UN38.3 冒充整包 UN38.3）。
  - 在评论区有人问“SGS / TÜV / CTI / LCS / BCTC 怎么查真假”时，自然分享对应的 `/labs/<slug>` 官方核验指南页链接。

---

### 第 3 周：免费互动 AMA —— “帮评论区前 5 位卖家免费初筛中国供应商 / 证书”
- **目标板块**：`r/sourcing`、`r/Entrepreneur`、`r/ImportExport`
- **标题建议**：`Free sanity check: Drop a Chinese testing lab name, FDA 510(k) #, or supplier naming pattern you're unsure about — I'll check the official public signals for the first 5 commenters`
- **执行 SOP**：
  1. 严格保护隐私：提醒用户不要在公开评论区发私人邮箱/银行账号，只需发检测机构名、证书编号格式或公司名类型；
  2. 每条回复都给足诚意（列出官方查询入口、客观红旗点、下一步该向工厂要什么文件）；
  3. 遇到确实需要中国境内 SAMR 股权穿透或人工联系中国实验室核验 PDF 编号的复杂案例，回复里诚实说明“公开库只能查到这里，如果你需要查中国工商实缴、法院被执行或人工找 CNAS 实验室核实报告编号，可以私信或看我们主页工具”。

---

### 第 4 周：数据型吃瓜 + 风险简报贴（复用 CPSC 召回数据）
- **目标板块**：`r/FulfillmentByAmazon`、`r/ecommerce`
- **标题建议**：`I indexed 300 recent U.S. CPSC recalls of China-made products — here are the top 3 categories & compliance failures importers keep missing`
- **执行 SOP**：直接引用 `src/data/cpsc-recalls-cn.json` 与 `/guides` 每日数据简报中的真实统计数据（锂电池热失控、儿童用品/玩具铅含量与窒息风险、充电器/家电安全标准缺失），评论区附带免费 CPSC 召回检索入口 `/tools/cert-check`。

---

## 三、买家侧生态合作（外联模板）

**适用对象**：独立第三方验货机构（PSI/QC）、服务欧美亚马逊/DTC 买家的货代与清关行、跨境贸易律师、独立采购顾问（**严格排除任何中国工厂或供应商中介**）。

```text
Subject: Pre-wire China registry & CNAS lab check (complementing your on-site QC / freight work)

Hi [Name],

I run SinoDossier (sinodossier.com) — a 100% buyer-funded desk publishing standardized China supplier registry, HK PI beneficiary, and CNAS lab verification PDF reports ($99 / $299, zero factory commissions).

Many of our clients use us before wiring their initial 30% deposit to verify whether a supplier is a real plant vs. an unlinked broker and whether their CE/FDA/UL PDFs are genuine — and then immediately need a trusted on-site [QC inspector / freight forwarder / customs broker] before final balance shipment.

Would you be open to a simple, zero-kickback mutual recommendation link for buyers who ask us for [on-site PSI / freight / legal counsel] after their pre-wire check passes?

Best,
Wei Zhou
SinoDossier · support@sinodossier.com
```
