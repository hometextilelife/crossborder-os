"""巴西 ANATEL（国家电信局）官方公开认证 ZIP/CSV 解析器。

官方免费直链（定期更新）：
https://www.anatel.gov.br/dadosabertos/paineis_de_dados/certificacao_de_produtos/produtos_certificados.zip
内部 CSV：Produtos_Homologados_Anatel.csv（分号分隔，UTF-8-SIG）
关键列：
- Nome do Fabricante（制造商英文名）
- País do Fabricante / CodISO（制造国：CHINA / CN）
- Número de Homologação（ANATEL 证书编号）
- Situação do Requerimento（优先保留有效证书：Homologação Emitida）
- Tipo do Produto / Categoria do Produto（无线/物联网/电池/充电器/安防/光伏逆变器等）
"""

import csv
import io
import urllib.request
import zipfile
from collections import defaultdict
from pathlib import Path
from typing import Dict, List, Optional

from pipeline.config import RawSupplierRecord

ANATEL_ZIP_URL = (
    "https://www.anatel.gov.br/dadosabertos/paineis_de_dados/"
    "certificacao_de_produtos/produtos_certificados.zip"
)


def fetch_br_anatel_live(
    limit: int = 600,
    cache_zip_path: Optional[Path] = None,
    active_only: bool = True,
) -> List[RawSupplierRecord]:
    """自动从巴西 ANATEL 官方开放数据下载最新 ZIP（支持本地缓存）并解析。"""
    target_path = cache_zip_path or Path("data-pipeline/.cache/produtos_certificados.zip")
    if not target_path.exists() or target_path.stat().st_size < 100_000:
        target_path.parent.mkdir(parents=True, exist_ok=True)
        req = urllib.request.Request(
            ANATEL_ZIP_URL,
            headers={"User-Agent": "CrossBorderOS-Pipeline/1.0"},
        )
        with urllib.request.urlopen(req, timeout=120) as resp:
            target_path.write_bytes(resp.read())
    return parse_br_anatel_csv(target_path, limit=limit, active_only=active_only)

# 将巴西葡语产品大类映射到英文采购标准标签（方便欧美及拉美买家搜索）
PT_PRODUCT_TO_EN = [
    ("INVERSOR", "Solar Inverter / PV Power"),
    ("FOTOVOLTAIC", "Solar PV / Renewable Energy"),
    ("BATERIA DE LÍTIO", "Lithium Battery / Portable Power"),
    ("BATERIA", "Battery & Power Storage"),
    ("CARREGADOR INDUTIVO", "Wireless Charger"),
    ("CARREGADOR", "Power Adapter & Charger"),
    ("TRANSCEPTOR DE RADIAÇÃO RESTRITA", "Smart IoT / Bluetooth & Wi-Fi Device"),
    ("RADIOCOMUNICAÇÃO", "Wireless Radio & Smart Hardware"),
    ("REDE DE DADOS", "Networking & Router Hardware"),
    ("ONT", "Fiber Optic / ONT Telecom Hardware"),
    ("ANTENA", "Telecom Antenna"),
    ("IDENTIFICAÇÃO POR RADIOFREQUÊNCIAS", "RFID / Smart Access Control"),
    ("CÂMERA", "Smart Security Camera"),
    ("MONITOR", "Smart Display / Monitor"),
    ("TELEFONE", "Mobile & Telecom Device"),
    ("MODEM", "4G/5G IoT Modem & Gateway"),
    ("ROTEADOR", "Wi-Fi Router & Mesh System"),
]


def _translate_anatel_product(raw_pt: str) -> str:
    up = (raw_pt or "").upper()
    for kw, en in PT_PRODUCT_TO_EN:
        if kw in up:
            return en
    return (raw_pt or "Wireless / Electronic Device").strip()


def _is_china_anatel(country: str, iso_code: str, maker: str) -> bool:
    iso = (iso_code or "").strip().upper()
    if iso in ("CN", "CHN"):
        return True
    c_up = (country or "").strip().upper()
    if "CHINA" in c_up:
        return True
    if not c_up and not iso:
        n_up = (maker or "").upper()
        hints = (
            "SHENZHEN", "DONGGUAN", "GUANGZHOU", "HANGZHOU", "SUZHOU",
            "NINGBO", "SHANGHAI", "XIAMEN", "ZHEJIANG", "GUANGDONG",
            "JIANGSU", "FUJIAN", "HUIZHOU", "ZHONGSHAN", "FOSHAN",
        )
        return any(h in n_up for h in hints)
    return False


def _open_csv_stream(path: Path):
    """兼容直接传入 .zip 或已解压的 .csv 文件。"""
    if path.suffix.lower() == ".zip":
        zf = zipfile.ZipFile(path)
        csv_names = [n for n in zf.namelist() if n.lower().endswith(".csv")]
        if not csv_names:
            zf.close()
            return None, None
        f = zf.open(csv_names[0])
        return zf, io.TextIOWrapper(f, encoding="utf-8-sig", errors="ignore")
    f = path.open("rb")
    return None, io.TextIOWrapper(f, encoding="utf-8-sig", errors="ignore")


