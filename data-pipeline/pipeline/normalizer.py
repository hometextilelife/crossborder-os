"""跨洲实体标准化、货代噪音过滤、产业带映射与多源归并引擎。"""

import re
import unicodedata
from difflib import SequenceMatcher
from typing import Any, Dict, List, Optional, Tuple

from pipeline.config import (
    CHINA_INDUSTRIAL_CLUSTERS,
    FREIGHT_NOISE_KEYWORDS,
    MANUFACTURING_INDICATIVE_KEYWORDS,
    RawSupplierRecord,
    TRADING_INDICATIVE_KEYWORDS,
)

try:
    from rapidfuzz import fuzz as _rf_fuzz
except ImportError:
    _rf_fuzz = None


def _similarity(a: str, b: str) -> float:
    """计算两个标准化公司名之间的 0-100 相似度（优先 rapidfuzz，缺失时回退标准库）。"""
    if _rf_fuzz is not None:
        return float(_rf_fuzz.ratio(a, b))
    return SequenceMatcher(None, a, b).ratio() * 100.0


def normalize_company_name(raw_name: str) -> str:
    """统一大小写、去重音符号与常见尾缀差异，生成稳定的归并键。"""
    text = unicodedata.normalize("NFKD", raw_name or "")
    text = text.encode("ascii", "ignore").decode("ascii").upper()
    text = text.replace("&", " AND ")
    # 去除括号内备注（如 "(CHINA)" 之外的干扰标点）并统一标点为空格
    text = re.sub(r"[^A-Z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()

    # 统一公司形态缩写，便于跨美/欧/南美拼写合并
    replacements = [
        (r"\bCO\s+LIMITED\b", "CO LTD"),
        (r"\bCOMPANY\s+LIMITED\b", "CO LTD"),
        (r"\bLIMITED\b", "LTD"),
        (r"\bCORPORATION\b", "CORP"),
        (r"\bINCORPORATED\b", "INC"),
        (r"\bIMP\s+AND\s+EXP\b", "IMPORT AND EXPORT"),
        (r"\bIMP\s+EXP\b", "IMPORT AND EXPORT"),
        (r"\bBIO\s+MEDICAL\b", "BIOMEDICAL"),
        (r"\bTECH\b", "TECHNOLOGY"),
    ]
    for pattern, repl in replacements:
        text = re.sub(pattern, repl, text)

    return re.sub(r"\s+", " ", text).strip()


def make_slug(canonical_name: str) -> str:
    """生成干净的英文 SEO URL slug。"""
    norm = normalize_company_name(canonical_name).lower()
    slug = re.sub(r"[^a-z0-9]+", "-", norm).strip("-")
    return slug[:96] or "china-supplier"


def is_freight_noise(raw_name: str) -> bool:
    """判断是否为货代/船公司/报关行等非真实供应商噪音。"""
    norm = normalize_company_name(raw_name)
    if len(norm) < 4:
        return True
    for kw in FREIGHT_NOISE_KEYWORDS:
        if kw in norm:
            return True
    return False


def classify_name_pattern(raw_name: str) -> str:
    """基于客观命名规则判断实体名称特征（不构成武断定性）。"""
    norm = normalize_company_name(raw_name)
    has_trading = any(kw in norm for kw in TRADING_INDICATIVE_KEYWORDS)
    has_mfg = any(kw in norm for kw in MANUFACTURING_INDICATIVE_KEYWORDS)

    if has_trading and not has_mfg:
        return "trading_indicative"
    if has_mfg and not has_trading:
        return "manufacturing_indicative"
    return "mixed"


def match_industrial_cluster(
    raw_name: str, address_en: str = "", city_hint: str = ""
) -> Tuple[Optional[str], Optional[str], Optional[str], Optional[str]]:
    """根据公司名与地址匹配中国核心外贸产业带。

    返回: (city, province, cluster_slug, cluster_name_en)
    """
    haystack = " ".join([raw_name or "", address_en or "", city_hint or ""]).upper()
    haystack = re.sub(r"[^A-Z0-9\s]", " ", haystack)

    for cluster in CHINA_INDUSTRIAL_CLUSTERS:
        for kw in cluster["city_keywords"]:
            if re.search(rf"\b{re.escape(kw)}\b", haystack):
                return (
                    cluster["city"],
                    cluster["province"],
                    cluster["slug"],
                    cluster["name_en"],
                )

    return (city_hint.title() if city_hint else None, None, None, None)


def _merge_unique(existing: List[str], additions: List[str], max_items: int = 20) -> List[str]:
    seen = set(existing)
    out = list(existing)
    for item in additions:
        val = (item or "").strip()
        if val and val not in seen:
            seen.add(val)
            out.append(val)
            if len(out) >= max_items:
                break
    return out


def _dedupe_badges(badges: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    seen = set()
    out = []
    for b in badges:
        if not b:
            continue
        sig = (b.get("region"), b.get("body"), b.get("reg_id"))
        if sig not in seen:
            seen.add(sig)
            out.append(b)
    return out


def _bucket_keys(norm_key: str) -> List[str]:
    """生成前缀分桶键，将模糊归并从 O(N^2) 降为近似 O(N)，支撑万级实体秒级去重。"""
    tokens = norm_key.split()
    keys = []
    if tokens:
        keys.append(f"t0:{tokens[0][:6]}")
        if len(tokens) >= 2:
            keys.append(f"t01:{tokens[0][:4]}_{tokens[1][:4]}")
    if len(norm_key) >= 6:
        keys.append(f"p6:{norm_key[:6]}")
    return keys or ["fallback"]


def merge_cross_market_records(
    records: List[RawSupplierRecord],
    fuzzy_threshold: float = 93.0,
) -> Tuple[List[Dict[str, Any]], Dict[str, int]]:
    """将美/欧/南美多源原始记录去噪、标准化并归并为统一实体列表。"""
    entities_by_key: Dict[str, Dict[str, Any]] = {}
    buckets: Dict[str, List[str]] = {}
    stats = {
        "input_records": len(records),
        "filtered_freight_noise": 0,
        "exact_merged": 0,
        "fuzzy_merged": 0,
        "output_entities": 0,
    }

    for rec in records:
        if is_freight_noise(rec.raw_name):
            stats["filtered_freight_noise"] += 1
            continue

        norm_key = normalize_company_name(rec.raw_name)
        city, province, cluster_slug, cluster_name = match_industrial_cluster(
            rec.raw_name, rec.address_en, rec.city_hint
        )
        if not province and rec.province_hint:
            province = rec.province_hint

        target_key = None
        if norm_key in entities_by_key:
            target_key = norm_key
            stats["exact_merged"] += 1
        else:
            # 仅在命中的前缀分桶内做跨洲拼写模糊归并（兼顾精度与万级吞吐）
            candidate_keys = set()
            for bk in _bucket_keys(norm_key):
                for ek in buckets.get(bk, ()):
                    candidate_keys.add(ek)

            for existing_key in candidate_keys:
                if abs(len(existing_key) - len(norm_key)) > 6:
                    continue
                existing_ent = entities_by_key[existing_key]
                if existing_ent["city"] and city and existing_ent["city"] != city:
                    continue
                if _similarity(existing_key, norm_key) >= fuzzy_threshold:
                    target_key = existing_key
                    stats["fuzzy_merged"] += 1
                    break

        if target_key is None:
            slug = make_slug(rec.raw_name)
            for bk in _bucket_keys(norm_key):
                buckets.setdefault(bk, []).append(norm_key)
            entities_by_key[norm_key] = {
                "slug": slug,
                "canonical_name_en": rec.raw_name.strip(),
                "normalized_key": norm_key,
                "aliases": [rec.raw_name.strip()],
                "city": city,
                "province": province,
                "industrial_cluster_slug": cluster_slug,
                "industrial_cluster_name": cluster_name,
                "address_en": rec.address_en.strip(),
                "name_pattern": classify_name_pattern(rec.raw_name),
                "core_vertical": rec.core_vertical,
                "primary_categories": _merge_unique([], rec.categories, max_items=10),
                "hs_codes": _merge_unique([], rec.hs_codes, max_items=10),
                "target_markets": [rec.market_code],
                "compliance_badges": [rec.compliance_badge] if rec.compliance_badge else [],
                "risk_alerts": [rec.risk_alert] if rec.risk_alert else [],
                "data_sources": [rec.source_name],
                "source_record_count": 1,
                "cross_market_score": 1,
                "is_published": False,
            }
        else:
            ent = entities_by_key[target_key]
            ent["aliases"] = _merge_unique(ent["aliases"], [rec.raw_name.strip()], max_items=12)
            # 优先保留信息更完整的英文地址
            if len(rec.address_en.strip()) > len(ent["address_en"]):
                ent["address_en"] = rec.address_en.strip()
            if not ent["city"] and city:
                ent["city"] = city
            if not ent["province"] and province:
                ent["province"] = province
            if not ent["industrial_cluster_slug"] and cluster_slug:
                ent["industrial_cluster_slug"] = cluster_slug
                ent["industrial_cluster_name"] = cluster_name
            ent["primary_categories"] = _merge_unique(ent["primary_categories"], rec.categories, max_items=10)
            ent["hs_codes"] = _merge_unique(ent["hs_codes"], rec.hs_codes, max_items=10)
            ent["target_markets"] = _merge_unique(ent["target_markets"], [rec.market_code], max_items=10)
            ent["data_sources"] = _merge_unique(ent["data_sources"], [rec.source_name], max_items=10)
            if rec.compliance_badge:
                ent["compliance_badges"] = _dedupe_badges(ent["compliance_badges"] + [rec.compliance_badge])
            if rec.risk_alert:
                ent["risk_alerts"].append(rec.risk_alert)
            ent["source_record_count"] += 1
            ent["cross_market_score"] = len(ent["target_markets"])

    # 按跨洲足迹得分 + 官方记录数倒序排列（最值钱的多洲认证实体排最前）
    merged_list = sorted(
        entities_by_key.values(),
        key=lambda e: (e["cross_market_score"], e["source_record_count"], len(e["address_en"])),
        reverse=True,
    )
    stats["output_entities"] = len(merged_list)
    return merged_list, stats
