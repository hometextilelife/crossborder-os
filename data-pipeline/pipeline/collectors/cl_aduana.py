"""智利国家海关总署（Servicio Nacional de Aduanas）公开进口 CSV 聚合器。

官方免费数据入口：
- https://www.aduana.cl （Estadísticas -> Importación -> Base de Datos）
- https://datos.gob.cl （搜索 Servicio Nacional de Aduanas）

用于提取智利从中国进口的三大刚需品类（HS 85 电子/光伏、HS 90 医疗美容、HS 73/82/96 厨具五金）
月度 CIF 金额与单量，支撑南美区域产业带页面与选品趋势数据。
"""

import csv
from collections import defaultdict
from pathlib import Path
from typing import Any, Dict, List

from pipeline.config import CHILE_IMPORT_OPERATION_CODES, HS_CHAPTER_TO_VERTICAL


def _parse_float(val: str) -> float:
    cleaned = (val or "0").strip().replace(".", "").replace(",", ".")
    try:
        return float(cleaned)
    except ValueError:
        try:
            return float((val or "0").strip().replace(",", ""))
        except ValueError:
            return 0.0


def aggregate_chile_aduana_csv(csv_path: Path, period_ym: str = "2026-10") -> List[Dict[str, Any]]:
    """按 HS 章节与 6 位税号聚合智利自中国进口的刚需品类指标。"""
    if not csv_path.exists():
        return []

    raw_bytes = csv_path.read_bytes()
    text = raw_bytes.decode("latin-1", errors="ignore")
    sample = text[:4096]
    delimiter = ";" if sample.count(";") >= sample.count(",") else ","

    buckets: Dict[tuple, Dict[str, Any]] = defaultdict(lambda: {"cif": 0.0, "lines": 0})

    reader = csv.DictReader(text.splitlines(), delimiter=delimiter)
    for row in reader:
        clean = {str(k).strip().upper(): (v or "").strip() for k, v in row.items() if k}

        # 1. 过滤纯进口操作代码（依据智利海关官方说明）
        op_type = clean.get("TIPO_OPERACION") or clean.get("TIP_OPER") or clean.get("COD_OPER") or ""
        if op_type and op_type not in CHILE_IMPORT_OPERATION_CODES:
            continue

        # 2. 过滤原产国为中国（智利海关代码 336 或文本 CHINA）
        origin = (clean.get("PAIS_ORIGEN") or clean.get("PAIS_ORIG") or clean.get("ORIGEN") or "").upper()
        if "336" not in origin and "CHINA" not in origin:
            continue

        # 3. 提取 HS 税号并匹配核心品类
        hs_raw = "".join(ch for ch in (clean.get("ARANCEL") or clean.get("PARTIDA") or clean.get("HS_CODE") or "") if ch.isdigit())
        if len(hs_raw) < 2:
            continue
        hs_chapter = hs_raw[:2]
        vertical = HS_CHAPTER_TO_VERTICAL.get(hs_chapter)
        if not vertical:
            continue

        hs6 = hs_raw[:6]
        cif_val = _parse_float(clean.get("CIF_ITEM") or clean.get("MONTO_CIF") or clean.get("VALOR_CIF") or "0")

        key = (hs_chapter, hs6, vertical)
        buckets[key]["cif"] += cif_val
        buckets[key]["lines"] += 1

    metrics = []
    for (hs_chapter, hs6, vertical), agg in buckets.items():
        metrics.append(
            {
                "market_code": "CL",
                "period_ym": period_ym,
                "hs_chapter": hs_chapter,
                "hs_code": hs6,
                "core_vertical": vertical,
                "china_cif_usd": round(agg["cif"], 2),
                "shipment_lines": agg["lines"],
                "source_name": "CL_ADUANA_OPEN",
            }
        )

    metrics.sort(key=lambda x: x["china_cif_usd"], reverse=True)
    return metrics