def parse_br_anatel_csv(
    source_path: Path,
    limit: int = 300,
    active_only: bool = True,
) -> List[RawSupplierRecord]:
    """解析巴西 ANATEL 官方 ZIP/CSV，按有效证书数倒序提取高频中国消费电子/物联网/光伏制造商。"""
    if not source_path.exists():
        return []

    zf, stream = _open_csv_stream(source_path)
    if stream is None:
        return []

    # 先按制造商聚合有效证书与产品类别，优先挑出高频活跃源头厂（含光伏/物联网/安防/充电储能）
    agg: Dict[str, dict] = defaultdict(
        lambda: {
            "raw_name": "",
            "cert_count": 0,
            "sample_certs": [],
            "categories": [],
            "status": "Homologação Emitida",
            "is_solar_or_iot": False,
        }
    )

    try:
        first_chunk = stream.read(4096)
        delimiter = ";" if first_chunk.count(";") >= first_chunk.count(",") else ","
        full_iter = io.StringIO(first_chunk + stream.read())
        reader = csv.DictReader(full_iter, delimiter=delimiter)

        for row in reader:
            clean = {str(k).strip().upper(): (v or "").strip() for k, v in row.items() if k}

            req_status = (
                clean.get("SITUAÇÃO DO REQUERIMENTO")
                or clean.get("SITUACAO DO REQUERIMENTO")
                or clean.get("SITUAÇÃO DO CERTIFICADO")
                or clean.get("SITUACAO")
                or ""
            )
            if active_only and req_status and "EMITIDA" not in req_status.upper() and "ATIV" not in req_status.upper():
                continue

            maker = (
                clean.get("NOME DO FABRICANTE")
                or clean.get("FABRICANTE")
                or clean.get("NOME_FABRICANTE")
                or ""
            )
            country = (
                clean.get("PAÍS DO FABRICANTE")
                or clean.get("PAIS DO FABRICANTE")
                or clean.get("PAIS_FABRICANTE")
                or ""
            )
            iso_code = clean.get("CODISO") or ""
            if not maker or not _is_china_anatel(country, iso_code, maker):
                continue

            key = maker.upper()
            bucket = agg[key]
            if not bucket["raw_name"]:
                bucket["raw_name"] = maker
            bucket["cert_count"] += 1
            if req_status:
                bucket["status"] = req_status

            homolog_id = (
                clean.get("NÚMERO DE HOMOLOGAÇÃO")
                or clean.get("NUMERO DE HOMOLOGACAO")
                or clean.get("NUMERO_HOMOLOGACAO")
                or ""
            )
            if homolog_id and len(bucket["sample_certs"]) < 3 and homolog_id not in bucket["sample_certs"]:
                bucket["sample_certs"].append(homolog_id)

            raw_type = (
                clean.get("TIPO DO PRODUTO")
                or clean.get("CATEGORIA DO PRODUTO")
                or clean.get("TIPO_PRODUTO")
                or ""
            )
            en_cat = _translate_anatel_product(raw_type)
            maker_and_model_up = (maker + " " + (clean.get("NOME COMERCIAL") or "") + " " + raw_type).upper()
            if any(k in maker_and_model_up for k in ("SOLAR", "INVERTER", "INVERSOR", "PHOTOVOLTAIC", "FOTOVOLTAIC", "SUNGROW", "GOODWE", "DEYE", "GROWATT", "GINLONG", "FOXESS", "HOYMILES", "NEW ENERGY")):
                en_cat = "Solar Inverter & Energy Storage"
                bucket["is_solar_or_iot"] = True
            elif any(k in maker_and_model_up for k in ("ECOFLOW", "ANKER", "BYD", "BATTERY", "BATERIA", "POWER SUPPLY")):
                if "Portable Power & Energy Storage" not in bucket["categories"]:
                    bucket["categories"].append("Portable Power & Energy Storage")
                bucket["is_solar_or_iot"] = True

            if en_cat and en_cat not in bucket["categories"] and len(bucket["categories"]) < 5:
                bucket["categories"].append(en_cat)
            if any(k in en_cat.upper() for k in ("SOLAR", "BATTERY", "IOT", "SECURITY", "CHARGER", "STORAGE")):
                bucket["is_solar_or_iot"] = True
    finally:
        stream.close()
        if zf is not None:
            zf.close()

    # 优先排序：有效证书多 + 光伏/物联网/储能/安防类核心高客单厂排前
    ranked = sorted(
        agg.values(),
        key=lambda x: (x["is_solar_or_iot"], x["cert_count"]),
        reverse=True,
    )[:limit]

    records: List[RawSupplierRecord] = []
    for item in ranked:
        certs = item["sample_certs"] or ["HOMOLOGATED"]
        # 保留前 3 个真实 ANATEL 认证编号（独立 reg_id，便于买家直接按证书号精确反查）
        for cid in certs[:3]:
            records.append(
                RawSupplierRecord(
                    raw_name=item["raw_name"],
                    source_name="BR_ANATEL",
                    market_code="BR",
                    core_vertical="electronics_iot",
                    address_en="China (Brazil ANATEL Certified Electronics / IoT Manufacturer)",
                    categories=item["categories"] or ["Wireless / Smart Electronics (Brazil ANATEL)"],
                    compliance_badge={
                        "region": "BR",
                        "body": "ANATEL",
                        "reg_id": cid,
                        "status": f"Active ({item['cert_count']} certs)" if item["cert_count"] > 1 else "Active",
                        "role": "Certified Manufacturer",
                        "source_url": "https://informacoes.anatel.gov.br/paineis/certificacao-de-produtos/consulta-de-produtos",
                    },
                )
            )

    return records
