"""美国 openFDA 医疗/健康/美容器械中国注册制造商采集器。

官方公开接口（免费，100% 合法可商用）：
https://api.fda.gov/device/registrationlisting.json?search=registration.iso_country_code:CN
"""

import json
import os
import time
import urllib.parse
import urllib.request
from typing import List, Optional

from pipeline.config import RawSupplierRecord

OPENFDA_ENDPOINT = "https://api.fda.gov/device/registrationlisting.json"


def _http_get_json(url: str, params: dict, timeout: int = 30) -> dict:
    """优先使用 requests，未安装时自动回退至标准库 urllib。"""
    try:
        import requests

        resp = requests.get(url, params=params, timeout=timeout)
        resp.raise_for_status()
        return resp.json()
    except ImportError:
        query = urllib.parse.urlencode(params)
        req = urllib.request.Request(f"{url}?{query}", headers={"User-Agent": "CrossBorderOS-Pipeline/1.0"})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))


def _join_address(reg: dict) -> str:
    parts = [
        reg.get("address_line_1", ""),
        reg.get("address_line_2", ""),
        reg.get("city", ""),
        reg.get("state_code", ""),
        reg.get("postal_code", ""),
        reg.get("iso_country_code", ""),
    ]
    return ", ".join(p.strip() for p in parts if p and str(p).strip())


def fetch_us_openfda(
    limit: int = 200,
    api_key: Optional[str] = None,
    cache_path=None,
) -> List[RawSupplierRecord]:
    """分页拉取在美国 FDA 注册的中国医疗/健康/美容器械企业（支持本地 JSON 缓存）。"""
    from pathlib import Path

    cpath = Path(cache_path) if cache_path else None
    raw_items = []

    if cpath and cpath.exists() and cpath.stat().st_size > 100:
        raw_items = json.loads(cpath.read_text(encoding="utf-8"))[:limit]
    else:
        key = api_key or os.getenv("OPENFDA_API_KEY", "").strip()
        page_size = min(100, max(1, limit))
        skip = 0

        while len(raw_items) < limit:
            params = {
                "search": "registration.iso_country_code:CN",
                "limit": min(page_size, limit - len(raw_items)),
                "skip": skip,
            }
            if key:
                params["api_key"] = key

            payload = _http_get_json(OPENFDA_ENDPOINT, params=params, timeout=30)
            results = payload.get("results", [])
            if not results:
                break
            raw_items.extend(results)
            skip += len(results)
            if len(results) < page_size:
                break
            time.sleep(0.25)

        if cpath and raw_items:
            cpath.parent.mkdir(parents=True, exist_ok=True)
            cpath.write_text(json.dumps(raw_items, ensure_ascii=False), encoding="utf-8")

    records: List[RawSupplierRecord] = []
    for item in raw_items:
        reg = item.get("registration") or {}
        name = (reg.get("name") or "").strip()
        if not name:
            continue

        reg_number = str(reg.get("registration_number") or reg.get("fei_number") or "").strip()
        # 严格过滤尚未分配正式数字注册号的待审记录（避免写入 "REGISTERED" 占位符）
        if not reg_number or not any(ch.isdigit() for ch in reg_number):
            continue
        raw_status = str(reg.get("status_code") or "1").strip().lower()
        if raw_status == "1" or raw_status == "active":
            status_label = "Active (FDA)"
        elif raw_status == "5":
            status_label = "Pending (FDA)"
        else:
            status_label = "Registered (FDA)"
        est_types = item.get("establishment_type") or []
        role_str = ", ".join(est_types) if isinstance(est_types, list) else str(est_types)

        categories = []
        for prod in item.get("products") or []:
            openfda_meta = prod.get("openfda") or {}
            dev_name = openfda_meta.get("device_name")
            specialty = openfda_meta.get("medical_specialty_description")
            if dev_name:
                categories.append(str(dev_name).strip())
            elif specialty:
                categories.append(str(specialty).strip())

        unique_cats = list(dict.fromkeys(categories))[:6]

        records.append(
            RawSupplierRecord(
                raw_name=name,
                source_name="US_OPENFDA",
                market_code="US",
                core_vertical="medical_beauty",
                address_en=_join_address(reg),
                city_hint=str(reg.get("city") or "").strip(),
                province_hint=str(reg.get("state_code") or "").strip(),
                categories=unique_cats or ["Medical / Health Device"],
                compliance_badge={
                    "region": "US",
                    "body": "FDA",
                    "reg_id": reg_number,
                    "status": status_label,
                    "role": role_str or "Registered Establishment",
                    "source_url": "https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfRL/rl.cfm",
                },
            )
        )

    return records
