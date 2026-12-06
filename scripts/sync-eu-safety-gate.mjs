#!/usr/bin/env node
/**
 * Sync latest China-origin EU Safety Gate (RAPEX) product safety alerts
 * from the European Commission Open Data mirror (OpenDataSoft public API).
 * Output: src/data/eu-safety-gate-cn.json
 */
import fs from 'node:fs';
import path from 'node:path';

const OUT_PATH = path.join(process.cwd(), 'src', 'data', 'eu-safety-gate-cn.json');
const LIMIT = 100;
const PAGES = 2; // 150–200 latest alerts

async function fetchBatch(offset, limit) {
  const params = new URLSearchParams({
    where: `product_country="People's Republic of China"`,
    order_by: 'alert_date desc',
    limit: String(limit),
    offset: String(offset),
  });
  const url = `https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/healthref-europe-rapex-en/records?${params}`;
  const res = await fetch(url, { headers: { 'User-Agent': 'SinoDossier-EU-Sync/1.0' } });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} ${res.statusText}`);
  }
  return res.json();
}

function cleanText(v, max = 260) {
  if (!v) return '';
  const s = Array.isArray(v) ? v.join(', ') : String(v);
  return s.replace(/\s+/g, ' ').trim().slice(0, max);
}

async function run() {
  const first = await fetchBatch(0, LIMIT);
  const totalAvailable = first.total_count || 0;
  const second = await fetchBatch(LIMIT, 50);
  const raw = [...(first.results || []), ...(second.results || [])];

  const records = raw
    .filter((r) => r.alert_number && (r.product_name || r.product_type))
    .map((r) => ({
      id: cleanText(r.alert_number, 40),
      d: cleanText(r.alert_date, 10),
      c: cleanText(r.alert_country, 40),
      cat: cleanText(r.product_category || r.oecd_portal_category, 64),
      p: cleanText(r.product_name || r.product_type, 110),
      b: cleanText(r.product_brand, 60),
      r: cleanText(r.alert_type, 80),
      law: cleanText(r.risk_legal_provision || r.technical_defect, 220),
      u: cleanText(r.rapex_url, 200) || 'https://ec.europa.eu/safety-gate-alerts/',
    }));

  const payload = {
    source: 'European Commission Safety Gate (RAPEX) Open Data',
    generated_at: new Date().toISOString().slice(0, 10),
    total_china_alerts_available: totalAvailable,
    indexed_count: records.length,
    records,
  };

  fs.writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(
    `✅ Synced ${records.length} latest EU Safety Gate China-origin alerts (total available: ${totalAvailable}) -> ${OUT_PATH}`
  );
}

run().catch((err) => {
  console.error('❌ EU Safety Gate sync failed:', err);
  process.exit(1);
});
