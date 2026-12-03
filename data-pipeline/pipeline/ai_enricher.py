"""合规多语言（EN / ES / PT-BR）实体摘要与打款前核验要点生成器。

设计原则：
1. 默认零 LLM 费用即可生成高质量、零幻觉、严格区分“公开事实”与“需人工核验缺口”的三语摘要；
2. 可选启用 OpenAI 兼容模型做更细腻的产业带语义润色，且严格约束禁止编造任何未验证的工商/司法结论。
"""

import json
import os
from typing import Any, Dict, List

from pipeline.config import CHINA_INDUSTRIAL_CLUSTERS

_CLUSTER_MAP = {c["slug"]: c for c in CHINA_INDUSTRIAL_CLUSTERS}


def build_deterministic_summary(entity: Dict[str, Any]) -> Dict[str, Dict[str, Any]]:
    """零幻觉确定性生成 EN / ES / PT-BR 三语客观档案摘要。"""
    name = entity["canonical_name_en"]
    markets = ", ".join(entity.get("target_markets") or ["Global"])
    bodies = ", ".join(sorted({b.get("body", "") for b in entity.get("compliance_badges") or [] if b.get("body")})) or "public trade registries"
    cluster = _CLUSTER_MAP.get(entity.get("industrial_cluster_slug") or "")
    cluster_note_en = (
        cluster["structure_note_en"]
        if cluster
        else "Verify whether the contracting company holds direct manufacturing scope or operates as an affiliated export subsidiary."
    )
    pattern = entity.get("name_pattern", "mixed")

    if pattern == "trading_indicative":
        pattern_en = (
            f"The English name of {name} contains trading/export terminology, which commonly indicates "
            "an Export Subsidiary (Structure B) or Trading Intermediary (Structure C)."
        )
        pattern_es = (
            f"El nombre en inglés de {name} incluye términos de comercio/exportación, lo que suele indicar "
            "una filial exportadora vinculada a una fábrica (Estructura B) o un intermediario comercial (Estructura C)."
        )
        pattern_pt = (
            f"O nome em inglês de {name} contém termos de comércio/exportação, o que normalmente indica "
            "uma filial exportadora ligada a uma fábrica (Estrutura B) ou uma trading intermediária (Estrutura C)."
        )
    elif pattern == "manufacturing_indicative":
        pattern_en = (
            f"The English name of {name} reflects manufacturing/industrial terminology and appears in {bodies} "
            f"public records across {markets}. Domestic Chinese registry checks are still required to confirm active scope and legal standing."
        )
        pattern_es = (
            f"El nombre en inglés de {name} indica perfil industrial/fabricante y figura en registros públicos ({bodies}) "
            f"en {markets}. Aún se recomienda verificar el registro oficial en China antes de transferir el depósito."
        )
        pattern_pt = (
            f"O nome em inglês de {name} sugere perfil industrial/fabricante e consta em registros públicos ({bodies}) "
            f"em {markets}. Ainda é recomendável validar o registro oficial na China antes de enviar o sinal."
        )
    else:
        pattern_en = (
            f"{name} appears in public regulatory/trade listings ({bodies}) covering {markets}. "
            "Its exact Chinese domestic ownership structure requires official Chinese registry verification."
        )
        pattern_es = (
            f"{name} aparece en registros públicos ({bodies}) para {markets}. "
            "Su estructura societaria exacta en China requiere verificación en el registro oficial chino."
        )
        pattern_pt = (
            f"{name} consta em registros públicos ({bodies}) para {markets}. "
            "A estrutura societária exata na China exige verificação no registro empresarial chinês."
        )

    return {
        "en": {
            "overview": pattern_en,
            "cluster_context": cluster_note_en,
            "pre_wire_focus": [
                "Confirm the exact 18-digit Chinese Unified Social Credit Code & statutory business scope.",
                "Cross-check shareholder linkage if invoicing through an export arm or Hong Kong bank account.",
                "Screen 3-year Chinese court enforcement and abnormal-operations records before wiring deposit.",
            ],
        },
        "es": {
            "overview": pattern_es,
            "cluster_context": cluster["name_es"] if cluster else "Clúster manufacturero de exportación en China.",
            "pre_wire_focus": [
                "Confirmar el Código de Crédito Social Unificado de 18 dígitos y el alcance de fabricación.",
                "Verificar vínculo accionario si facturan mediante filial exportadora o cuenta en Hong Kong.",
                "Revisar historial judicial y ejecuciones vigentes en China (últimos 3 años) antes de pagar.",
            ],
        },
        "pt": {
            "overview": pattern_pt,
            "cluster_context": cluster["name_pt"] if cluster else "Polo industrial exportador na China.",
            "pre_wire_focus": [
                "Confirmar o Código de Crédito Social Unificado (18 dígitos) e o escopo industrial oficial.",
                "Checar vínculo societário caso o faturamento ocorra via trading ou conta em Hong Kong.",
                "Consultar processos judiciais e restrições ativas na China (3 anos) antes do câmbio.",
            ],
        },
    }


def enrich_entities(entities: List[Dict[str, Any]], use_llm: bool = False) -> List[Dict[str, Any]]:
    """为清洗后的跨洲实体批量填充多语言合规摘要。"""
    api_key = os.getenv("OPENAI_API_KEY", "").strip()
    client = None
    model = os.getenv("OPENAI_MODEL", "gpt-4o-mini").strip()

    if use_llm and api_key:
        try:
            from openai import OpenAI

            client = OpenAI(
                api_key=api_key,
                base_url=os.getenv("OPENAI_BASE_URL") or None,
            )
        except Exception:
            client = None

    for ent in entities:
        base_summary = build_deterministic_summary(ent)
        if client is None:
            ent["ai_summary"] = base_summary
            continue

        # 可选 LLM 精修：仅基于传入客观 JSON 改写，严禁杜撰任何未提供的工商/财务事实
        prompt = (
            "You are a neutral commercial due-diligence analyst. Based strictly on the provided public "
            "record JSON, refine the English 2-sentence neutral overview and 3 pre-wire checks. "
            "NEVER invent paid-in capital, employee counts, lawsuits, or label any company a 'fake factory'. "
            "Return JSON with keys: overview, cluster_context, pre_wire_focus (list of 3 strings).\n\n"
            f"DATA: {json.dumps({k: ent[k] for k in ('canonical_name_en','city','industrial_cluster_name','name_pattern','target_markets','primary_categories','data_sources')}, ensure_ascii=False)}"
        )
        try:
            resp = client.chat.completions.create(
                model=model,
                temperature=0.2,
                response_format={"type": "json_object"},
                messages=[{"role": "user", "content": prompt}],
            )
            refined_en = json.loads(resp.choices[0].message.content or "{}")
            if refined_en.get("overview") and isinstance(refined_en.get("pre_wire_focus"), list):
                base_summary["en"] = refined_en
        except Exception:
            pass

        ent["ai_summary"] = base_summary

    return entities
