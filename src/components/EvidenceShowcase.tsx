import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileBadge2,
  FileSearch,
  GitBranch,
  Landmark,
  PhoneCall,
  Scale,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { RoutePath } from './Navbar';

interface EvidenceShowcaseProps {
  navigate: (path: RoutePath) => void;
  defaultCase?: 'factory' | 'cert';
}

type NodeKey = 'entity' | 'ownership' | 'factory' | 'bank' | 'court' | 'action';
type CertNodeKey = 'cnas' | 'labcall' | 'holder' | 'verdict';

interface EvidenceNodeMeta {
  key: NodeKey;
  step: string;
  label: string;
  source: string;
  timestamp: string;
  tag: 'VERIFIED FACT' | 'ANALYTICAL INFERENCE' | 'PRE-WIRE ACTION';
  confidence: string;
  impact: string;
}

const NODES: EvidenceNodeMeta[] = [
  {
    key: 'entity',
    step: '01',
    label: 'Entity',
    source: 'China SAMR / GSXT National Enterprise Credit System',
    timestamp: '2026-11-18 14:15 UTC+8',
    tag: 'VERIFIED FACT',
    confidence: 'Primary Registry',
    impact: 'Identifies contracting PI entity as a 4-staff, 0-paid-in-capital export office.',
  },
  {
    key: 'ownership',
    step: '02',
    label: 'Ownership',
    source: 'Chinese Corporate Shareholder & UBO Penetration Filings',
    timestamp: '2026-11-18 14:19 UTC+8',
    tag: 'VERIFIED FACT',
    confidence: 'Primary Registry',
    impact: 'Proves 70% exporter shareholder also owns 65% of an active Yongkang factory.',
  },
  {
    key: 'factory',
    step: '03',
    label: 'Factory',
    source: 'Zhejiang SAMR Annual Report + CNIPA Patents + BSCI/ISO',
    timestamp: '2026-11-18 14:24 UTC+8',
    tag: 'VERIFIED FACT',
    confidence: 'High (Cross-Checked)',
    impact: 'Confirms real 84-staff plant (est. 2016, 3.2M RMB paid-in, 17 drinkware patents).',
  },
  {
    key: 'bank',
    step: '04',
    label: 'Bank Match',
    source: 'Client PI + Onshore Corporate Beneficiary & SWIFT Alignment',
    timestamp: '2026-11-18 14:31 UTC+8',
    tag: 'ANALYTICAL INFERENCE',
    confidence: 'High (Conditional)',
    impact: 'Onshore USD account matches Ningbo entity; no unrelated HK shell diversion.',
  },
  {
    key: 'court',
    step: '05',
    label: 'Court',
    source: 'China ZXGKW Enforcement + Wenshu Court Portal (3-Year)',
    timestamp: '2026-11-18 14:36 UTC+8',
    tag: 'VERIFIED FACT',
    confidence: 'Primary Portal',
    impact: '0 dishonest-debtor flags, 0 active enforcements; 1 settled 2023 packaging dispute.',
  },
  {
    key: 'action',
    step: '06',
    label: 'Action',
    source: 'SinoDossier Pre-Wire Protocol + 03_Bilingual.md',
    timestamp: 'Delivered in 52 Hours',
    tag: 'PRE-WIRE ACTION',
    confidence: 'Ready to Execute',
    impact: 'Proceed conditionally: lock Yongkang red-chop letter + 10-min live video + AQL PSI.',
  },
];

