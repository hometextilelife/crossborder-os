#!/usr/bin/env python3
"""SinoDossier 全自动跨洲公开供应商与证书注册号同步脚本（供 GitHub Actions 定时运行）。

职责：
1. 自动从 5 个 100% 合法免费官方公开源拉取最新中国制造商与证书记录：
   - 🇺🇸 美国 openFDA (device/registrationlisting)
   - 🇺🇸 美国 openFDA 510(k) (device/510k · Kxxxxxx 清关证书)
   - 🇪🇺 欧盟委员会 SANTE DataLake EUDAMED Public API v1.0 (ACT_COUNTRY_ISO2_CODE=CN)
   - 🇧🇷 巴西 ANVISA 每日更新官方 CSV
   - 🇧🇷 巴西 ANATEL 官方全量 ZIP（消费电子 / 物联网 / 电池 / 充电器 / 光伏逆变器）
2. 单源容错：任一政府接口临时超时或维护不会中断整条流水线；
3. 熔断保护：若归并后有效实体数低于安全阈值（默认 500），拒绝覆盖线上现有 JSON；
4. 双产物同步输出：
   - src/data/suppliers-live.json（精选 600 家跨洲高价值实体，供 SSG 静态详情页预渲染）
   - src/data/cert-registry-index.json（全量去重后的数千家实体与全部官方注册/证书号，供 /tools/cert-check 与 MCP Server 实时反查）
"""

import argparse
import datetime as dt
import json
import os
import sys
from pathlib import Path
from typing import Any, Dict, List, Set

ROOT_DIR = Path(__file__).resolve().parent.parent
PIPELINE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(PIPELINE_DIR))

from pipeline.ai_enricher import enrich_entities
from pipeline.collectors.br_anatel import fetch_br_anatel_live
from pipeline.collectors.br_anvisa import fetch_br_anvisa
from pipeline.collectors.eu_eudamed import fetch_eu_eudamed_live
from pipeline.collectors.us_openfda import fetch_us_openfda
from pipeline.collectors.us_openfda_510k import fetch_us_openfda_510k
from pipeline.config import RawSupplierRecord
from pipeline.normalizer import merge_cross_market_records
from pipeline.supabase_loader import push_to_supabase

SOLAR_AND_FLAGSHIP_KEYWORDS = (
    "SOLAR",
    "INVERTER",
    "SUNGROW",
    "GOODWE",
    "DEYE",
    "GROWATT",
    "GINLONG",
    "FOXESS",
    "HOYMILES",
    "ECOFLOW",
    "ANKER",
    "BYD",
    "HIKVISION",
    "HUAWEI",
    "LDNIO",
    "TP-LINK",
    "MINDRAY",
    "UGREEN",
    "BASEUS",
    "ROBOROCK",
    "DREAME",
    "DJI",
)


def _is_flagship_electronics(ent: Dict[str, Any]) -> bool:
    hay = (
        ent.get("canonical_name_en", "")
        + " "
        + " ".join(ent.get("primary_categories") or [])
    ).upper()
    return any(k in hay for k in SOLAR_AND_FLAGSHIP_KEYWORDS)


def _short_role(role: str) -> str:
    r = (role or "").strip()
    up = r.upper()
    if "510(K)" in up:
        return "510(k) Holder"
    if "CONTRACT MANUFACTURER" in up:
        return "Contract Mfg"
    if "NON-EU" in up:
        return "Non-EU Mfg"
    if "CERTIFIED MANUFACTURER" in up:
        return "Certified Mfg"
    if "FABRICANTE" in up or "MANUFACTUR" in up:
        return "Manufacturer"
    if "EXPORT" in up:
        return "Exporter"
    return r[:24] if r else "Registered"


def curate_balanced_entities(entities: List[Dict[str, Any]], max_publish: int = 600) -> List[Dict[str, Any]]:
    """均衡精选跨三洲高价值实体，避免单一市场或单一品类垄断 SEO 详情目录。"""
    selected: List[Dict[str, Any]] = []
    seen = set()

    def add_batch(items: List[Dict[str, Any]], cap: int) -> None:
        count = 0
        for e in items:
            slug = e["slug"]
            if slug in seen:
                continue
            seen.add(slug)
            e["is_published"] = True
            selected.append(e)
            count += 1
            if count >= cap or len(selected) >= max_publish:
                break

    # 1. 全部跨洲多市场实证实体（US/EU/BR >= 2 市场）
    add_batch([e for e in entities if e["cross_market_score"] >= 2], 140)
    # 2. 光伏逆变器 / 储能 / 安防 / 消费电子明星源头厂
    add_batch([e for e in entities if _is_flagship_electronics(e)], 80)
    # 3. 持有真实 US FDA 510(k) 证书的中国厂
    add_batch(
        [e for e in entities if "US_OPENFDA_510K" in (e.get("data_sources") or [])],
        90,
    )
    # 4. 消费电子与物联网活跃厂（ANATEL）
    add_batch([e for e in entities if e["core_vertical"] == "electronics_iot"], 130)
    # 5. 欧盟 EUDAMED 高完整度中国制造商
    add_batch(
        [e for e in entities if "EU" in e["target_markets"] and e.get("industrial_cluster_slug")],
        100,
    )
    # 6. 美国 openFDA 核心中国厂
    add_batch(
        [e for e in entities if "US" in e["target_markets"] and e.get("industrial_cluster_slug")],
        60,
    )
    # 7. 贸易命名特征实体（Structure B/C 高转化目标）
    add_batch([e for e in entities if e["name_pattern"] == "trading_indicative"], 30)
    # 8. 补足剩余名额
    add_batch(entities, max(0, max_publish - len(selected)))

    selected.sort(
        key=lambda e: (
            e["cross_market_score"],
            1 if _is_flagship_electronics(e) else 0,
            len(e["data_sources"]),
            e["source_record_count"],
        ),
        reverse=True,
    )
    return selected


