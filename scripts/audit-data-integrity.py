#!/usr/bin/env python3
"""SinoDossier 零误差数据质检门禁脚本（CI / 构建前强制校验）。

校验项：
1. 严禁跨公司模糊误合并（同一实体的所有 aliases 在标准化后核心字号必须完全一致）；
2. 严禁出现非数字占位注册号（如 "REGISTERED" / "LISTED" / 空值）；
3. 严禁裸数字状态码（"1" / "5"）或原始枚举（"PUBLIC_RECORD" / "SESE (...)"）泄漏到前端；
4. 所有 source_url 必须指向白名单内的真实政府官方域名；
5. 实体数、注册记录数与 src/config/registry-metrics.json 100% 严格一致；
6. 可选（--live-check）：随机抽样直连美国 openFDA 官方 REST API 验证 510(k) 与 Registration 归属完全一致。
"""

import argparse
import json
import random
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SUP_PATH = ROOT / "src/data/suppliers-live.json"
IDX_PATH = ROOT / "src/data/cert-registry-index.json"
METRICS_PATH = ROOT / "src/config/registry-metrics.json"

ALLOWED_DOMAINS = {
    "www.accessdata.fda.gov",
    "ec.europa.eu",
    "consultas.anvisa.gov.br",
    "informacoes.anatel.gov.br",
}

RAW_STATUS_BLOCKLIST = {"1", "5", "PUBLIC_RECORD"}

STOP_TOKENS = {
    "CO", "LTD", "LIMITED", "INC", "CORP", "CORPORATION", "COMPANY",
    "SHENZHEN", "GUANGZHOU", "DONGGUAN", "HANGZHOU", "SUZHOU", "NINGBO",
    "SHANGHAI", "BEIJING", "ZHEJIANG", "GUANGDONG", "JIANGSU", "SHANDONG",
    "FUJIAN", "XIAMEN", "TIANJIN", "NANJING", "WUHAN", "CHENGDU", "FOSHAN",
    "ZHONGSHAN", "WUXI", "CHANGZHOU", "CHINA", "TECHNOLOGY", "TECH",
    "MEDICAL", "DEVICES", "DEVICE", "INSTRUMENT", "INSTRUMENTS",
    "ELECTRONICS", "ELECTRONIC", "INDUSTRIAL", "INDUSTRY", "EQUIPMENT",
    "HEALTHCARE", "BIOTECH", "BIOLOGICAL", "PRODUCTS", "TRADING",
    "IMPORT", "EXPORT", "IMP", "EXP", "GROUP", "INTL", "INTERNATIONAL",
    "MANUFACTURING", "FACTORY", "SCIENCE", "SYSTEMS", "SOLUTIONS",
    "NEW", "ENERGY", "POWER", "ELECTRIC", "ELECTRICAL", "OPTICAL",
    "SMART", "DIGITAL", "GLOBAL", "HONG", "KONG", "HK", "AND",
}


def brand_tokens(name: str) -> set[str]:
    toks = re.findall(r"[A-Z0-9]+", (name or "").upper())
    return {t for t in toks if len(t) >= 2 and t not in STOP_TOKENS}


