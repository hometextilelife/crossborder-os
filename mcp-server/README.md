# SinoDossier MCP Server

面向海外采购 Agent、ERP、货代与合规工作流的 **中国供应商实体与证书交叉查验 MCP Server**（标准 JSON-RPC 2.0 over stdio，零外部 npm 依赖）。

## 提供工具（Tools）

1. **`lookup_china_exporter_registry`**：实时检索 **1,787 家跨国监管中国实体 / 2,206 条官方注册号**（US openFDA、EU EUDAMED、Brazil ANVISA & ANATEL），支持按公司名、城市或注册编号直查。
2. **`decode_china_uscc`**：离线校验中国 18 位统一社会信用代码（GB 32100-2015），自动识别企业法人（`91`）与高风险个体户（`92`）。
3. **`screen_china_certificate_risk`**：按 CE / FDA / FCC / UL·ETL / RoHS / UN38.3 / EU GPSR 评估亚马逊防封店与海关扣货风险分，并返回 SinoDossier 24h \$99 证书验真或 \$299 全套尽调链接。

## 本地运行与测试

```bash
printf '{"jsonrpc":"2.0","id":1,"method":"tools/list"}\n{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"lookup_china_exporter_registry","arguments":{"query":"3006787036"}}}\n' | node mcp-server/server.mjs
```

## 2027 商业化上架路径

- **Apify Actor**：包装本脚本为 MCP Actor，按事件收取 `\$0.50–\$2.00/次`（开发者留存 80%）；
- **Glama / Smithery + x402**：注册为公开供应链合规 MCP Server，免费开放基础查验，对深度人工 CNAS/SAMR 核验与批量企业接口按次结算。