const CERT_NODES: {
  key: CertNodeKey;
  step: string;
  label: string;
  source: string;
  timestamp: string;
  tag: 'VERIFIED FACT' | 'CRITICAL MISMATCH' | 'ANTI-SUSPENSION ACTION';
  confidence: string;
  impact: string;
}[] = [
  {
    key: 'cnas',
    step: '01',
    label: 'CNAS Scope',
    source: 'China CNAS Accredited Lab Portal (las.cnas.org.cn)',
    timestamp: '2026-11-26 10:12 UTC+8',
    tag: 'CRITICAL MISMATCH',
    confidence: 'Primary Portal',
    impact: 'Lab CNAS L98** is active, but its accredited annex EXCLUDES UL 62368-1.',
  },
  {
    key: 'labcall',
    step: '02',
    label: 'Lab Serial Call',
    source: 'Lab Anti-Counterfeit Portal + Direct Mandarin Verification Call',
    timestamp: '2026-11-26 11:05 UTC+8',
    tag: 'CRITICAL MISMATCH',
    confidence: 'Lab Confirmed',
    impact: 'Report #SZ26-88412 not found in lab archive; PDF date & applicant edited.',
  },
  {
    key: 'holder',
    step: '03',
    label: 'SAMR Match',
    source: 'China SAMR / GSXT + US FCC EAS Cross-Check',
    timestamp: '2026-11-26 11:40 UTC+8',
    tag: 'VERIFIED FACT',
    confidence: 'Primary Registry',
    impact: 'Applicant on PDF is a 0-paid-in trading office; zero equity link to OEM.',
  },
  {
    key: 'verdict',
    step: '04',
    label: 'Verdict & Fix',
    source: 'SinoDossier 24h Certificate Audit Pack + EN/CN Script',
    timestamp: 'Delivered in 19 Hours',
    tag: 'ANTI-SUSPENSION ACTION',
    confidence: 'Ready to Execute',
    impact: 'HIGH RISK — DO NOT SHIP. Saved buyer from $48k Amazon FBA compliance freeze.',
  },
];

/**
 * 双案例交互式证据链工作台（$299 工厂穿透 6 节点 + $99 证书打假 4 节点）
 * 让买家亲手点开每一条判断的一手官方来源、时间戳、置信度与可执行动作
 */
