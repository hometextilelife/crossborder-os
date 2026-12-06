import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileSearch,
  Landmark,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { RoutePath } from '../components/Navbar';

interface UsccDecoderPageProps {
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string) => void;
}

const USCC_CHARSET = '0123456789ABCDEFGHJKLMNPQRTUWXY';
const USCC_WEIGHTS = [1, 3, 9, 27, 19, 26, 16, 17, 20, 29, 25, 13, 8, 24, 10, 30, 28];

const PROVINCE_MAP: Record<string, string> = {
  '11': 'Beijing Municipality',
  '12': 'Tianjin Municipality',
  '13': 'Hebei Province',
  '14': 'Shanxi Province',
  '15': 'Inner Mongolia',
  '21': 'Liaoning Province',
  '22': 'Jilin Province',
  '23': 'Heilongjiang Province',
  '31': 'Shanghai Municipality',
  '32': 'Jiangsu Province',
  '33': 'Zhejiang Province',
  '34': 'Anhui Province',
  '35': 'Fujian Province',
  '36': 'Jiangxi Province',
  '37': 'Shandong Province',
  '41': 'Henan Province',
  '42': 'Hubei Province',
  '43': 'Hunan Province',
  '44': 'Guangdong Province',
  '45': 'Guangxi Region',
  '46': 'Hainan Province',
  '50': 'Chongqing Municipality',
  '51': 'Sichuan Province',
  '52': 'Guizhou Province',
  '53': 'Yunnan Province',
  '61': 'Shaanxi Province',
};

const CITY_CLUSTER_MAP: Record<string, string> = {
  '3101': 'Shanghai Urban Districts (Trade & HQ Hub)',
  '3201': 'Nanjing, Jiangsu',
  '3202': 'Wuxi, Jiangsu (Precision Mfg. / Solar)',
  '3204': 'Changzhou, Jiangsu (Hardware / EV & MedTech)',
  '3205': 'Suzhou, Jiangsu (Electronics / Precision Mfg.)',
  '3206': 'Nantong, Jiangsu (Home Textiles / Industrial)',
  '3301': 'Hangzhou, Zhejiang (E-Commerce & IoT)',
  '3302': 'Ningbo, Zhejiang (Major Export Port & Appliances)',
  '3303': 'Wenzhou, Zhejiang (Electrical / Footwear / Valves)',
  '3304': 'Jiaxing, Zhejiang (Apparel / Fasteners)',
  '3306': 'Shaoxing, Zhejiang (Textiles / Fabrics)',
  '3307': 'Jinhua / Yiwu / Yongkang, Zhejiang (Hardware / Drinkware / Small Commodities)',
  '3310': 'Taizhou, Zhejiang (Plastics / Molds / Pumps)',
  '3502': 'Xiamen, Fujian (Sanitary Ware / Lighting / Outdoor)',
  '3505': 'Quanzhou, Fujian (Footwear / Apparel / Bags)',
  '3702': 'Qingdao, Shandong (Appliances / Packaging / Hair)',
  '4201': 'Wuhan, Hubei (Optics / Medical / Electronics)',
  '4401': 'Guangzhou, Guangdong (Apparel / Cosmetics / Packaging)',
  '4403': 'Shenzhen, Guangdong (Consumer Electronics / IoT / MedTech)',
  '4404': 'Zhuhai, Guangdong (Consumables / Electronics)',
  '4406': 'Foshan, Guangdong (Furniture / Ceramics / Appliances)',
  '4407': 'Jiangmen, Guangdong (LED / Hardware)',
  '4413': 'Huizhou, Guangdong (Batteries / Electronics)',
  '4419': 'Dongguan, Guangdong (OEM Electronics / Plastics / Tooling)',
  '4420': 'Zhongshan, Guangdong (Lighting / Small Appliances)',
};

const COUNTY_MAP: Record<string, string> = {
  '330203': 'Haishu District, Ningbo (Commercial Office Core)',
  '330782': 'Yiwu City, Zhejiang (Wholesale & Trading Hub)',
  '330784': 'Yongkang City, Zhejiang (Metalware & Drinkware Factory Cluster)',
  '440306': 'Bao’an District, Shenzhen (Electronics / OEM Cluster)',
  '440307': 'Longgang District, Shenzhen (Electronics / Hardware Cluster)',
};