def build_compact_cert_index(
    all_entities: List[Dict[str, Any]],
    published_slugs: Set[str],
    max_index_entities: int = 5000,
) -> Dict[str, Any]:
    """构建紧凑全量证书/实体反查索引（直供 /tools/cert-check 与 MCP Server）。"""
    records: List[Dict[str, Any]] = []
    body_counts: Dict[str, int] = {}
    market_counts: Dict[str, int] = {}
    total_badges = 0

    for ent in all_entities[:max_index_entities]:
        slug = str(ent.get("slug") or "").strip()
        badges_compact: List[List[str]] = []
        seen_b = set()
        for b in ent.get("compliance_badges") or []:
            reg_id = str(b.get("reg_id") or "").strip()
            body = str(b.get("body") or "").strip()
            region = str(b.get("region") or "").strip()
            if not reg_id or not body:
                continue
            sig = (region, body, reg_id)
            if sig in seen_b:
                continue
            seen_b.add(sig)
            badges_compact.append([
                region,
                body,
                reg_id,
                str(b.get("status") or "Active").strip()[:24],
                _short_role(str(b.get("role") or "")),
            ])
            body_counts[body] = body_counts.get(body, 0) + 1
            total_badges += 1

        markets = sorted({str(m).strip().upper() for m in (ent.get("target_markets") or []) if m})
        for m in markets:
            market_counts[m] = market_counts.get(m, 0) + 1

        rec: Dict[str, Any] = {
            "n": str(ent.get("canonical_name_en") or "").strip(),
            "c": str(ent.get("city") or "").strip(),
            "p": str(ent.get("province") or "").strip(),
            "m": markets,
            "v": str(ent.get("core_vertical") or "general").strip(),
            "pt": str(ent.get("name_pattern") or "mixed").strip(),
            "b": badges_compact[:6],
        }
        if slug and slug.lower() in published_slugs:
            rec["s"] = slug
        records.append(rec)

    records.sort(
        key=lambda r: (
            len(r["m"]),
            1 if r.get("s") else 0,
            len(r["b"]),
            r["n"],
        ),
        reverse=True,
    )

    return {
        "generated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d"),
        "total_entities": len(records),
        "total_registrations": total_badges,
        "published_profiles": len(published_slugs),
        "markets": market_counts,
        "bodies": body_counts,
        "records": records,
    }


