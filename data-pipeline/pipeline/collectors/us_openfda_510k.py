"""美国 openFDA 510(k) 医疗/美容/健康器械清关证书（Kxxxxxx）中国持证工厂采集器。

官方公开接口（免费、免 Key、100% 合法可商用）：
https://api.fda.gov/device/510k.json?search=country_code:CN&sort=decision_date:desc

商业价值：
- 覆盖 5,800+ 条中国制造商真实 FDA 510(k) 清关编号（如 K211354），
  直接解决 Amazon FBA / 独立站卖家验证工厂 510(k) 编号真伪与持证主体的刚需。
"""

import json
import os
import time
import urllib.parse
import urllib.request
from pathlib import Path
from typing import List, Optional

from pipeline.config import RawSupplierRecord

OPENFDA_510K_ENDPOINT = "https://api.fda.gov/device/510k.json"


def _http_get_json(url: str, params: dict, timeout: int = 30) -> dict:
    try:
        import requests

        resp = requests.get(url, params=params, timeout=timeout)
        resp.raise_for_status()
        return resp.json()
    except ImportError:
        query = urllib.parse.urlencode(params)
        req = urllib.request.Request(
            f"{url}?{query}",
            headers={"User-Agent": "SinoDossier-Pipeline/2.0"},
        )
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))


def _join_address(item: dict) -> str:
    parts = [
        item.get("address_1", ""),
        item.get("address_2", ""),
        item.get("city", ""),
        item.get("state", ""),
        item.get("postal_code", "") or item.get("zip_code", ""),
        item.get("country_code", ""),
    ]
    return ", ".join(str(p).strip() for p in parts if p and str(p).strip())


def fetch_us_openfda_510k(
    limit: int = 1200,
    api_key: Optional[str] = None,
    cache_path: Optional[Path] = None,
) -> List[RawSupplierRecord]:
    """按最新审批日期倒序拉取中国企业持有的真实 US FDA 510(k) 证书记录。"""
    cpath = Path(cache_path) if cache_path else None
    raw_items: list = []

    if cpath and cpath.exists() and cpath.stat().st_size > 100:
        cached = json.loads(cpath.read_text(encoding="utf-8"))
        if len(cached) >= min(limit, 200):
            raw_items = cached[:limit]

    if not raw_items:
        key = api_key or os.getenv("OPENFDA_API_KEY", "").strip()
        page_size = 100
        skip = 0

        while len(raw_items) < limit:
            params = {
                "search": "country_code:CN",
                "sort": "decision_date:desc",
                "limit": min(page_size, limit - len(raw_items)),
                "skip": skip,
            }
            if key:
                params["api_key"] = key

            try:
                payload = _http_get_json(OPENFDA_510K_ENDPOINT, params=params, timeout=30)
            except Exception as exc:
                # 容错：已拉到部分数据时不丢弃已获取批次
                if raw_items:
                    break
                raise exc

            results = payload.get("results", [])
            if not results:
                break
            raw_items.extend(results)
            skip += len(results)
            if len(results) < page_size:
                break
            time.sleep(0.22)

        if cpath and raw_items:
            cpath.parent.mkdir(parents=True, exist_ok=True)
            cpath.write_text(json.dumps(raw_items, ensure_ascii=False), encoding="utf-8")

    records: List[RawSupplierRecord] = []
    for item in raw_items:
        applicant = str(item.get("applicant") or "").strip()
        k_num = str(item.get("k_number") or "").strip().upper()
        if not applicant or not k_num:
            continue

        decision_code = str(item.get("decision_code") or "").strip().upper()
        decision_desc = str(item.get("decision_description") or "Cleared").strip()
        decision_date = str(item.get("decision_date") or "").strip()
        device_name = str(item.get("device_name") or "").strip()
        specialty = str(item.get("advisory_committee_description") or "").strip()

        cats = [c for c in [device_name, specialty, "US FDA 510(k) Cleared Device"] if c][:5]
        year_part = f" ({decision_date[:4]})" if len(decision_date) >= 4 else ""
        if decision_code.startswith("SE"):
            status_label = f"Cleared · SE{year_part}"
        elif decision_code:
            status_label = f"{decision_code}{year_part}"
        else:
            status_label = f"Cleared{year_part}"

        records.append(
            RawSupplierRecord(
                raw_name=applicant,
                source_name="US_OPENFDA_510K",
                market_code="US",
                core_vertical="medical_beauty",
                address_en=_join_address(item),
                city_hint=str(item.get("city") or "").strip(),
                province_hint=str(item.get("state") or "").strip(),
                categories=cats,
                compliance_badge={
                    "region": "US",
                    "body": "FDA_510K",
                    "reg_id": k_num,
                    "status": status_label,
                    "role": "510(k) Holder",
                    "source_url": f"https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID={k_num}",
                },
            )
        )

    return records
