#!/usr/bin/env python3
"""从美国消费品安全委员会（U.S. CPSC）官方公开 REST API 拉取 2024–2026 年中国原产消费品召回数据。

官方接口（100% 美国联邦政府免费开放数据）：
https://www.saferproducts.gov/RestWebServices/Recall?format=json&RecallDateStart=2024-01-01
"""

import datetime as dt
import json
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "src/data/cpsc-recalls-cn.json"
CPSC_API = "https://www.saferproducts.gov/RestWebServices/Recall?format=json&RecallDateStart=2024-01-01"


def main() -> None:
    req = urllib.request.Request(
        CPSC_API,
        headers={"User-Agent": "SinoDossier-Compliance/2.0", "Accept": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        raw = json.loads(resp.read().decode("utf-8"))

    cn_records = []
    for item in raw:
        countries = [
            str(c.get("Country") or "").strip()
            for c in (item.get("ManufacturerCountries") or [])
            if isinstance(c, dict)
        ]
        if not any("CHINA" in c.upper() for c in countries):
            continue

        recall_num = str(item.get("RecallNumber") or "").strip()
        title = str(item.get("Title") or "").strip()
        url = str(item.get("URL") or "").strip()
        date_str = str(item.get("RecallDate") or "")[:10]
        if not recall_num or not title or not url.startswith("https://www.cpsc.gov/"):
            continue

        hazards = [
            str(h.get("Name") or "").strip()
            for h in (item.get("Hazards") or [])
            if isinstance(h, dict) and h.get("Name")
        ]
        firms = []
        for field in ("Manufacturers", "Importers", "Distributors"):
            for f in item.get(field) or []:
                if isinstance(f, dict) and f.get("Name"):
                    name = str(f["Name"]).strip()
                    if name and name not in firms:
                        firms.append(name)
        products = [
            str(p.get("Name") or "").strip()
            for p in (item.get("Products") or [])
            if isinstance(p, dict) and p.get("Name")
        ]

        cn_records.append({
            "id": recall_num,
            "d": date_str,
            "t": title[:160],
            "p": ", ".join(products[:2])[:110],
            "f": ", ".join(firms[:3])[:110],
            "h": (hazards[0] if hazards else "Product Safety Hazard")[:160],
            "u": url,
        })

    # 按召回日期倒序，保留最近 300 条最新中国原产官方召回（控制前端体积 < 120 KB）
    cn_records.sort(key=lambda r: (r["d"], r["id"]), reverse=True)
    top_records = cn_records[:300]

    payload = {
        "source": "U.S. Consumer Product Safety Commission (CPSC Official REST API)",
        "source_url": "https://www.saferproducts.gov/RestWebServices/Recall",
        "generated_at": dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%d"),
        "total_cn_recalls_2024_plus": len(cn_records),
        "indexed_count": len(top_records),
        "records": top_records,
    }
    OUT_PATH.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )
    print(
        f"✅ U.S. CPSC 官方中国原产召回库同步完成："
        f"共发现 {len(cn_records)} 条（2024+），写入最新 {len(top_records)} 条 → {OUT_PATH} ({OUT_PATH.stat().st_size / 1024:.1f} KB)"
    )


if __name__ == "__main__":
    main()
