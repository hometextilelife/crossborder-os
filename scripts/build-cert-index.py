#!/usr/bin/env python3
"""从 crossborder-supplier-db 与本地 suppliers-live.json 构建轻量全量证书/监管实体索引。

输出: src/data/cert-registry-index.json
用途:
1. 供 /tools/cert-check（China CE / FDA / FCC Certificate Reality Check）秒级检索全部 1,787 家跨国监管实体及官方注册编号；
2. 供 mcp-server（SinoDossier MCP Server）提供低延迟、零外部数据库依赖的实体与证书号交叉查验。
"""

import datetime as dt
import json
from pathlib import Path
from typing import Any, Dict, List, Set

ROOT = Path(__file__).resolve().parent.parent
LIVE_SITE_JSON = ROOT / "src" / "data" / "suppliers-live.json"
SUPPLIER_DB_JSON = ROOT.parent / "crossborder-supplier-db" / "data" / "live_suppliers_4src.json"
OUTPUT_JSON = ROOT / "src" / "data" / "cert-registry-index.json"


def compact_badge(badge: Dict[str, Any]) -> List[str]:
    return [
        str(badge.get("region") or "").strip(),
        str(badge.get("body") or "").strip(),
        str(badge.get("reg_id") or "").strip(),
        str(badge.get("status") or "Active").strip(),
        str(badge.get("role") or "").strip(),
    ]


def build_index() -> None:
    live_data = json.loads(LIVE_SITE_JSON.read_text(encoding="utf-8"))
    published_entities: List[Dict[str, Any]] = live_data.get("entities", [])
    published_slugs: Set[str] = {str(e.get("slug", "")).lower() for e in published_entities if e.get("slug")}

    if SUPPLIER_DB_JSON.exists():
        raw_db = json.loads(SUPPLIER_DB_JSON.read_text(encoding="utf-8"))
        source_entities: List[Dict[str, Any]] = raw_db.get("entities", [])
    else:
        source_entities = published_entities

    # 合并去重（优先保留有已发布详情页 slug 的实体）
    by_key: Dict[str, Dict[str, Any]] = {}
    for ent in published_entities + source_entities:
        key = str(ent.get("normalized_key") or ent.get("slug") or ent.get("canonical_name_en") or "").strip().lower()
        if not key:
            continue
        if key not in by_key:
            by_key[key] = ent
        else:
            # 合并 compliance_badges，防止遗漏任何注册号
            existing_badges = by_key[key].get("compliance_badges") or []
            seen_ids = {(b.get("body"), b.get("reg_id")) for b in existing_badges}
            for b in ent.get("compliance_badges") or []:
                sig = (b.get("body"), b.get("reg_id"))
                if sig not in seen_ids:
                    existing_badges.append(b)
                    seen_ids.add(sig)
            by_key[key]["compliance_badges"] = existing_badges

    records: List[Dict[str, Any]] = []
    body_counts: Dict[str, int] = {}
    market_counts: Dict[str, int] = {}
    total_badges = 0

    for ent in by_key.values():
        slug = str(ent.get("slug") or "").strip()
        badges_raw = ent.get("compliance_badges") or []
        badges_compact: List[List[str]] = []
        seen_badge = set()
        for b in badges_raw:
            cb = compact_badge(b)
            sig = (cb[0], cb[1], cb[2])
            if sig in seen_badge:
                continue
            seen_badge.add(sig)
            badges_compact.append(cb)
            if cb[1]:
                body_counts[cb[1]] = body_counts.get(cb[1], 0) + 1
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
            "b": badges_compact[:8],
        }
        if slug and slug.lower() in published_slugs:
            rec["s"] = slug
        records.append(rec)

    # 按跨市场数 + 详情页优先 + 注册号数量排序
    records.sort(
        key=lambda r: (
            len(r["m"]),
            1 if r.get("s") else 0,
            len(r["b"]),
            r["n"],
        ),
        reverse=True,
    )

    payload = {
        "generated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d"),
        "total_entities": len(records),
        "total_registrations": total_badges,
        "published_profiles": len(published_slugs),
        "markets": market_counts,
        "bodies": body_counts,
        "records": records,
    }

    OUTPUT_JSON.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    size_kb = OUTPUT_JSON.stat().st_size / 1024
    print(
        f"✅ 已生成 {OUTPUT_JSON.name}: {len(records)} 家跨国监管实体 / {total_badges} 条官方注册编号 ({size_kb:.1f} KB)"
    )
    print("   Markets:", market_counts)
    print("   Bodies:", body_counts)


if __name__ == "__main__":
    build_index()
