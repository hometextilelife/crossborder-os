# SinoDossier 双支付通道与 Waffo Pancake 备用收款手册

当前站点采用**主备 Merchant of Record (MoR) 热切换架构**（配置源码位于 `src/config/checkout.ts`）：
- **默认主通道**：`creem`（Creem 审核期间前台仅展示 Creem，不暴露任何备用渠道文案，避免 MoR 条款冲突）。
- **已就绪备用通道**：`waffo`（**Waffo Pancake / Waffo.com Limited**，`https://www.waffo.ai`）。

---

## 一、两套渠道商品对照表

| SKU | 统一商品名称 | 价格 | Creem Live Product ID | Waffo Pancake Product ID | Return / Success URL |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `$99` | `China Certificate & CNAS Lab Verification Report` | `$99.00` One-time | `prod_rGxLz4PSr43jmlvcDioks` | `PROD_7gNSm1OPANgTfXTnjNcKOV` | `https://www.sinodossier.com/order-intake?plan=cert-audit` |
| `$299` | `China Supplier Registry & PI Verification Dossier` | `$299.00` One-time | `prod_1h2XieMWeQ1Nz3Ka6VFwyI` | `PROD_6xx2a4SPa4kQrsOIEtpODa` | `https://www.sinodossier.com/order-intake?plan=pilot-single` |

### 商店元数据
- **Creem Store**：`SinoDossier` · `sto_7EIl2XP4XRRKT8qS4nK0Om`
- **Waffo Pancake Store**：`SinoDossier` · `STO_0DTTtfIBJisv3ZoX1QE2TL` · Slug: `sinodossier-8jljb44n`
  - 管理后台：`https://pancake.waffo.ai/merchant/dashboard/STO_0DTTtfIBJisv3ZoX1QE2TL/products`
  - Waffo Buyer Terms：`https://www.waffo.ai/en/buyer-terms`
  - Waffo Privacy Policy：`https://www.waffo.ai/en/privacy`

---

## 二、如何一键切换到 Waffo Pancake（10 秒生效）

如果 Creem 审核被拒或希望直接启用 Waffo Pancake 收款：

1. **在 Waffo Pancake 后台发布商品到生产模式**
   - 打开 `https://pancake.waffo.ai/merchant/dashboard/STO_0DTTtfIBJisv3ZoX1QE2TL/products`
   - 完善商店信息（网址 `https://www.sinodossier.com`、支持邮箱 `support@sinodossier.com`）与提款账户（已有同账号下 `DropShipAtlas` 的 KYC/提款资料可直接复用）
   - 将两个商品点击「发布」同步至生产模式（若生产模式生成的 Product ID 与测试模式不同，在下方环境变量覆盖即可）。

2. **在 Vercel 配置环境变量并重新发布**
   ```bash
   # 切换生效通道为 Waffo
   vercel env add VITE_PAYMENT_PROVIDER production
   # 输入: waffo

   # （如生产模式 Product ID 变更，可选覆盖结账链接）
   # vercel env add VITE_WAFFO_CHECKOUT_CERT99 production
   # vercel env add VITE_WAFFO_CHECKOUT_DOSSIER299 production

   # 重新构建并发布生产环境
   vercel --prod --yes
   ```

3. **切换后自动生效的模块**
   - 首页、`/supplier-verification`、3 个 `/services/*` 专题页、`/order-intake` 的全部购买按钮链接自动指向 Waffo Pancake 结账页；
   - 账单徽章、Buyer Terms（`waffo.ai/en/buyer-terms`）、Privacy Policy（`waffo.ai/en/privacy`）和 Customer Portal 链接全部自动切换为 Waffo Pancake。

4. **随时切回 Creem**
   - 将 Vercel 环境变量 `VITE_PAYMENT_PROVIDER` 改回 `creem`（或删除该变量）后执行 `vercel --prod --yes` 即可。