const SAMPLES = [
  { label: 'Ningbo Corp (Sample)', code: '91330203MA2H6K8X3H' },
  { label: 'Shenzhen Corp (Sample)', code: '91440300MA5D9T2K4Y' },
  { label: 'Yiwu Sole Prop (Risk)', code: '92330782MA2E8R1L9A' },
];

function decodeUscc(rawInput: string) {
  const cleaned = rawInput.replace(/[^0-9A-Za-z]/g, '').toUpperCase();
  if (!cleaned) return null;

  const lengthValid = cleaned.length === 18;
  const charsValid = [...cleaned].every((ch) => USCC_CHARSET.includes(ch));

  let checksumValid = false;
  let expectedCheckChar = '';
  if (lengthValid && charsValid) {
    let sum = 0;
    for (let i = 0; i < 17; i++) {
      sum += USCC_CHARSET.indexOf(cleaned[i]) * USCC_WEIGHTS[i];
    }
    const rem = 31 - (sum % 31);
    expectedCheckChar = USCC_CHARSET[rem === 31 ? 0 : rem];
    checksumValid = cleaned[17] === expectedCheckChar;
  }

  const deptCode = cleaned[0] || '';
  const typeCode = cleaned[1] || '';
  const region6 = cleaned.slice(2, 8);
  const region4 = cleaned.slice(2, 6);
  const region2 = cleaned.slice(2, 4);
  const orgCode = cleaned.slice(8, 17);

  let authority = 'Other / Non-Commercial Registrar';
  if (deptCode === '9') authority = 'SAMR (State Administration for Market Regulation)';
  else if (deptCode === '1') authority = 'Government / Institutional Registry';
  else if (deptCode === '5') authority = 'Civil Affairs (NGO / Association)';

  let entityType = 'Unrecognized Entity Code';
  let entityRisk: 'normal' | 'caution' | 'high' = 'caution';
  let entityNote = 'Confirm exact legal status against official Chinese GSXT filings.';

  if (deptCode === '9' && typeCode === '1') {
    entityType = 'Incorporated Enterprise (Limited Liability / Co., Ltd.)';
    entityRisk = 'normal';
    entityNote =
      'Standard corporate entity eligible to hold export rights and corporate USD accounts. Still verify whether its business scope includes manufacturing or trading only.';
  } else if (deptCode === '9' && typeCode === '2') {
    entityType = 'Individual Business / Sole Proprietorship';
    entityRisk = 'high';
    entityNote =
      'High-caution signal for $10k+ export deposits: sole proprietorships typically lack independent export licenses, have minimal asset recourse, and often route wires through personal or unrelated third-party accounts.';
  } else if (deptCode === '9' && typeCode === '3') {
    entityType = 'Farmers’ Professional Cooperative';
    entityRisk = 'caution';
    entityNote = 'Agricultural cooperative entity—unusual for industrial/consumer goods OEM export.';
  }

  const province = PROVINCE_MAP[region2] || `Region Prefix ${region2 || '--'}`;
  const locationDetail =
    COUNTY_MAP[region6] || CITY_CLUSTER_MAP[region4] || province;

  return {
    cleaned,
    lengthValid,
    charsValid,
    checksumValid,
    expectedCheckChar,
    deptCode,
    typeCode,
    authority,
    entityType,
    entityRisk,
    entityNote,
    region6,
    province,
    locationDetail,
    orgCode,
  };
}