export const EvidenceShowcase: React.FC<EvidenceShowcaseProps> = ({
  navigate,
  defaultCase = 'factory',
}) => {
  const [activeCase, setActiveCase] = useState<'factory' | 'cert'>(defaultCase);
  const [activeKey, setActiveKey] = useState<NodeKey>('entity');
  const [activeCertKey, setActiveCertKey] = useState<CertNodeKey>('cnas');
  const activeNode = NODES.find((n) => n.key === activeKey) ?? NODES[0];
  const activeCertNode = CERT_NODES.find((n) => n.key === activeCertKey) ?? CERT_NODES[0];

  const getCertTabIcon = (key: CertNodeKey) => {
    switch (key) {
      case 'cnas':
        return <FileBadge2 className="w-3.5 h-3.5" />;
      case 'labcall':
        return <PhoneCall className="w-3.5 h-3.5" />;
      case 'holder':
        return <Building2 className="w-3.5 h-3.5" />;
      case 'verdict':
        return <ShieldAlert className="w-3.5 h-3.5" />;
    }
  };

  const getTabIcon = (key: NodeKey) => {
    switch (key) {
      case 'entity':
        return <FileSearch className="w-3.5 h-3.5" />;
      case 'ownership':
        return <GitBranch className="w-3.5 h-3.5" />;
      case 'factory':
        return <Building2 className="w-3.5 h-3.5" />;
      case 'bank':
        return <Landmark className="w-3.5 h-3.5" />;
      case 'court':
        return <Scale className="w-3.5 h-3.5" />;
      case 'action':
        return <ClipboardCheck className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="max-w-2xl">
          <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
            Interactive Redacted Evidence Viewer · Inspect Both Audit Tiers
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
            Trace Every Claim Back to Its Official Chinese Source
          </h2>
          <p className="text-sm text-secondary-foreground mt-1.5 leading-relaxed">
            Switch between a redacted <strong className="text-foreground">$99 24h Certificate Audit</strong>{' '}
            and a <strong className="text-foreground">$299 Full Factory Dossier</strong> to inspect
            exact Chinese primary portals, timestamps, and Go / Do-Not-Ship verdicts.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
            download
            className="h-9 px-3.5 rounded-md border border-border bg-card hover:border-ring text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-primary" />
            5-Page Sample PDF (Live Capture)
          </a>
          <button
            onClick={() => navigate('/supplier-verification')}
            className="h-9 px-3.5 rounded-md bg-secondary hover:bg-accent border border-border text-xs font-medium text-primary inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            Full Sample Page
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Dual-Case Switcher ($299 Factory Dossier vs $99 Certificate Audit) */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveCase('cert')}
          className={`h-9 px-3.5 rounded-md border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
            activeCase === 'cert'
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-card text-secondary-foreground border-border hover:border-ring hover:text-foreground'
          }`}
        >
          <FileBadge2 className="w-3.5 h-3.5" />
          Case 1 · $99 24h Certificate Audit (Fake UL/CE Caught)
        </button>
        <button
          type="button"
          onClick={() => setActiveCase('factory')}
          className={`h-9 px-3.5 rounded-md border text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
            activeCase === 'factory'
              ? 'bg-primary text-primary-foreground border-primary'
              : 'bg-card text-secondary-foreground border-border hover:border-ring hover:text-foreground'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          Case 2 · $299 Full Factory + PI + Court Dossier ($42k Order)
        </button>
      </div>

      {activeCase === 'cert' ? (
        <div className="dir-card overflow-hidden">
          {/* 4-Step Certificate Audit Tabs */}
          <div className="p-2.5 bg-secondary/50 border-b border-border grid grid-cols-2 lg:grid-cols-4 gap-2">
            {CERT_NODES.map((node) => {
              const isActive = node.key === activeCertKey;
              return (
                <button
                  key={node.key}
                  type="button"
                  onClick={() => setActiveCertKey(node.key)}
                  className={`px-3 py-2.5 rounded-md border text-left transition-colors cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-background border-ring text-foreground shadow-sm'
                      : 'bg-card/60 border-border text-muted-foreground hover:text-foreground hover:border-ring/60'
                  }`}
                >
                  <span className={isActive ? 'text-primary' : 'text-muted-foreground'}>
                    {getCertTabIcon(node.key)}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono text-muted-foreground">{node.step}</div>
                    <div className="text-xs font-semibold truncate">{node.label}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Provenance Strip */}
          <div className="px-5 py-3 bg-background/80 border-b border-border grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div>
              <div className="text-[10px] font-mono uppercase text-muted-foreground">
                Primary Source
              </div>
              <div className="font-medium text-foreground mt-0.5">{activeCertNode.source}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-muted-foreground">
                Query Timestamp
              </div>
              <div className="font-mono text-primary mt-0.5">{activeCertNode.timestamp}</div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-muted-foreground">
                Classification &amp; Confidence
              </div>
              <div className="mt-0.5 flex items-center gap-1.5">
                <span
                  className={`px-1.5 py-0.5 rounded-sm text-[10px] font-semibold ${
                    activeCertNode.tag === 'CRITICAL MISMATCH'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                      : activeCertNode.tag === 'VERIFIED FACT'
                      ? 'bg-emerald-500/15 text-trend-green border border-emerald-500/30'
                      : 'bg-primary/15 text-primary border border-ring'
                  }`}
                >
                  {activeCertNode.tag}
                </span>
                <span className="text-secondary-foreground">{activeCertNode.confidence}</span>
              </div>
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase text-muted-foreground">
                Amazon / Customs Impact
              </div>
              <div className="text-secondary-foreground mt-0.5 leading-snug">
                {activeCertNode.impact}
              </div>
            </div>
          </div>

          {/* Dynamic Cert Audit Viewport */}
          <div className="p-5 sm:p-6 bg-background/40">
            {activeCertKey === 'cnas' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-lg border border-border bg-card space-y-2">
                  <div className="text-xs font-mono text-muted-foreground">
                    SUBMITTED PDF · CLAIMED LAB CREDENTIALS
                  </div>
                  <div className="font-semibold text-foreground">
                    Shenzhen [REDACTED] Testing Co., Ltd. · CNAS L98**
                  </div>
                  <p className="text-xs text-secondary-foreground leading-relaxed">
                    Supplier emailed a 14-page PDF claiming compliance with{' '}
                    <strong className="text-foreground">UL 62368-1 &amp; FCC Part 15B</strong> for a
                    USB-C GaN charger batch bound for Amazon US FBA ($48,000 inventory value).
                  </p>
                </div>
                <div className="p-4 rounded-lg border-2 border-dashed border-rose-500/80 bg-rose-500/10 space-y-2">
                  <div className="text-xs font-mono text-rose-300 font-semibold flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 shrink-0" />
                    CNAS OFFICIAL ANNEX SCOPE MISMATCH
                  </div>
                  <p className="text-xs text-foreground leading-relaxed">
                    On <strong>las.cnas.org.cn</strong>, CNAS L98** is an active laboratory—but its
                    published ISO 17025 accreditation annex covers only basic EMC emissions and{' '}
                    <strong className="text-rose-300">
                      does NOT cover UL 62368-1 safety testing
                    </strong>
                    . Amazon Compliance auto-rejects out-of-scope labs.
                  </p>
                </div>
              </div>
            )}

            {activeCertKey === 'labcall' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-lg border-2 border-dashed border-rose-500/80 bg-rose-500/10 space-y-2">
                  <div className="text-xs font-mono text-rose-300 font-semibold flex items-center gap-1.5">
                    <PhoneCall className="w-4 h-4 shrink-0" />
                    DIRECT LAB ANTI-PHOTOSHOP CHECK · FAILED
                  </div>
                  <p className="text-xs text-foreground leading-relaxed">
                    Querying report serial <code className="font-mono">SZ26-88412</code> on the
                    lab’s Chinese portal returned <strong>zero matching records</strong>. A direct
                    Mandarin confirmation call with the lab’s document desk confirmed the template
                    layout was outdated and the applicant header had been altered.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card space-y-2">
                  <div className="text-xs font-mono text-primary font-semibold">
                    WHY CHATGPT &amp; ENGLISH TOOLS MISSED THIS
                  </div>
                  <p className="text-xs text-secondary-foreground leading-relaxed">
                    The PDF had clean English typography, a real-looking QR graphic, and a real CNAS
                    code—passing visual inspection. Only querying the Chinese lab portal and calling
                    the issuing desk caught the forged serial number.
                  </p>
                </div>
              </div>
            )}

            {activeCertKey === 'holder' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-lg border border-amber-500/40 bg-amber-500/10 space-y-2">
                  <div className="text-xs font-mono text-warning font-semibold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    SAMR HOLDER vs. PI ENTITY MISMATCH
                  </div>
                  <p className="text-xs text-secondary-foreground leading-relaxed">
                    GSXT registry check confirmed the PI issuer is a 2-person Shenzhen office with
                    0 RMB paid-in capital and trading-only scope—holding zero equity linkage to the
                    Dongguan factory named in the technical spec sheet.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card space-y-2">
                  <div className="text-xs font-mono text-info font-semibold">
                    US / EU COMPLIANCE CHAIN BROKEN
                  </div>
                  <p className="text-xs text-secondary-foreground leading-relaxed">
                    Under Amazon US safety audits and EU GPSR, submitting a mismatched applicant
                    name alongside an unaccredited lab report triggers immediate ASIN suppression
                    and stranded FBA inventory.
                  </p>
                </div>
              </div>
            )}

            {activeCertKey === 'verdict' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-lg border border-rose-500/50 bg-rose-500/10 space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-rose-600 text-white text-xs font-semibold">
                    VERDICT: HIGH RISK — DO NOT SHIP OR WIRE
                  </div>
                  <p className="text-xs text-foreground leading-relaxed">
                    Delivered in 19 hours with 4 timestamped Chinese portal captures plus a
                    ready-to-send EN/CN supplier challenge script—stopping a $48,000 non-compliant
                    shipment before departure.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-emerald-500/40 bg-emerald-500/10 space-y-2">
                  <div className="text-xs font-semibold text-trend-green">
                    100% Upgrade Credit Applied Next
                  </div>
                  <p className="text-xs text-secondary-foreground leading-relaxed">
                    Buyer credited their full $99 toward a $299 Full Dossier (paying just $200
                    difference) to vet a backup Dongguan OEM factory with genuine UL 62368-1 and
                    clean 3-year court records.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
      /* 6-Step Interactive Evidence Chain Workbench */
      <div className="dir-card overflow-hidden">
        {/* Stepper Tabs */}
        <div className="p-2.5 bg-secondary/50 border-b border-border grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {NODES.map((node) => {
            const isActive = node.key === activeKey;
            return (
              <button
                key={node.key}
                type="button"
                onClick={() => setActiveKey(node.key)}
                className={`px-3 py-2.5 rounded-md border text-left transition-colors cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'bg-background border-ring text-foreground shadow-sm'
                    : 'bg-card/60 border-border text-muted-foreground hover:text-foreground hover:border-ring/60'
                }`}
              >
                <span className={isActive ? 'text-primary' : 'text-muted-foreground'}>
                  {getTabIcon(node.key)}
                </span>
                <div className="min-w-0">
                  <div className="text-[10px] font-mono text-muted-foreground">{node.step}</div>
                  <div className="text-xs font-semibold truncate">{node.label}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Standardized Evidence Provenance Strip */}
        <div className="px-5 py-3 bg-background/80 border-b border-border grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div>
            <div className="text-[10px] font-mono uppercase text-muted-foreground">Primary Source</div>
            <div className="font-medium text-foreground mt-0.5">{activeNode.source}</div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-muted-foreground">
              Query Timestamp
            </div>
            <div className="font-mono text-primary mt-0.5">{activeNode.timestamp}</div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-muted-foreground">
              Classification &amp; Confidence
            </div>
            <div className="mt-0.5 flex items-center gap-1.5">
              <span
                className={`px-1.5 py-0.5 rounded-sm text-[10px] font-semibold ${
                  activeNode.tag === 'VERIFIED FACT'
                    ? 'bg-emerald-500/15 text-trend-green border border-emerald-500/30'
                    : activeNode.tag === 'ANALYTICAL INFERENCE'
                    ? 'bg-amber-500/15 text-warning border border-amber-500/30'
                    : 'bg-primary/15 text-primary border border-ring'
                }`}
              >
                {activeNode.tag}
              </span>
              <span className="text-secondary-foreground">{activeNode.confidence}</span>
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-muted-foreground">
              Transaction Impact
            </div>
            <div className="text-secondary-foreground mt-0.5 leading-snug">{activeNode.impact}</div>
          </div>
        </div>

        {/* Dynamic Node Viewport */}
        <div className="p-5 sm:p-6 bg-background/40">
          {activeKey === 'entity' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-rose-500/30">
                <div className="text-sm font-semibold text-foreground">
                  China National Enterprise Credit Information System (GSXT) · Basic Filing Extract
                  (Redacted Sample)
                </div>
                <span className="px-2 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/30 text-trend-green text-xs font-medium">
                  Status: Active (In Operation)
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm">
                <div className="p-4 rounded-lg border border-border bg-card space-y-1.5">
                  <div className="text-xs text-muted-foreground">Quoted Contracting Entity</div>
                  <div className="font-semibold text-foreground">
                    Ningbo [REDACTED] Imp &amp; Exp Co., Ltd.
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">
                    USCC: 91330200MA2H****** · Est. 2021-04-12
                  </div>
                  <div className="text-xs text-secondary-foreground">
                    Registered Address: Room 1408, Commercial Office Suite, Haishu District, Ningbo
                  </div>
                </div>
                <div className="p-4 rounded-lg border-2 border-dashed border-rose-500/80 bg-rose-500/10 space-y-1.5">
                  <div className="text-sm text-foreground">
                    Subscribed Capital: 1,000,000 RMB ·{' '}
                    <strong className="text-rose-400">Paid-In Capital: 0 RMB</strong>
                  </div>
                  <div className="text-sm text-foreground">
                    2025 Social-Security Headcount:{' '}
                    <strong className="text-rose-400">4 Employees</strong>
                  </div>
                  <div className="inline-block mt-1 px-2 py-0.5 rounded bg-rose-600 text-white text-xs font-semibold">
                    RED FLAG #1 · Zero Paid-In Capital &amp; Thin Legal Recourse
                  </div>
                </div>
              </div>
              <div className="p-4 rounded-lg border-2 border-dashed border-rose-500/80 bg-rose-500/10 space-y-2 text-sm">
                <div className="text-foreground leading-relaxed">
                  <strong>Statutory Business Scope:</strong> Import &amp; export of goods and
                  technology; wholesale of general merchandise, metal products, and plastic
                  products. (Zero manufacturing, processing, or production scope registered.)
                </div>
                <div className="inline-block px-2 py-0.5 rounded bg-rose-600 text-white text-xs font-semibold">
                  RED FLAG #2 · Trading &amp; Export Scope Only — Not a Licensed Manufacturer
                </div>
              </div>
            </div>
          )}

          {activeKey === 'ownership' && (
            <div className="space-y-4">
              <svg
                viewBox="0 0 640 226"
                className="w-full max-w-3xl mx-auto h-auto"
                role="img"
                aria-label="Shareholder equity penetration diagram linking Ningbo exporter to Yongkang factory"
              >
                <rect
                  x="150"
                  y="6"
                  width="340"
                  height="48"
                  rx="8"
                  fill="#141414"
                  stroke="#FFBE87"
                  strokeWidth="1.5"
                />
                <text
                  x="320"
                  y="25"
                  textAnchor="middle"
                  fill="#FFBE87"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                >
                  COMMON CONTROLLING EQUITY HOLDER (CORPORATE LINKAGE)
                </text>
                <text
                  x="320"
                  y="43"
                  textAnchor="middle"
                  fill="#FAFAFA"
                  fontSize="12.5"
                  fontWeight="600"
                  fontFamily="Inter, system-ui, sans-serif"
                >
                  Chen [REDACTED] · Common Majority Owner
                </text>

                <path d="M250 54 L156 104" stroke="#F87171" strokeWidth="2" fill="none" />
                <path d="M390 54 L484 104" stroke="#34D399" strokeWidth="2" fill="none" />

                <rect x="148" y="68" width="84" height="20" rx="4" fill="#450A0A" stroke="#F87171" />
                <text
                  x="190"
                  y="82"
                  textAnchor="middle"
                  fill="#FCA5A5"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                >
                  70% Equity
                </text>

                <rect x="408" y="68" width="84" height="20" rx="4" fill="#064E3B" stroke="#34D399" />
                <text
                  x="450"
                  y="82"
                  textAnchor="middle"
                  fill="#6EE7B7"
                  fontSize="10.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, monospace"
                >
                  65% Equity
                </text>

                <rect
                  x="12"
                  y="106"
                  width="288"
                  height="112"
                  rx="8"
                  fill="#1C1917"
                  stroke="#F59E0B"
                  strokeWidth="1.5"
                />
                <text x="26" y="126" fill="#FBBF24" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">
                  QUOTED ON PI · EXPORT SUBSIDIARY
                </text>
                <text x="26" y="145" fill="#FAFAFA" fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">
                  Ningbo [REDACTED] Imp &amp; Exp Co.
                </text>
                <text x="26" y="165" fill="#D4D4D4" fontSize="11" fontFamily="Inter, sans-serif">
                  • 0 RMB Paid-In · 4 Staff · Commercial Office
                </text>
                <text x="26" y="183" fill="#D4D4D4" fontSize="11" fontFamily="Inter, sans-serif">
                  • Holds onshore USD bank account on PI
                </text>
                <text x="26" y="203" fill="#FCA5A5" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
                  ⚠ Weak standalone recourse without factory chop
                </text>

                <rect
                  x="340"
                  y="106"
                  width="288"
                  height="112"
                  rx="8"
                  fill="#052E16"
                  stroke="#34D399"
                  strokeWidth="1.6"
                />
                <text x="354" y="126" fill="#6EE7B7" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">
                  DISCOVERED AFFILIATE · REAL PARENT PLANT
                </text>
                <text x="354" y="145" fill="#FAFAFA" fontSize="12.5" fontWeight="700" fontFamily="Inter, sans-serif">
                  Yongkang [REDACTED] Metal Products
                </text>
                <text x="354" y="165" fill="#D1FAE5" fontSize="11" fontFamily="Inter, sans-serif">
                  • Est. 2016 · 3.2M RMB Paid-In · 84 Staff
                </text>
                <text x="354" y="183" fill="#D1FAE5" fontSize="11" fontFamily="Inter, sans-serif">
                  • Explicit Mfg. Scope · 17 Patents · ISO/BSCI
                </text>
                <text x="354" y="203" fill="#7BF1A8" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
                  ✓ Structure B confirmed — not a blind broker
                </text>
              </svg>
            </div>
          )}

          {activeKey === 'factory' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-lg border border-emerald-500/35 bg-emerald-500/10 space-y-1.5">
                <div className="text-xs font-mono text-trend-green">STATUTORY SCOPE &amp; SCALE</div>
                <div className="font-semibold text-foreground">84 Social-Security Employees</div>
                <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                  Yongkang industrial park workshop established 2016-08-03 with 3.2M RMB paid-in
                  capital and explicit stainless-steel vacuum flask &amp; lid manufacturing scope.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-border bg-card space-y-1.5">
                <div className="text-xs font-mono text-primary">INTELLECTUAL PROPERTY</div>
                <div className="font-semibold text-foreground">17 Active CNIPA Patents</div>
                <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                  6 utility models and 11 design patents on drinkware lids &amp; handles—strong proof
                  of in-house tooling rather than drop-shipped wholesale stock.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-border bg-card space-y-1.5">
                <div className="text-xs font-mono text-info">CERTIFICATION MATCH</div>
                <div className="font-semibold text-foreground">BSCI &amp; ISO 9001 Verified</div>
                <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                  Audit certificates emailed by Ningbo sales belong directly to this Yongkang parent
                  entity and remain valid in registry through 2027-05.
                </p>
              </div>
            </div>
          )}

          {activeKey === 'bank' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-lg border border-emerald-500/35 bg-emerald-500/10 space-y-2">
                <div className="text-xs font-mono text-trend-green font-semibold">
                  ✓ ALIGNED ONSHORE CORPORATE BENEFICIARY
                </div>
                <p className="text-secondary-foreground leading-relaxed">
                  The SWIFT beneficiary on the Proforma Invoice matches{' '}
                  <strong className="text-foreground">Ningbo [REDACTED] Imp &amp; Exp Co., Ltd.</strong>{' '}
                  at a mainland Ningbo commercial bank—no personal account or unrelated Hong Kong
                  shell company diversion.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-amber-500/40 bg-amber-500/10 space-y-2">
                <div className="text-xs font-mono text-warning font-semibold">
                  ⚠ CONTRACTUAL RECOURSE WATCH-OUT
                </div>
                <p className="text-secondary-foreground leading-relaxed">
                  Because the Ningbo account holder has 0 RMB paid-in capital, require the Yongkang
                  parent factory to issue a red-chopped production confirmation before wiring the
                  $12,600 deposit.
                </p>
              </div>
            </div>
          )}

          {activeKey === 'court' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-sm">
              <div className="p-4 rounded-lg border border-emerald-500/35 bg-emerald-500/10 space-y-1">
                <div className="text-xs text-trend-green font-semibold">Dishonest Judgment Debtor</div>
                <div className="text-2xl font-bold font-mono text-foreground">0 Records</div>
                <p className="text-xs text-secondary-foreground">
                  Clean across both Ningbo exporter &amp; Yongkang parent plant.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-emerald-500/35 bg-emerald-500/10 space-y-1">
                <div className="text-xs text-trend-green font-semibold">
                  Active Court Enforcement
                </div>
                <div className="text-2xl font-bold font-mono text-foreground">0 Active</div>
                <p className="text-xs text-secondary-foreground">
                  No frozen corporate bank accounts or consumption bans.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-emerald-500/35 bg-emerald-500/10 space-y-1">
                <div className="text-xs text-trend-green font-semibold">
                  Plant Auctions &amp; Tax Arrears
                </div>
                <div className="text-2xl font-bold font-mono text-foreground">0 Alerts</div>
                <p className="text-xs text-secondary-foreground">
                  No court-ordered machinery/plant auctions or major tax arrears.
                </p>
              </div>
              <div className="p-4 rounded-lg border border-amber-500/35 bg-amber-500/10 space-y-1">
                <div className="text-xs text-warning font-semibold">3-Year Civil Cases</div>
                <div className="text-2xl font-bold font-mono text-foreground">1 Closed (2023)</div>
                <p className="text-xs text-secondary-foreground">
                  Minor Yongkang packaging-box vendor dispute; formally settled.
                </p>
              </div>
            </div>
          )}

          {activeKey === 'action' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <ul className="space-y-2.5 text-secondary-foreground">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Step 1:</strong> Obtain a 1-page production
                    confirmation stamped with the Yongkang plant’s red company chop.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Step 2:</strong> Run a 10-minute uncut live
                    video tour from the Yongkang gate nameplate to the vacuum-welding line.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-trend-green shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-foreground">Step 3:</strong> Gate the final 70% balance
                    on AQL 2.5 third-party PSI at the Yongkang workshop address.
                  </span>
                </li>
              </ul>
              <div className="p-4 rounded-lg border border-border bg-card space-y-2">
                <div className="text-xs font-semibold text-primary flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" /> Plus 2 Verified Backup Cluster Factories
                </div>
                <p className="text-xs sm:text-sm text-secondary-foreground leading-relaxed">
                  The delivered dossier includes 2 publicly vetted backup vacuum-flask manufacturers
                  in Wuyi &amp; Yongkang (142 &amp; 96 staff, clean 3-year court records) so you
                  maintain instant pricing leverage.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
      )}
    </section>
  );
};
