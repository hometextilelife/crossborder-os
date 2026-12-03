"""欧盟 EUDAMED（欧洲医疗器械公开数据库）官方 SANTE DataLake v1.0 采集与解析器。

欧盟委员会官方公开接口（免费、免 Key、专为机器调用设计）：
https://api.datalake.sante.service.ec.europa.eu/eudamed/actors?ACT_COUNTRY_ISO2_CODE=CN&format=json&api-version=v1.0

隐私合规边界：
仅提取企业主体公开登记信息（ACTOR_ID / NAME / STATUS / ACTOR_TYPE / 公开地址），
严格忽略自然人姓名（PRRC_*）及联系邮箱/电话（ACT_EMAIL / ACT_TELEPHONE）。
"""

import json
import urllib.parse
import urllib.request
from pathlib import Path
from typing import List, Optional

from pipeline.config import RawSupplierRecord

EUDAMED_DATALAKE_ENDPOINT = (
    "https://api.datalake.sante.service.ec.europa.eu/eudamed/actors"
)


def parse_eu_eudamed_items(items: list, limit: int = 1000) -> List[RawSupplierRecord]:
    """统一解析欧盟 SANTE DataLake v1.0 返回的中国非欧盟制造商列表。"""
    records: List[RawSupplierRecord] = []
    for item in items:
        if len(records) >= limit:
            break

        country = str(
            item.get("ACT_COUNTRY_ISO2_CODE")
            or item.get("ACT_ADDR_COUNTRY_CODE")
            or item.get("countryIso2Code")
            or ""
        ).upper()
        if country and country != "CN":
            continue

        status = str(item.get("STATUS") or "Active").strip()
        if status.lower() in ("inactive", "cancelled", "revoked"):
            continue

        name = str(
            item.get("NAME")
            or item.get("ACT_NAME")
            or item.get("name")
            or ""
        ).strip()
        if not name:
            continue

        srn = str(
            item.get("ACTOR_ID")
            or item.get("ACT_SRN")
            or item.get("eudamedIdentifier")
            or "EUDAMED_ACTOR"
        ).strip()

        city = str(
            item.get("ACT_ADDR_CITY_NAME")
            or item.get("ACT_CITY")
            or item.get("cityName")
            or ""
        ).strip()
        building = str(item.get("ACT_ADDR_BUILDING_NUMBER") or "").strip()
        street = str(item.get("ACT_ADDR_STREET_NAME") or item.get("ACT_STREET") or "").strip()
        postal = str(item.get("ACT_ADDR_POSTAL_ZONE") or "").strip()

        addr_parts = [p for p in [building, street, city, postal, "China"] if p]
        addr = ", ".join(addr_parts)

        role = str(
            item.get("ACTOR_TYPE")
            or item.get("ACT_ROLE")
            or item.get("roleName")
            or "Manufacturer"
        ).strip()

        records.append(
            RawSupplierRecord(
                raw_name=name,
                source_name="EU_EUDAMED",
                market_code="EU",
                core_vertical="medical_beauty",
                address_en=addr,
                city_hint=city,
                categories=["EU MDR / IVDR Registered Medical & Health Manufacturer"],
                compliance_badge={
                    "region": "EU",
                    "body": "EUDAMED",
                    "reg_id": srn,
                    "status": status,
                    "role": f"Non-EU {role}",
                    "source_url": "https://ec.europa.eu/tools/eudamed/#/screen/search-eo",
                },
            )
        )

    return records


def parse_eu_eudamed_json(json_path: Path, limit: int = 1000) -> List[RawSupplierRecord]:
    """解析本地保存的 EUDAMED SANTE DataLake JSON 文件。"""
    if not json_path.exists():
        return []
    payload = json.loads(json_path.read_text(encoding="utf-8"))
    items = (
        payload
        if isinstance(payload, list)
        else payload.get("value") or payload.get("content") or payload.get("results") or []
    )
    return parse_eu_eudamed_items(items, limit=limit)


def fetch_eu_eudamed_live(
    limit: int = 1000,
    cache_path: Optional[Path] = None,
) -> List[RawSupplierRecord]:
    """从欧盟委员会官方 SANTE DataLake Public API 拉取中国注册制造商（支持本地缓存）。"""
    if cache_path and cache_path.exists() and cache_path.stat().st_size > 100:
        return parse_eu_eudamed_json(cache_path, limit=limit)

    params = urllib.parse.urlencode(
        {
            "ACT_COUNTRY_ISO2_CODE": "CN",
            "format": "json",
            "api-version": "v1.0",
        }
    )
    next_url: Optional[str] = f"{EUDAMED_DATALAKE_ENDPOINT}?{params}"
    collected = []

    while next_url and len(collected) < limit:
        req = urllib.request.Request(
            next_url,
            headers={
                "Content-Type": "application/json",
                "User-Agent": "CrossBorderOS-Pipeline/1.0",
            },
        )
        with urllib.request.urlopen(req, timeout=45) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        batch = data if isinstance(data, list) else data.get("value") or []
        if not batch:
            break
        collected.extend(batch)
        next_url = data.get("nextLink") if isinstance(data, dict) else None

    if cache_path and collected:
        cache_path.parent.mkdir(parents=True, exist_ok=True)
        cache_path.write_text(json.dumps({"value": collected}, ensure_ascii=False), encoding="utf-8")

    return parse_eu_eudamed_items(collected, limit=limit)
