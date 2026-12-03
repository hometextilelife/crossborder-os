"""Supabase 批量 Upsert 与 SEO 分批发布控制器。"""

import os
from typing import Any, Dict, List, Optional

from pipeline.config import CHINA_INDUSTRIAL_CLUSTERS


def select_initial_publish_batch(entities: List[Dict[str, Any]], max_publish: int = 300) -> List[Dict[str, Any]]:
    """防 Google Scaled Content Abuse：只优先发布信息最完整、跨洲得分最高的 Top N 实体。"""
    published = 0
    for ent in entities:
        has_enough_info = bool(
            ent.get("canonical_name_en")
            and (ent.get("address_en") or ent.get("industrial_cluster_slug"))
            and ent.get("compliance_badges")
        )
        if has_enough_info and published < max_publish:
            ent["is_published"] = True
            published += 1
        else:
            ent["is_published"] = False
    return entities


def push_to_supabase(
    entities: List[Dict[str, Any]],
    regional_metrics: Optional[List[Dict[str, Any]]] = None,
    batch_size: int = 100,
) -> Dict[str, int]:
    """将产业带字典、跨洲实体与区域海关指标批量 Upsert 至 Supabase。"""
    url = os.getenv("SUPABASE_URL", "").strip()
    key = os.getenv("SUPABASE_SERVICE_ROLE_KEY", "").strip()
    if not url or not key:
        raise RuntimeError("请先在 .env 中配置 SUPABASE_URL 和 SUPABASE_SERVICE_ROLE_KEY")

    from supabase import create_client

    client = create_client(url, key)

    # 1. 同步产业带聚合表
    cluster_counts: Dict[str, int] = {}
    for ent in entities:
        c_slug = ent.get("industrial_cluster_slug")
        if c_slug:
            cluster_counts[c_slug] = cluster_counts.get(c_slug, 0) + 1

    cluster_rows = [
        {
            "slug": c["slug"],
            "name_en": c["name_en"],
            "name_es": c["name_es"],
            "name_pt": c["name_pt"],
            "province": c["province"],
            "core_vertical": c["core_vertical"],
            "typical_products": c["typical_products"],
            "structure_note_en": c["structure_note_en"],
            "supplier_count": cluster_counts.get(c["slug"], 0),
        }
        for c in CHINA_INDUSTRIAL_CLUSTERS
    ]
    client.table("industrial_clusters").upsert(cluster_rows, on_conflict="slug").execute()

    # 2. 分批 Upsert 供应商实体表
    for i in range(0, len(entities), batch_size):
        chunk = entities[i : i + batch_size]
        client.table("suppliers").upsert(chunk, on_conflict="normalized_key").execute()

    # 3. 同步南美/欧洲区域品类宏观指标（如有）
    metrics_count = 0
    if regional_metrics:
        for i in range(0, len(regional_metrics), batch_size):
            chunk = regional_metrics[i : i + batch_size]
            client.table("regional_category_metrics").upsert(
                chunk, on_conflict="market_code,period_ym,hs_chapter,hs_code,source_name"
            ).execute()
            metrics_count += len(chunk)

    return {
        "clusters_upserted": len(cluster_rows),
        "suppliers_upserted": len(entities),
        "metrics_upserted": metrics_count,
    }
