# CrossBorderOS 供应商核验服务：标准化交付 SOP 与双语沟通话术包

本文件用于确保每一单都能在 **3.5 – 4.5 小时**内稳定交付高证据密度报告，杜绝“接单忙崩”与“事实误判翻车”，并把单次客户自然转化为**月度监控订阅（$199–$499/月）**与**老板圈转介绍**。

---

## 一、 标准化人机分工 SOP（每周上限 5 单）

### 阶段 0：接单前置闸门（15–20 分钟，免费，决定是否收钱）
1. 收到客户表单后，2 小时内确认是否能查到该主体的**唯一中国大陆合法工商名称/统一社会信用代码**。
2. **明确拒接/提醒退出的情形**（避免后续扯皮与退款）：
   * 只有微信号或无任何可验证注册主体的个人代购；
   * 纯境外离岸壳公司且客户拒绝提供实际生产/发货主体名称。
3. 确认可查后，发送下方《模板 1：可追溯性确认 + Stripe 账单邮件》。

### 阶段 1：一手官方取证与截图存证（1.5 – 2.0 小时，**必须人工核对**）
按固定清单查询并截带日期水印的原始图，放入 `02_Timestamped_Screenshots/`：
* `01_basic_registry.png`：工商登记页（全称、信用代码、注册/实缴资本、状态、地址、经营范围原文）。
* `02_annual_report_headcount.png`：最近一期年报（社保参保人数，务必注明年份与单一主体口径）。
* `03_shareholder_linkage.png`：控股股东与法定代表人穿透图（**关键步骤**：排查是否控股或关联实际制造厂，避免把真实工厂的外贸子公司误判为假厂）。
* `04_judicial_abnormal.png`：近 3 年裁判文书、执行信息公开网（被执行人/失信）、行政处罚与经营异常截图。
* `05_ip_cert_check.png`：专利/商标检索结果 + 客户提交证书编号在发证机构官网的检索截图。

### 阶段 2：同产业带 2–3 家公开备选制造主体筛选（0.5 – 1.0 小时）
* 限定条件：同核心产业带、经营范围明确含“生产/制造/加工”、成立 ≥ 5 年、近 3 年无严重被执行/失信记录。
* 注明：“基于公开工商信息筛选的备选参考，买家需独立完成打样与二次核验。”

### 阶段 3：AI 辅助起草 + 人工事实终审（1.0 小时，**死守两条红线**）
* **AI 负责**：将原始查证笔记整理为规范英文三层报告（`01_Verification_Report.pdf`）并定制《Pre-Wire Checklist》。
* **创始人人工终审红线（绝不可跳过）**：
  1. 逐一核对报告里的数字、成立日期、注册资本、参保人数与原始截图 100% 一致；
  2. 检查措辞：**严禁出现 `fake factory / scam / fraud` 等武断定性词**，一律使用 `entity profile aligns primarily with trading/export operations; independent manufacturing capability requires further verification (Confidence: High/Medium)`，并附上免责声明与 `corrections@` 更正通道。

### 阶段 4：打包交付与第 7 天回访（0.5 小时）
* 交付标准 3 件套文件夹：
  * `01_Verification_Report.pdf`
  * `02_Timestamped_Screenshots/`
  * `03_Bilingual_Supplier_Templates.md`（直接附带下方第二部分的 3 套中英双语模板）
* 在 `docs/supplier-verification-unit-economics-tracker.csv` 中立刻登记工时、API 费用与客户备注。
* **日历定好第 7 天提醒**，发送下方《模板 3：回访转监控 + 老板圈转介绍邮件》。

---

## 二、 附赠客户的双语供应商核验话术包（`03_Bilingual_Supplier_Templates.md`）

> 将以下 3 套中英双语模板直接放进每份客户交付包中，客户只需复制填空即可专业发给中国供应商销售（Email 或 WhatsApp/WeChat）。

### 模板 A：打款前礼貌索要营业执照与收款公户信息
**Subject:** Compliance & Vendor Onboarding Info Before Deposit — [Your Brand Name]

Hi [Sales Rep Name],

We are finalizing our internal vendor onboarding before releasing the deposit for PO #[Number]. Could you please share:
1. A clear photo/PDF of the Chinese Business License (营业执照) for the contracting entity on the PI;
2. Confirmation that the SWIFT beneficiary bank account belongs to this same legal entity (or a stamped authorization letter if invoicing via an export subsidiary).

[中文对照 / Chinese for your finance team]:
您好，我们在支付本次订单（PO #[Number]）订金前需要完成内部供应商建档合规审核。麻烦协助提供：
1. 合同/PI 签约主体的最新营业执照清晰扫描件；
2. 确认本次 SWIFT 收款公户抬头与签约主体一致（如通过关联外贸子公司收款，麻烦补充提供生产工厂盖章的出口委托/关联说明函）。

Thank you for your quick support!  
Best regards,  
[Your Name]

---

### 模板 B：发现签约主体为外贸子公司时，索要关联母厂盖章生产确认函
**Subject:** Production Facility Confirmation for PO #[Number] — [Your Brand Name]

Hi [Sales Rep Name],

