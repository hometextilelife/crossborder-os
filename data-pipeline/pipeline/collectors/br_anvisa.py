"""巴西 ANVISA（国家卫生监督局）公开医疗/健康器械中国制造商采集器。

官方每日更新全量开放 CSV（100% 免费合法）：
https://dados.anvisa.gov.br/dados/TA_PRODUTO_SAUDE_SITE.csv
关键列：NOME_FABRICANTE（制造商）、NOME_PAIS_FABRIC（制造国）、NUMERO_REGISTRO_CADASTRO、NOME_TECNICO
"""

import csv
import io
import urllib.request
from pathlib import Path
from typing import List, Optional

from pipeline.config import RawSupplierRecord

ANVISA_CSV_URL = "https://dados.anvisa.gov.br/dados/TA_PRODUTO_SAUDE_SITE.csv"


def _http_get_bytes(url: str, timeout: int = 60) -> bytes:
    """优先使用 requests，未安装时自动回退至标准库 urllib。"""
    try:
        import requests

        resp = requests.get(url, timeout=timeout)
        resp.raise_for_status()
        return resp.content
    except ImportError:
        req = urllib.request.Request(url, headers={"User-Agent": "CrossBorderOS-Pipeline/1.0"})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.read()


def _is_china(country_val: str) -> bool:
    upper = (country_val or "").upper()
    return "CHINA" in upper or "REPÚBLICA POPULAR DA CHINA" in upper or "REPUBLICA POPULAR DA CHINA" in upper


def parse_anvisa_csv_text(csv_text: str, limit: int = 500) -> List[RawSupplierRecord]:
    """从 ANVISA CSV 文本中解析制造国为中国的公开制造商记录。"""
    records: List[RawSupplierRecord] = []
    # ANVISA CSV 通常以分号 ';' 分隔，兼容逗号
    sample = csv_text[:4096]
    delimiter = ";" if sample.count(";") >= sample.count(",") else ","

    reader = csv.DictReader(io.StringIO(csv_text), delimiter=delimiter)
    for row in reader:
        if len(records) >= limit:
            break

        # 统一字段名大小写与前后空格
        clean_row = {str(k).strip().upper(): (v or "").strip() for k, v in row.items() if k}
        country = clean_row.get("NOME_PAIS_FABRIC", "") or clean_row.get("PAIS_FABRICANTE", "")
        if not _is_china(country):
            continue

        maker = clean_row.get("NOME_FABRICANTE", "")
        if not maker:
            continue

        reg_id = clean_row.get("NUMERO_REGISTRO_CADASTRO", "") or clean_row.get("NUMERO_PROCESSO", "")
        if not reg_id or not any(ch.isdigit() for ch in reg_id):
            continue
        product_tech = clean_row.get("NOME_TECNICO", "") or clean_row.get("NOME_COMERCIAL", "")
        risk_class = clean_row.get("CLASSE_RISCO", "")
        raw_status = clean_row.get("SITUACAO_REGISTRO", "").strip()
        status = raw_status if raw_status and raw_status.upper() != "PUBLIC_RECORD" else "Listed · ANVISA"

        cats = [c for c in [product_tech, f"ANVISA Class {risk_class}" if risk_class else ""] if c]

        records.append(
            RawSupplierRecord(
                raw_name=maker,
                source_name="BR_ANVISA",
                market_code="BR",
                core_vertical="medical_beauty",
                address_en="China (Registered Legal Manufacturer in Brazil ANVISA)",
                categories=cats or ["Medical / Health Device (Brazil ANVISA)"],
                compliance_badge={
                    "region": "BR",
                    "body": "ANVISA",
                    "reg_id": reg_id,
                    "status": status,
                    "role": "Legal Manufacturer (Fabricante)",
                    "source_url": "https://consultas.anvisa.gov.br/#/saude/",
                },
            )
        )

    return records


def fetch_br_anvisa(limit: int = 500, local_csv_path: Optional[Path] = None) -> List[RawSupplierRecord]:
    """优先从本地缓存读取，否则从 ANVISA 官方公开地址拉取 CSV。"""
    if local_csv_path and local_csv_path.exists():
        raw_bytes = local_csv_path.read_bytes()
    else:
        raw_bytes = _http_get_bytes(ANVISA_CSV_URL, timeout=60)
        if local_csv_path:
            local_csv_path.parent.mkdir(parents=True, exist_ok=True)
            local_csv_path.write_bytes(raw_bytes)

    # ANVISA CSV 常见编码为 ISO-8859-1 或 UTF-8-SIG
    for enc in ("utf-8-sig", "iso-8859-1", "latin-1"):
        try:
            text = raw_bytes.decode(enc)
            return parse_anvisa_csv_text(text, limit=limit)
        except UnicodeDecodeError:
            continue

    return parse_anvisa_csv_text(raw_bytes.decode("latin-1", errors="ignore"), limit=limit)