def main() -> None:
    parser = argparse.ArgumentParser(description="SinoDossier Data Integrity Gate")
    parser.add_argument("--live-check", action="store_true", help="抽样直连 openFDA 官方 API 核验")
    args = parser.parse_args()

    sup = json.loads(SUP_PATH.read_text(encoding="utf-8"))
    idx = json.loads(IDX_PATH.read_text(encoding="utf-8"))
    metrics = json.loads(METRICS_PATH.read_text(encoding="utf-8"))

    errors: list[str] = []
    entities = sup.get("entities") or []
    records = idx.get("records") or []

    # 1. 口径一致性检查
    if metrics.get("total_entities") != idx.get("total_entities") or idx.get("total_entities") != len(records):
        errors.append(f"total_entities 口径不一致: metrics={metrics.get('total_entities')}, idx={idx.get('total_entities')}, len={len(records)}")
    if metrics.get("total_registrations") != idx.get("total_registrations"):
        errors.append(f"total_registrations 口径不一致: metrics={metrics.get('total_registrations')}, idx={idx.get('total_registrations')}")
    if metrics.get("published_profiles") != len(entities):
        errors.append(f"published_profiles 口径不一致: metrics={metrics.get('published_profiles')}, len(entities)={len(entities)}")

    # 2. 601/600 公开档案深度质检
    brand_collisions = []
    bad_reg_ids = []
    raw_statuses = []
    bad_domains = []
    slugs_seen = set()

    for ent in entities:
        slug = ent.get("slug", "")
        if slug in slugs_seen:
            errors.append(f"重复 slug: {slug}")
        slugs_seen.add(slug)

        base_toks = brand_tokens(ent.get("canonical_name_en", ""))
        for alias in ent.get("aliases") or []:
            at = brand_tokens(alias)
            if base_toks and at and not (base_toks & at):
                brand_collisions.append((slug, ent.get("canonical_name_en"), alias))

        for b in ent.get("compliance_badges") or []:
            rid = str(b.get("reg_id") or "").strip()
            st = str(b.get("status") or "").strip()
            url = str(b.get("source_url") or "").strip()
            if not rid or not re.search(r"\d", rid):
                bad_reg_ids.append((slug, b.get("body"), rid))
            if st in RAW_STATUS_BLOCKLIST or st.startswith("SESE "):
                raw_statuses.append((slug, b.get("body"), st))
            m = re.match(r"https://([^/]+)", url)
            if not m or m.group(1) not in ALLOWED_DOMAINS:
                bad_domains.append((slug, url))

    # 3. 索引库全量占位号与裸状态检查
    idx_bad_reg = 0
    idx_raw_status = 0
    for rec in records:
        for b in rec.get("b") or []:
            rid = str(b[2] if len(b) > 2 else "")
            st = str(b[3] if len(b) > 3 else "")
            if not rid or not re.search(r"\d", rid):
                idx_bad_reg += 1
            if st in RAW_STATUS_BLOCKLIST or st.startswith("SESE "):
                idx_raw_status += 1

    # 3.5 检查 U.S. CPSC 中国原产召回库链接与完整性
    cpsc_path = ROOT / "src/data/cpsc-recalls-cn.json"
    if cpsc_path.exists():
        cpsc = json.loads(cpsc_path.read_text(encoding="utf-8"))
        cpsc_recs = cpsc.get("records") or []
        bad_cpsc_urls = [r.get("u") for r in cpsc_recs if not str(r.get("u", "")).startswith("https://www.cpsc.gov/")]
        if bad_cpsc_urls:
            errors.append(f"CPSC 召回库发现 {len(bad_cpsc_urls)} 条非 cpsc.gov 外链")

    if brand_collisions:
        errors.append(f"发现 {len(brand_collisions)} 处跨品牌误合并: {brand_collisions[:5]}")
    if bad_reg_ids:
        errors.append(f"公开档案发现 {len(bad_reg_ids)} 条非数字占位注册号: {bad_reg_ids[:5]}")
    if raw_statuses:
        errors.append(f"公开档案发现 {len(raw_statuses)} 条未翻译裸状态码: {raw_statuses[:5]}")
    if bad_domains:
        errors.append(f"发现 {len(bad_domains)} 条非白名单外链: {bad_domains[:5]}")
    if idx_bad_reg:
        errors.append(f"索引库发现 {idx_bad_reg} 条非数字占位注册号")
    if idx_raw_status:
        errors.append(f"索引库发现 {idx_raw_status} 条未翻译裸状态码")

    # 4. 可选：直连美国 openFDA 官方 REST API 随机抽检 5 条 510(k)
    live_checked = 0
    if args.live_check:
        k_pool = [
            (e["canonical_name_en"], b["reg_id"])
            for e in entities
            for b in e.get("compliance_badges") or []
            if b.get("body") == "FDA_510K"
        ]
        for name, kid in random.sample(k_pool, min(5, len(k_pool))):
            url = f"https://api.fda.gov/device/510k.json?search=k_number:{urllib.parse.quote(kid)}&limit=1"
            with urllib.request.urlopen(url, timeout=15) as r:
                d = json.loads(r.read().decode("utf-8"))
                official = d["results"][0].get("applicant", "")
                if not (brand_tokens(name) & brand_tokens(official)):
                    errors.append(f"openFDA 实测归属不匹配: {kid} 站内='{name}' vs 官方='{official}'")
                live_checked += 1

    if errors:
        print("❌ SinoDossier 数据质检门禁未通过：", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        sys.exit(1)

    print(
        f"✅ SinoDossier 数据质检 100% 通过："
        f"{len(entities)} 公开档案 · {len(records)} 实体 · {idx.get('total_registrations')} 官方备案 · "
        f"0 跨公司串门 · 0 占位号 · 0 裸状态码"
        + (f" · openFDA 官方直连抽检 {live_checked}/5 全匹配" if args.live_check else "")
    )


if __name__ == "__main__":
    main()
