# SinoDossier — \$99 / \$299 付费订单零误差交付核验 SOP

> **适用产品**：
> - **Tier 1（\$99 · 24h）**：24-Hour China Certificate & CNAS Lab Audit（证书与实验室验真）
> - **Tier 2（\$299 · 48–72h）**：Full Factory Penetration, Court & Hong Kong PI Dossier（工厂股权穿透 + 司法 + 香港收款账户尽调）
> - **核心铁律**：宁可标注 `Unconfirmed / Requires On-Site Audit`，也绝不凭猜测或英文译名下结论；**每条核心事实必须附带官方源直链 + 带地址栏与时间戳的完整截图 + SHA-256 哈希**。

---

## 一、收单后 15 分钟：Verify-First 可追溯性预审（\$0 预付门禁）

1. **信息核对（只要满足任一项即可开查）**：
   - 客户提供的中文全称、18 位统一社会信用代码（USCC）、营业执照扫描件、PI（形式发票）、测试报告 PDF 或证书编号（CE / FDA 510(k) / FCC / UL / UN38.3 / CNAS 报告号）。
2. **锁定唯一法定主体（杜绝英文名张冠李戴）**：
   - 如果客户只给了英文名（如 `Shenzhen ABC Tech Co., Ltd.`），**必须先向客户索要 PI / 营业执照 / 官网或反查锁定唯一中文全称与 18 位 USCC**。
   - **绝对禁止**凭模糊英文名直接出报告。若完全无法锁定唯一中文法定主体，**直接告知客户无法追溯、不开票收款**（严格兑现 Verify-First 承诺）。
