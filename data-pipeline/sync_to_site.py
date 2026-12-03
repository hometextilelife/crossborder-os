#!/usr/bin/env python3
"""CrossBorderOS 全自动跨洲公开供应商同步脚本（供 GitHub Actions 定时运行）。

职责：
1. 自动从 4 个 100% 合法免费官方公开源拉取最新中国制造商记录：
   - 🇺🇸 美国 openFDA (device/registrationlisting)
   - 🇪🇺 欧盟委员会 SANTE DataLake EUDAMED Public API v1.0 (ACT_COUNTRY_ISO2_CODE=CN)
   - 🇧🇷 巴西 ANVISA 每日更新官方 CSV
   - 🇧🇷 巴西 ANATEL 官方全量 ZIP（消费电子 / 物联网 / 光伏逆变器 / 储能）
2. 单源容错：任一政府接口临时超时或维护不会中断整条流水线；
3. 熔断保护：若归并后有效实体数低于安全阈值（默认 300），拒绝覆盖线上现有 JSON；
4. 均衡精选前 N 家高价值实体写入 src/data/suppliers-live.json（若配置 Supabase 则同步 Upsert）。
"""

import argparse
import datetime as dt
import json
import os
import sys
from pathlib import Path
from typing import Any, Dict, List

ROOT_DIR = Path(__file__).resolve().parent.parent
PIPELINE_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(PIPELINE_DIR))

from pipeline.ai_enricher import enrich_entities
from pipeline.collectors.br_anatel import fetch_br_anatel_live
from pipeline.collectors.br_anvisa import fetch_br_anvisa
from pipeline.collectors.eu_eudamed import fetch_eu_eudamed_live
from pipeline.collectors.us_openfda import fetch_us_openfda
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
)


def _is_flagship_electronics(ent: Dict[str, Any]) -> bool:
    hay = (
        ent.get("canonical_name_en", "")
        + " "
        + " ".join(ent.get("primary_categories") or [])
    ).upper()
    return any(k in hay for k in SOLAR_AND_FLAGSHIP_KEYWORDS)


def curate_balanced_entities(entities: List[Dict[str, Any]], max_publish: int = 550) -> List[Dict[str, Any]]:
    """均衡精选跨三洲高价值实体，避免单一市场或单一品类垄断目录。"""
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
    add_batch([e for e in entities if e["cross_market_score"] >= 2], 120)
    # 2. 光伏逆变器 / 储能 / 安防 / 消费电子明星源头厂
    add_batch([e for e in entities if _is_flagship_electronics(e)], 80)
    # 3. 消费电子与物联网活跃厂（ANATEL）
    add_batch([e for e in entities if e["core_vertical"] == "electronics_iot"], 140)
    # 4. 欧盟 EUDAMED 高完整度中国制造商
    add_batch(
        [e for e in entities if "EU" in e["target_markets"] and e.get("industrial_cluster_slug")],
        140,
    )
    # 5. 美国 openFDA 核心中国厂
    add_batch(
        [e for e in entities if "US" in e["target_markets"] and e.get("industrial_cluster_slug")],
        80,
    )
    # 6. 贸易命名特征实体（Structure B/C 高转化目标）
    add_batch([e for e in entities if e["name_pattern"] == "trading_indicative"], 30)
    # 7. 补足剩余名额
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


def run_sync(args: argparse.Namespace) -> None:
    cache_dir = Path(args.cache_dir)
    cache_dir.mkdir(parents=True, exist_ok=True)
    raw_records: List[RawSupplierRecord] = []
    source_summary: Dict[str, Any] = {}

    collectors = [
        (
            "US_OPENFDA",
            lambda: fetch_us_openfda(
                limit=args.limit,
                cache_path=cache_dir / "openfda_cn.json",
            ),
        ),
        (
            "EU_EUDAMED",
            lambda: fetch_eu_eudamed_live(
                limit=max(args.limit, 1000),
                cache_path=cache_dir / "eudamed_actors_cn.json",
            ),
        ),
        (
            "BR_ANVISA",
            lambda: fetch_br_anvisa(
                limit=args.limit,
                local_csv_path=cache_dir / "TA_PRODUTO_SAUDE_SITE.csv",
            ),
        ),
        (
            "BR_ANATEL",
            lambda: fetch_br_anatel_live(
                limit=args.limit,
                cache_zip_path=cache_dir / "produtos_certificados.zip",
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

    print("\n=== 跨洲公开供应商同步完成 ===")
    print(
        json.dumps(
            {
                "sources": source_summary,
                "stats": stats,
                "published_count": len(curated),
                "markets": {
                    "US": sum(1 for e in curated if "US" in e["target_markets"]),
                    "EU": sum(1 for e in curated if "EU" in e["target_markets"]),
                    "BR": sum(1 for e in curated if "BR" in e["target_markets"]),
                    "multi_continent": sum(1 for e in curated if e["cross_market_score"] >= 2),
                },
                "output": str(output_path),
            },
            ensure_ascii=False,
            indent=2,
        )
    )

    # 可选：若环境变量配置了 Supabase，同步推送全量已发布实体至数据库
    if args.push_supabase or (
        os.getenv("SUPABASE_URL") and os.getenv("SUPABASE_SERVICE_ROLE_KEY")
    ):
        try:
            sb_res = push_to_supabase(curated)
            print("[Supabase] 同步完成:", json.dumps(sb_res, ensure_ascii=False))
        except Exception as exc:
            print(f"[警告] Supabase 同步失败（不影响静态站点构建）: {exc}", file=sys.stderr)


def main() -> None:
    parser = argparse.ArgumentParser(description="CrossBorderOS 全自动跨洲公开供应商同步脚本")
    parser.add_argument("--limit", type=int, default=600, help="单个官方数据源最大拉取条数")
    parser.add_argument("--max-publish", type=int, default=550, help="写入线上目录的精选发布实体上限")
    parser.add_argument("--min-entities", type=int, default=300, help="熔断阈值：少于该数量不覆盖线上数据")
    parser.add_argument("--cache-dir", default=str(PIPELINE_DIR / ".cache"), help="原始官方数据临时缓存目录")
    parser.add_argument("--output", default=str(ROOT_DIR / "src/data/suppliers-live.json"), help="站点数据源输出路径")
    parser.add_argument("--use-llm", action="store_true", help="是否启用 LLM 润色英文摘要")
    parser.add_argument("--push-supabase", action="store_true", help="强制推送至 Supabase")
    args = parser.parse_args()
    run_sync(args)


if __name__ == "__main__":
    main()