export const UsccDecoderPage: React.FC<UsccDecoderPageProps> = ({
  navigate,
  onVerifySupplier,
}) => {
  const [usccInput, setUsccInput] = useState('91330203MA2H6K8X3H');

  // PI Beneficiary quick alignment checker
  const [contractEntity, setContractEntity] = useState('');
  const [piBeneficiary, setPiBeneficiary] = useState('');
  const [bankLocation, setBankLocation] = useState<'mainland' | 'hk' | 'personal' | 'third_country'>(
    'hk'
  );

  const decoded = useMemo(() => decodeUscc(usccInput), [usccInput]);

  const piAssessment = useMemo(() => {
    const a = contractEntity.trim().toLowerCase();
    const b = piBeneficiary.trim().toLowerCase();
    if (!a && !b) return null;

    if (bankLocation === 'personal') {
      return {
        level: 'critical' as const,
        title: 'Critical Wire Risk — Personal Bank Beneficiary',
        summary:
          'Never wire a $10k+ B2B deposit to an individual’s personal bank account. You lose corporate contract recourse, VAT export audit trail, and fraud recovery leverage.',
      };
    }
    if (bankLocation === 'third_country') {
      return {
        level: 'critical' as const,
        title: 'Critical Wire Risk — Unrelated Third-Country Account',
        summary:
          'Routing payment for a China-manufactured order to an unverified offshore jurisdiction outside Mainland China/HK is a classic BEC (Business Email Compromise) red flag.',
      };
    }

    const exactMatch = a.length > 0 && b.length > 0 && a === b;
    const sharedWord =
      a.length > 3 &&
      b.length > 3 &&
      a
        .split(/\s+/)
        .filter((w) => w.length > 3 && !['china', 'co.', 'ltd', 'ltd.', 'limited', 'trading', 'tech', 'group'].includes(w))
        .some((w) => b.includes(w));

    if (bankLocation === 'mainland' && exactMatch) {
      return {
        level: 'low' as const,
        title: 'Aligned Onshore Corporate Structure (Verify Live)',
        summary:
          'Beneficiary matches the contracting mainland entity. Still confirm the bank details over a live video/voice call and verify the entity’s paid-in capital and manufacturing scope.',
      };
    }

    if (bankLocation === 'hk') {
      return {
        level: sharedWord ? ('elevated' as const) : ('critical' as const),
        title: sharedWord
          ? 'Elevated Risk — Mainland Contract + Hong Kong Offshore Beneficiary'
          : 'High Mismatch Risk — Unrelated Hong Kong Beneficiary Name',
        summary:
          'Many Chinese exporters collect USD via HK Limited entities, but scammers exploit the exact same pattern. Before wiring, verify Hong Kong Companies Registry (CR) common directors/shareholders and obtain a red-chopped mainland authorization letter.',
      };
    }

    return {
      level: 'elevated' as const,
      title: 'Entity Name Mismatch — Verify Corporate Linkage First',
      summary:
        'Your PI beneficiary does not match the quoted contracting entity. Confirm formal equity ownership or an export-agency agreement stamped by the actual factory before sending funds.',
    };
  }, [contractEntity, piBeneficiary, bankLocation]);

  const handleTriggerVerify = (prefill: string) => {
    if (onVerifySupplier) {
      onVerifySupplier(prefill);
    } else {
      navigate('/supplier-verification');
    }
  };

  return (
    <div className="max-w-[1088px] mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Header */}
      <section className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-sm mb-4">
          <FileSearch className="w-3.5 h-3.5 text-primary" />
          Free Local-First Pre-Wire Utility · GB 32100-2015 Standard
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-3">
          China Business License (18-Digit USCC) Decoder &amp;{' '}
          <span className="text-primary">PI Beneficiary Check</span>
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Paste the 18-digit Unified Social Credit Code (USCC) from your supplier’s Chinese
          business license to validate its mathematical checksum, legal entity type (Corporation vs.
          Sole Proprietorship), and registered industrial cluster—100% locally in your browser.
        </p>
      </section>

      {/* Tool 1: USCC Decoder */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 dir-card p-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Enter 18-Digit Chinese USCC (Unified Social Credit Code)
            </label>
            <input
              type="text"
              value={usccInput}
              onChange={(e) => setUsccInput(e.target.value)}
              maxLength={24}
              placeholder="e.g. 91330203MA2H6K8X3H"
              className="w-full h-11 px-3.5 rounded-md border border-ring/70 bg-background font-mono text-base tracking-wider text-foreground focus:outline-none focus:border-primary"
            />
            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
              <span>Test valid examples:</span>
              {SAMPLES.map((s) => (
                <button
                  key={s.code}
                  type="button"
                  onClick={() => setUsccInput(s.code)}
                  className="px-2 py-0.5 rounded border border-border bg-background hover:border-ring hover:text-foreground cursor-pointer transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {decoded && (
            <div className="space-y-4 pt-2 border-t border-border">
              {/* Structural & Checksum Status */}
              <div
                className={`p-3.5 rounded-lg border flex items-start gap-2.5 text-xs ${
                  decoded.lengthValid && decoded.charsValid && decoded.checksumValid
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-foreground'
                    : 'border-rose-500/40 bg-rose-500/10 text-foreground'
                }`}
              >
                {decoded.lengthValid && decoded.charsValid && decoded.checksumValid ? (
                  <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-1">
                  <div className="font-semibold">
                    {decoded.lengthValid && decoded.charsValid && decoded.checksumValid
                      ? 'Valid GB 32100-2015 Format & Mathematical Checksum Passed'
                      : !decoded.lengthValid
                      ? `Invalid Length (${decoded.cleaned.length}/18 characters)`
                      : !decoded.charsValid
                      ? 'Contains Forbidden Characters (I, O, Z, S, V are never used in Chinese USCC)'
                      : `Checksum Mismatch (18th digit is "${decoded.cleaned[17]}", expected "${decoded.expectedCheckChar}")`}
                  </div>
                  <p className="text-secondary-foreground leading-relaxed">
                    {decoded.lengthValid && decoded.charsValid && decoded.checksumValid
                      ? 'This 18-digit code passes official modulo-31 checksum validation. Important: a valid checksum proves format compliance only—it does NOT confirm active SAMR legal standing or rule out dissolved/revoked companies, zero paid-in capital, or trading brokers.'
                      : 'Double-check the business license scan for OCR typos or forged numbers before wiring any deposit.'}
                  </p>
                </div>
              </div>

              {/* Decoded Segment Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-md border border-border bg-background/70 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-muted-foreground">
                    Digits 1–2 ({decoded.cleaned.slice(0, 2) || '--'}) · Legal Entity Type
                  </div>
                  <div
                    className={`font-semibold ${
                      decoded.entityRisk === 'high'
                        ? 'text-rose-400'
                        : decoded.entityRisk === 'normal'
                        ? 'text-trend-green'
                        : 'text-warning'
                    }`}
                  >
                    {decoded.entityType}
                  </div>
                  <div className="text-[11px] text-secondary-foreground leading-relaxed">
                    {decoded.entityNote}
                  </div>
                </div>

                <div className="p-3.5 rounded-md border border-border bg-background/70 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-primary" />
                    Digits 3–8 ({decoded.region6 || '------'}) · Registered Jurisdiction
                  </div>
                  <div className="font-semibold text-foreground">{decoded.locationDetail}</div>
                  <div className="text-[11px] text-secondary-foreground leading-relaxed">
                    Province: <strong className="text-foreground">{decoded.province}</strong> ·
                    Registrar: {decoded.authority}
                  </div>
                </div>

                <div className="p-3.5 rounded-md border border-border bg-background/70 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-muted-foreground">
                    Digits 9–17 · Organization Core Code
                  </div>
                  <div className="font-mono font-semibold text-foreground">
                    {decoded.orgCode || '---------'}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Unique entity identifier issued by SAMR.
                  </div>
                </div>

                <div className="p-3.5 rounded-md border border-border bg-background/70 space-y-1">
                  <div className="text-[10px] font-mono uppercase text-muted-foreground">
                    Digit 18 · Modulo-31 Check Digit
                  </div>
                  <div className="font-mono font-semibold text-foreground">
                    {decoded.cleaned[17] || '-'}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Verifies code integrity against typos or fabricated digits.
                  </div>
                </div>
              </div>

              {/* Context-Aware Immediate Conversion Bar */}
              <div className="p-4 rounded-lg border border-primary/40 bg-primary/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-0.5 text-xs">
                  <div className="font-semibold text-foreground">
                    {!decoded.checksumValid || !decoded.lengthValid
                      ? 'Format or Checksum Failed — Do Not Wire Until Verified'
                      : decoded.entityRisk === 'high'
                      ? 'Elevated Risk Entity Class — Verify Parent Plant & Solvency First'
                      : 'Next Step: Confirm Active SAMR Standing, Parent Plant & 3-Yr Courts'}
                  </div>
                  <p className="text-[11.5px] text-secondary-foreground">
                    Offline USCC math cannot see court enforcements, 0-capital trading shells, or
                    fake CNAS lab certificates.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleTriggerVerify(`USCC ${decoded.cleaned}`)}
                    className="h-8 px-3.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-semibold inline-flex items-center gap-1 cursor-pointer btn-primary-peach"
                  >
                    Full Factory Dossier ($299)
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/services/china-certificate-verification')}
                    className="h-8 px-3 rounded-md border border-border bg-card hover:border-ring text-xs font-medium text-foreground cursor-pointer"
                  >
                    Cert &amp; CNAS Audit ($99)
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: What USCC Alone Cannot Tell You -> $299 CTA */}
        <div className="lg:col-span-5 dir-card p-6 border-ring/80 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            <ShieldAlert className="w-3.5 h-3.5" /> What a Valid USCC Cannot Show
          </div>
          <h2 className="text-lg font-semibold text-foreground leading-snug">
            A Real Business License Can Still Be a 0-Capital Shell or Under Court Enforcement.
          </h2>
          <ul className="space-y-2.5 text-xs text-secondary-foreground">
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
              <span>Whether the entity is still active, revoked, or on the abnormal operations list</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
              <span>Whether paid-in capital is 0 RMB and statutory staff count is 2–4 people</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
              <span>Whether its controlling shareholder owns a real manufacturing parent plant</span>
            </li>
            <li className="flex items-start gap-2">
              <AlertTriangle className="w-3.5 h-3.5 text-warning shrink-0 mt-0.5" />
              <span>3-year civil contract lawsuits, frozen assets, or dishonest-debtor orders</span>
            </li>
          </ul>
          <button
            type="button"
            onClick={() =>
              handleTriggerVerify(decoded?.cleaned ? `USCC ${decoded.cleaned}` : '')
            }
            className="w-full h-10 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer btn-primary-peach"
          >
            <ShieldCheck className="w-4 h-4" />
            Order $299 Supplier Registry &amp; PI Dossier
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-[11px] text-muted-foreground text-center">
            48–72 business-hour SLA · 100% full refund if untraceable · Optional Mutual NDA.
          </p>
        </div>
      </section>

      {/* Tool 2: PI Beneficiary & Wire Jurisdiction Alignment Quick Check */}
      <section className="dir-card p-6 sm:p-8 space-y-5">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary mb-1.5">
            <Landmark className="w-3.5 h-3.5" /> Bonus Pre-Wire Tool · Zero Server Storage
          </div>
          <h2 className="text-xl font-semibold text-foreground tracking-tight">
            Proforma Invoice (PI) Beneficiary Alignment Quick Check
          </h2>
          <p className="text-xs sm:text-sm text-secondary-foreground mt-1">
            Compare the contracting entity name on your quote against the beneficiary name and bank
            jurisdiction printed on the Proforma Invoice before wiring funds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              Quoted / Contracting Entity Name
            </label>
            <input
              type="text"
              value={contractEntity}
              onChange={(e) => setContractEntity(e.target.value)}
              placeholder="e.g. Shenzhen Apex Precision Mfg. Co., Ltd."
              className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground focus:outline-none focus:border-ring"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              PI Wire Beneficiary Name
            </label>
            <input
              type="text"
              value={piBeneficiary}
              onChange={(e) => setPiBeneficiary(e.target.value)}
              placeholder="e.g. Kowloon Star International Ltd."
              className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground focus:outline-none focus:border-ring"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              PI Bank Account Jurisdiction
            </label>
            <select
              value={bankLocation}
              onChange={(e) =>
                setBankLocation(
                  e.target.value as 'mainland' | 'hk' | 'personal' | 'third_country'
                )
              }
              className="w-full h-9 px-3 rounded-md border border-border bg-background text-xs sm:text-sm text-foreground"
            >
              <option value="mainland">Mainland China Corporate USD Account</option>
              <option value="hk">Hong Kong Corporate Offshore Account</option>
              <option value="personal">Individual / Personal Bank Account</option>
              <option value="third_country">Other Third-Country Offshore Account</option>
            </select>
          </div>
        </div>

        {piAssessment && (
          <div
            className={`p-4 rounded-lg border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              piAssessment.level === 'critical'
                ? 'border-rose-500/50 bg-rose-500/10'
                : piAssessment.level === 'elevated'
                ? 'border-amber-500/50 bg-amber-500/10'
                : 'border-emerald-500/40 bg-emerald-500/10'
            }`}
          >
            <div className="space-y-1">
              <div className="text-sm font-semibold text-foreground flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary shrink-0" />
                {piAssessment.title}
              </div>
              <p className="text-xs text-secondary-foreground leading-relaxed max-w-2xl">
                {piAssessment.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                handleTriggerVerify(
                  `${contractEntity.trim() || piBeneficiary.trim()} (PI Beneficiary Check)`
                )
              }
              className="h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer btn-primary-peach"
            >
              Verify Linkage ($299)
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