During our routine compliance check, we noticed the contracting company on the PI is your export/trading entity, while manufacturing is handled by your affiliated plant ([Affiliated Plant Name]). This structure is totally fine with us—to complete our internal risk file before wiring the deposit, could you please send a brief 1-page confirmation stamped with the producing factory’s red company chop confirming that PO #[Number] will be manufactured at that facility and is open to our third-party pre-shipment inspection (PSI)?

[中文对照 / Chinese]:
您好，我们在常规合规核对中了解到，本次 PI 签约主体为贵司的外贸出口主体，实际生产由关联工厂（[关联工厂全称]）负责。这种架构我们完全理解。为了满足我司财务打款前的风控归档要求，麻烦协助出具一份简短的一页纸确认函（加盖实际生产工厂公章），确认本次订单将在该工厂生产，并配合我司出货前第三方验货（PSI）。

Appreciate your help moving this forward smoothly!  
Best regards,  
[Your Name]

---

### 模板 C：预约 10 分钟“厂门到产线”一镜到底实时视频验厂
**Subject:** Quick 10-Min Live Factory Walkthrough Before Deposit — [Your Brand Name]

Hi [Sales Rep Name],

Before we wire the deposit for our first bulk order, our team does a quick 10-minute live video walkthrough (WhatsApp/WeChat/Zoom) with every new manufacturing partner. No formal presentation needed—just an uncut walk starting at the exterior factory gate nameplate, moving briefly into the active workshop/assembly line and sample room. Would [Day/Time] Beijing time work for you?

[中文对照 / Chinese]:
您好，在支付首次大货订金前，我们团队会和每一位新合作工厂做一次 10 分钟的简短实时视频连线（WhatsApp/微信/Zoom 均可）。不需要任何正式 PPT 介绍，只需麻烦您手机一镜到底，从工厂大门口铭牌走到正在运转的生产车间和样品间简单看一眼即可。请问北京时间 [日期/时间] 您方便吗？

Thanks so much!  
Best regards,  
[Your Name]

---

## 三、 客户全流程跟进邮件模板（创始人自用）

### 邮件 1：收到申请后 2 小时内 — 确认可查性并发送 Stripe 账单
**Subject:** Confirmed Traceable: Ready to Start Your Verification Dossier for [Supplier Name]

Hi [Client Name],

I just ran our preliminary traceability check on **[Supplier Name]** and confirmed the legal entity is verifiable inside China’s official corporate and judicial registries.

As promised, we only bill once traceability is confirmed. Here is your **$299 Pilot Verification invoice link** (standard rate $499):  
→ [Insert Stripe Invoice / Payment Link]

Once paid, please reply with any Proforma Invoice (PI), business license scan, or certificate PDF they sent you (optional, kept strictly confidential). Your full 3-file Evidence Pack (PDF dossier, timestamped official screenshots, and EN/CN supplier verification scripts) will land in your inbox within **48–72 hours**.

Best,  
[Your Name]  
CrossBorderOS Verification

---

### 邮件 2：交付报告邮件
**Subject:** [Delivered] Independent Supplier Verification Evidence Pack — [Supplier Name]

Hi [Client Name],

Attached (and linked below) is your complete **3-File Verification Evidence Pack** for **[Supplier Name]**:

1. **01_Verification_Report.pdf** — Facts, corporate linkage analysis (with confidence ratings), custom Pre-Wire Checklist, and publicly verifiable backup plants.
2. **02_Timestamped_Screenshots/** — Original official registry & judicial search captures dated [YYYY-MM-DD].
3. **03_Bilingual_Supplier_Templates.md** — Ready-to-send EN/CN scripts for requesting licenses, parent-plant confirmation, and a 10-minute uncut live video tour.

**Top 2 Takeaways at a Glance:**
- [1-sentence key factual finding]
- [1-sentence highest-priority pre-wire action]

Feel free to reply with any follow-up questions after reviewing—your pilot includes 1 round of Q&A clarification.

Best,  
[Your Name]  
CrossBorderOS Verification

---

### 邮件 3：交付后第 7 天回访（转 $199/月 监控 + 老板圈转介绍飞轮）
**Subject:** Quick check-in on [Supplier Name] + pilot feedback

Hi [Client Name],

Hope negotiations with **[Supplier Name]** went smoothly after the verification report. Did the bilingual video-tour / confirmation checklist help clarify things before wiring your deposit?

Two quick notes if you decide to move forward with bulk production:
1. **Ongoing Risk Monitoring ($199/mo, cancel anytime):** Once you wire a large deposit or lock in a core supplier, we can keep watching up to 3 of your active factories for legal-rep/equity changes, new contract lawsuits, active enforcements, or abnormal-operations flags—plus refresh backup plants if risk appears. Just reply "monitoring" if you’d like to add this supplier.
2. **Founder Referral Credit:** If you know another DTC founder or Amazon seller about to wire a deposit to a new Chinese supplier, feel free to introduce us—they get **$50 off** their first verification, and you get **1 free month of monitoring (or $100 off your next dossier)**.

Any candid feedback on what was most useful (or what you wish was in the report) is hugely appreciated.

Best,  
[Your Name]  
CrossBorderOS Verification