3. **保密与合规留痕**：
   - 建立独立加密案件目录 `cases/SD-YYYYMMDD-XXX/`；若客户有要求，回签 [SinoDossier-Standard-Mutual-NDA.pdf](file:///Users/zhouwei/.gemini/antigravity/scratch/crossborder-os/public/downloads/SinoDossier-Standard-Mutual-NDA.pdf)；在日历登记 **+30 天自动销毁客户原始文件**。

---

## 二、\$99「24h 证书 & CNAS 实验室核验」逐项操作清单（预计耗时 30–45 分钟）

### 第 1 步：核查检测机构真实性与认可范围（核心防假证环节）
| 核查项 | 官方直查门户 | 必核要点 | 常见造假红旗 |
| --- | --- | --- | --- |
| **中国 CNAS 实验室认可** | `https://las.cnas.org.cn/LAS_FQ/publish/externalQueryL1.jsp` | 输入报告封面 `CNAS Lxxxx` 编号，核对：① 实验室状态是否有效；② **认可检测能力范围**是否包含报告引用的标准（如 EN 62368、UL 4200A、IEC 62133） | 实验室真实存在，但只被认可测普通电器，却违规出具医疗/锂电池报告；或认可已暂停/撤销 |
| **中国 CMA 资质认定 / 强制认证** | 全国认证认可信息公共服务平台 `http://cx.cnca.cn/` | 核对实验室 CMA 编号及报告对应的 CCC / ISO 9001 / ISO 13485 证书是否真实有效（非暂停/注销） | 证书号查无此证、状态为“暂停/撤销”，或获证范围与采购产品完全不符 |
| **国际机构报告真伪** | SGS (`verify.sgs.com`) · TÜV Rheinland (`certipedia.com`) · TÜV SÜD (`tuvsud.com/en/services/product-certification/ps-cert`) · Intertek (`intertek.com/directories`) · UL (`iq.ulprospector.com`) | 输入报告编号 / 证书号 + 核对持证人名称、型号、签发日期 | 扫二维码跳到山寨域名（如 `sgs-verify-cn.top` 而非官方域名） |
| **欧盟 CE 公告机构（NB）** | 欧盟委员会 NANDO 数据库 `https://webgate.ec.europa.eu/single-market-compliance-space/#/notified-bodies` | 核对 4 位 NB 编号（如 `0123`、`2797`）是否被授权签发对应欧盟指令（MDR / Toy / LVD / EMC / Machinery） | 非欧盟公告机构（如某英国/意大利野鸡咨询公司）发的所谓“CE Certificate of Compliance” |
| **美国 FDA / 510(k) / FCC / CPSC** | openFDA 510(k) `https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm`<br>FDA 注册 `https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfRL/rl.cfm`<br>FCC OET EAS `https://apps.fcc.gov/oetcf/eas/reports/GenericSearch.cfm`<br>US CPSC 召回 `https://www.cpsc.gov/Recalls` | 核对 510(k) 持证人、批准日期、设备名称；核对 FCC Grantee 与内部拆机图是否匹配采购型号；筛查同品类/同厂是否有召回 | 拿别人的 510(k) K 号冒充自有；拿“FDA 注册证书花纸”冒充 510(k) 审批；FCC ID 属于另一款蓝牙模块 |

### 第 2 步：核对「持证主体 = 签约/收款主体」
- 对比证书上的 **Applicant / Manufacturer / Model Number** 与客户 PI 上的卖方抬头和产品型号：
  - 一致 → 标 `Verified Match`；
  - 证书持有人是另一家中国厂，而卖方是贸易公司 → 标 `Holder Mismatch (Requires OEM Authorization Letter)`，顺势建议客户 7 天内补差价 \$200 升级 \$299 全套工厂股权穿透！

### 第 3 步：PDF 元数据与实验室直拨复核
- 本地运行 `pdfinfo report.pdf` 检查 PDF 创建工具（若出现 `Adobe Photoshop`、`WPS 篡改痕迹` 或异常修改日期立即标红）；
- 对高风险国内第三方实验室报告，直接拨打 CNAS 官网公示的实验室座机（**绝不打报告PDF上自己印的手机号！**），报报告编号与签发日期核验真伪并记录通话时间与工号。

---

## 三、\$299「48–72h 全套工厂穿透 + 司法 + 香港 PI 核验」操作清单（预计耗时 60–90 分钟）

### 第 1 步：中国内地工商与股权穿透（Structure A / B / C 判定）
- **官方直查**：国家企业信用信息公示系统（`https://www.gsxt.gov.cn/`）+ 合法商用接口（见第四节）。
- **必核 6 项**：
  1. 法定中文全称、18 位 USCC、成立年限、登记状态（存续/吊销/注销）；
  2. 注册资本 vs **实缴资本**、参保人数（社保人数 0–3 人却号称 200 人大厂 = 极高危信号）；
  3. 经营范围是否含 `制造 / 生产 / 加工`（还是仅含 `销售 / 进出口 / 贸易 / 电商`）；
  4. 注册地址是否为真实工业园/厂房（对照高德/百度地图街景确认，写字楼 1805 室 ≠ 工厂）；
  5. **Structure A / B / C 股权穿透**：
     - **Structure A（直连真厂）**：签约主体本身含生产许可、厂房地址与实缴/社保规模匹配；
     - **Structure B（关联出口子公司）**：签约贸易公司与背后生产工厂存在**同一实控人/母子公司持股/共同股东**（查出关联工厂的完整 USCC 与股权比例）；
     - **Structure C（无股权关联纯中间商/壳公司）**：贸易公司与宣称工厂无任何公开股权/高管关联，需提醒买家警惕加价断链或卷款风险；
  6. **对接人校验**：对照公开年报电话/邮箱/官网域名，确认发 PI 的业务员联系方式与主体是否吻合。

### 第 2 步：3 年司法诉讼、强制执行、厂房法拍与税务异常筛查
| 核查维度 | 官方直查门户 | 高危红旗（命中即升级为 `HIGH RISK`） |
| --- | --- | --- |
| **失信被执行人 / 限高 / 终本案件** | 中国执行信息公开网 `http://zxgk.court.gov.cn/` | 存在未履行标的、法定代表人被限制高消费（随时可能账户冻结） |
| **近 3 年民事/买卖合同纠纷** | 中国裁判文书网 `https://wenshu.court.gov.cn/` | 频繁因**货不对板、逾期交货、定金不退、知识产权侵权**被买方起诉 |
| **厂房/产线司法拍卖** | 阿里拍卖司法频道 `https://sf.taobao.com/` · 京东司法拍卖 | 工厂设备/土地正在法拍（资金链断裂前兆，定金打进去血本无归） |
| **经营异常 & 欠税公告** | GSXT 经营异常名录 · 国家税务总局重大税收违法案件信息公布栏 | 通过登记住所无法联系、连续未报年报、大额欠税 |

### 第 3 步：香港离岸收款公司 & PI 银行账户核验
- **官方直查**：香港公司注册处电子查册中心 ICRIS（`https://www.icris.cr.gov.hk/`，官方查册费约 HK\$22–HK\$45/次，合 \$3–\$6）。
- **必核 4 项**：
  1. 香港公司精确注册号（CR/BR）、成立日期（刚成立 3 个月的新壳公司收 \$50k 定金 = 高危）、是否仍为 `Live`（非解散/除名）；
  2. 董事与股东姓名（NAR1 周年申报表 / NNC1 法团成立表格）——**关键动作**：比对香港董事/股东拼音是否与内地工厂的法定代表人/实控人一致！一致即证明是同一控制人的离岸收款主体，不一致则为高危第三方代收/电汇诈骗风险；
  3. 核对 PI 上收款账户名、SWIFT/BIC 银行归属地是否与香港公司英文全称逐字一致；
  4. **绝对红线**：收款人为个人账户、或与合同卖方毫无关联的第三国离岸公司 → 立刻亮红灯劝阻打款。

---

## 四、合法合规的商用 API 提效选型（订单起量后必接）

> **原则**：**仅用于内部付费交付提效，绝不对外开放批量抓取接口**；每单最终交付前仍须打开官方门户截 1–2 张带网址栏原图做证据封存。

| 服务商（国内持牌合规数据商） | 推荐接口组合 | 单次查询参考成本 | 适合用途 |
| --- | --- | --- | --- |
| **企查查开放平台** (`openapi.qichacha.com`) | 企业工商照面 + 股东/受益人股权穿透 + 失信/被执行/裁判文书 | 约 ¥0.3 – ¥3.0 / 次 | 穿透 Structure A/B/C 与司法风险最快，字段极全，支持正规发票 |
| **天眼查开放平台** (`open.tianyancha.com`) | 企业基本信息 + 股权穿透图谱 + 司法风险 + 经营异常 | 约 ¥0.2 – ¥2.5 / 次 | 与企查查互为备源，按量计费无重资产年费 |
| **阿里云市场企业工商/司法核验 API** | 工商四要素 / 股权穿透 / 法院执行（支持按次小额包采购） | 约 ¥0.1 – ¥1.5 / 次 | **冷启动前 50 单最省钱**（充 ¥100 够查几十单，开箱即用） |
| **香港 ICRIS 官方电子查册** (`icris.cr.gov.hk`) | 公司资料查阅 + 董事/股东索引（官方直出 PDF） | 约 HK\$22 – HK\$45 / 次 | 100% 香港政府一手原件，直接作为报告附件最具说服力 |

> **单单毛利核算（以 \$299 订单为例）**：商用 API 查工商/股权/司法（~¥10）+ 香港 ICRIS 官方查册（~¥40）+ Creem 支付费（~\$15）= 总硬成本约 **\$22**，**单单毛利 > \$275（毛利率 92%+）**。

---

## 五、交付打包与零误差 QA 签发门禁（发货前逐条打钩）

1. **三件套交付物齐备**：
   - `01-SinoDossier-Audit-Report-[Company].pdf`（结论页放第 1 页：`LOW / MEDIUM / HIGH RISK` + 明确 `Go / Hold / Do Not Wire` 建议）；
   - `02-Primary-Portal-Exhibits/`（所有官方截图完整保留浏览器 URL 栏 + UTC 时间戳 + 本地生成 SHA-256 校验清单）：
     ```bash
     shasum -a 256 02-Primary-Portal-Exhibits/*.png > 02-Primary-Portal-Exhibits/SHA256SUMS.txt
     ```
   - `03-Buyer-Verification-Scripts-EN-CN.txt`（附中英双语发给工厂核对的 3–5 句追问话术，直接帮客户把皮球踢回给工厂举证）。
2. **发件前 5 秒终审红线**：
   - [ ] 报告中的公司中文全称与 18 位 USCC 核对无误（无 1 位输错）？
   - [ ] 每条 `Observed Fact` 后均附有可点击的官方门户 URL 与抓取日期？
   - [ ] 所有未能通过公开/直拨证实的项是否明确标注为 `Unconfirmed`（零臆测）？
   - [ ] 客户敏感附件是否已登记 30 天自动清除日历？
   - [ ] 发件邮箱为官方 `support@sinodossier.com`，并在邮件末尾附带「如发现任何官方事实偏差，48 小时内免费复核更正或全额退款」承诺？