def run_sync(args: argparse.Namespace) -> None:
    cache_dir = Path(args.cache_dir)
    cache_dir.mkdir(parents=True, exist_ok=True)
    raw_records: List[RawSupplierRecord] = []
    source_summary: Dict[str, Any] = {}

    # 若本机存在 crossborder-supplier-db/data/raw 缓存大文件（如 ANVISA 27MB CSV / ANATEL ZIP），优先复用以节省下载时间
    sibling_raw = ROOT_DIR.parent / "crossborder-supplier-db" / "data" / "raw"
    anvisa_cache = (
        sibling_raw / "TA_PRODUTO_SAUDE_SITE.csv"
        if (sibling_raw / "TA_PRODUTO_SAUDE_SITE.csv").exists()
        else cache_dir / "TA_PRODUTO_SAUDE_SITE.csv"
    )
    anatel_cache = (
        sibling_raw / "produtos_certificados.zip"
        if (sibling_raw / "produtos_certificados.zip").exists()
        else cache_dir / "produtos_certificados.zip"
    )

    collectors = [
        (
            "US_OPENFDA",
            lambda: fetch_us_openfda(
                limit=args.limit,
                cache_path=cache_dir / f"openfda_cn_{args.limit}.json",
            ),
        ),
        (
            "US_OPENFDA_510K",
            lambda: fetch_us_openfda_510k(
                limit=args.limit,
                cache_path=cache_dir / f"openfda_510k_cn_{args.limit}.json",
            ),
        ),
        (
            "EU_EUDAMED",
            lambda: fetch_eu_eudamed_live(
                limit=max(args.limit, 1800),
                cache_path=cache_dir / f"eudamed_actors_cn_{max(args.limit, 1800)}.json",
            ),
        ),
        (
            "BR_ANVISA",
            lambda: fetch_br_anvisa(
                limit=args.limit,
                local_csv_path=anvisa_cache,
            ),
        ),
        (
            "BR_ANATEL",
            lambda: fetch_br_anatel_live(
                limit=max(args.limit, 1800),
                cache_zip_path=anatel_cache,
            ),
        ),
    ]

    for name, fn in collectors:
        try:
            print(f"[采集] 开始拉取 {name}...")
            recs = fn()
            raw_records.extend(recs)
            source_summary[name] = {"status": "ok", "records": len(recs)}
            print(f"[采集] {name} 完成：{len(recs)} 条")
        except Exception as exc:
            source_summary[name] = {"status": "error", "error": str(exc)[:200]}
            print(f"[警告] {name} 拉取失败，已降级跳过: {exc}", file=sys.stderr)

    entities, stats = merge_cross_market_records(raw_records)
    if len(entities) < args.min_entities:
        print(
            f"[熔断保护] 合并后仅 {len(entities)} 家实体，低于安全阈值 {args.min_entities}，跳过覆盖线上数据。",
            file=sys.stderr,
        )
        sys.exit(1)

    curated = curate_balanced_entities(entities, max_publish=args.max_publish)
    curated = enrich_entities(curated, use_llm=args.use_llm)
    published_slugs = {str(e["slug"]).lower() for e in curated if e.get("slug")}

    payload = {
        "generated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d"),
        "total_indexed_raw": stats["output_entities"],
        "published_count": len(curated),
        "entities": curated,
    }

    output_path = Path(args.output)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )

    cert_index_payload = build_compact_cert_index(
        entities,
        published_slugs=published_slugs,
        max_index_entities=args.max_cert_index,
    )
    cert_index_path = Path(args.cert_index_output)
    cert_index_path.parent.mkdir(parents=True, exist_ok=True)
    cert_index_path.write_text(
        json.dumps(cert_index_payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )

    # 同步刷新轻量口径文件 src/config/registry-metrics.json，确保全站数字零冲突
    metrics_path = ROOT_DIR / "src" / "config" / "registry-metrics.json"
    metrics_payload = {
        "generated_at": cert_index_payload["generated_at"],
        "total_entities": cert_index_payload["total_entities"],
        "total_registrations": cert_index_payload["total_registrations"],
        "published_profiles": cert_index_payload["published_profiles"],
        "bodies": cert_index_payload["bodies"],
    }
    metrics_path.write_text(
        json.dumps(metrics_payload, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    cert_size_kb = cert_index_path.stat().st_size / 1024
    print("\n=== 5源跨洲公开供应商 & 全量证书索引同步完成 ===")
    print(
        json.dumps(
            {
                "sources": source_summary,
                "stats": stats,
                "published_count": len(curated),
                "cert_index": {
                    "total_entities": cert_index_payload["total_entities"],
                    "total_registrations": cert_index_payload["total_registrations"],
                    "bodies": cert_index_payload["bodies"],
                    "markets": cert_index_payload["markets"],
                    "size_kb": round(cert_size_kb, 1),
                    "output": str(cert_index_path),
                },
                "output": str(output_path),
            },
            ensure_ascii=False,
            indent=2,
        )
    )

    if args.push_supabase or (
        os.getenv("SUPABASE_URL") and os.getenv("SUPABASE_SERVICE_ROLE_KEY")
    ):
        try:
            sb_res = push_to_supabase(curated)
            print("[Supabase] 同步完成:", json.dumps(sb_res, ensure_ascii=False))
        except Exception as exc:
            print(f"[警告] Supabase 同步失败（不影响静态站点构建）: {exc}", file=sys.stderr)


def main() -> None:
    parser = argparse.ArgumentParser(description="SinoDossier 5源跨洲公开供应商与证书索引同步脚本")
    parser.add_argument("--limit", type=int, default=1200, help="单个官方数据源最大拉取条数")
    parser.add_argument("--max-publish", type=int, default=600, help="写入 SEO 详情目录的精选实体上限")
    parser.add_argument("--max-cert-index", type=int, default=5000, help="写入证书反查索引的最大实体数")
    parser.add_argument("--min-entities", type=int, default=500, help="熔断阈值：少于该数量不覆盖线上数据")
    parser.add_argument("--cache-dir", default=str(PIPELINE_DIR / ".cache"), help="原始官方数据临时缓存目录")
    parser.add_argument("--output", default=str(ROOT_DIR / "src/data/suppliers-live.json"), help="站点目录输出路径")
    parser.add_argument(
        "--cert-index-output",
        default=str(ROOT_DIR / "src/data/cert-registry-index.json"),
        help="全量证书反查索引输出路径",
    )
    parser.add_argument("--use-llm", action="store_true", help="是否启用 LLM 润色英文摘要")
    parser.add_argument("--push-supabase", action="store_true", help="强制推送至 Supabase")
    args = parser.parse_args()
    run_sync(args)


if __name__ == "__main__":
    main()
