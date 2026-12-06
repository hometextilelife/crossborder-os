import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  FileSearch,
  HelpCircle,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface SupplierRiskCheckPageProps {
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string) => void;
}

type AnswerState = 'safe' | 'unsure' | 'flag';

interface RiskQuestion {
  id: string;
  category: string;
  question: string;
  helper: string;
  safeLabel: string;
  unsureLabel: string;
  flagLabel: string;
  flagPoints: number;
  unsurePoints: number;
  flagExplanation: string;
  actionStep: string;
}

const RISK_QUESTIONS: RiskQuestion[] = [
  {
    id: 'cn_legal_name',
    category: 'Legal Entity Identity',
    question:
      'Do you have the supplier’s exact Chinese legal name & 18-digit Unified Social Credit Code?',
    helper:
      'English trade names on Alibaba or email signatures are not legally binding in China and cannot be verified in official corporate registries.',
    safeLabel: 'Yes, verified from license',
    unsureLabel: 'Only have English name',
    flagLabel: 'Refused to share license',
    flagPoints: 18,
    unsurePoints: 10,
    flagExplanation:
      'Without the official Chinese entity name and credit code, you cannot confirm active registration, manufacturing scope, or active court enforcement.',
    actionStep:
      'Request a clear scan of the Chinese Business License and verify the 18-digit credit code before paying any deposit.',
  },
  {
    id: 'trading_vs_mfg',
    category: 'Entity Profile',
    question:
      'Does the quoted entity name or business scope suggest a trading/export company rather than a factory?',
    helper:
      'Names containing “Import & Export”, “Trading”, or “Technology” often indicate an export subsidiary or trading broker. Note: legitimate factories sometimes invoice through an affiliated export arm.',
    safeLabel: 'Explicit manufacturing scope',
    unsureLabel: 'Not checked yet',
    flagLabel: 'Trading/export entity only',
    flagPoints: 12,
    unsurePoints: 7,
    flagExplanation:
      'A trading entity alone does not automatically mean fraud, but manufacturing capability and corporate linkage to the actual producing plant remain unverified.',
    actionStep:
      'Check public shareholder records to confirm whether the trading entity shares common ownership with a real factory, or request a factory authorization letter.',
  },
  {
    id: 'bank_beneficiary',
    category: 'Payment Safety',
    question:
      'Does the SWIFT beneficiary bank account name exactly match the contracting company on your Proforma Invoice (PI)?',
    helper:
      'Mismatched beneficiary accounts, personal bank accounts, or last-minute switches to an unrelated offshore shell are the #1 source of wire-transfer disputes.',
    safeLabel: 'Exact onshore corporate match',
    unsureLabel: 'Hong Kong / offshore affiliate',
    flagLabel: 'Personal or unrelated account',
    flagPoints: 22,
    unsurePoints: 11,
    flagExplanation:
      'Wiring a deposit to a personal account or unrelated third-party beneficiary drastically weakens your contractual recourse if quality or delivery fails.',
    actionStep:
      'Require the beneficiary name to match the contracting entity on a chopped bilingual contract. If using a HK subsidiary, demand written authorization tying both entities.',
  },
  {
    id: 'live_video_walkthrough',
    category: 'Production Proof',
    question:
      'Has the supplier completed an uncut live video walkthrough from the exterior factory gate into the production line?',
    helper:
      'Pre-recorded showroom videos and Alibaba stock photos are easily reused across dozens of unrelated brokers.',
    safeLabel: 'Completed live uncut call',
    unsureLabel: 'Only saw photos / short clips',
    flagLabel: 'Declined or stalled live video',
    flagPoints: 14,
    unsurePoints: 8,
    flagExplanation:
      'Reluctance to show a continuous gate-to-workshop live walkthrough often signals an intermediary who lacks direct access to the manufacturing floor.',
    actionStep:
      'Schedule a 10-minute uncut video call showing the exterior nameplate matching the Chinese license, active tooling/assembly lines, and today’s date on paper.',
  },
  {
    id: 'cert_entity_match',
    category: 'Certifications & Compliance',
    question:
      'If they sent CE, UL, FDA, ISO, or BSCI certificates, does the certificate holder name match the supplier’s Chinese entity?',
    helper:
      'Brokers frequently forward certificates belonging to an unrelated factory or expired audit reports.',
    safeLabel: 'Exact match & verified valid',
    unsureLabel: 'Haven’t checked registry / N/A',
    flagLabel: 'Different company or expired',
    flagPoints: 12,
    unsurePoints: 5,
    flagExplanation:
      'Certificates issued to a different legal entity do not automatically cover goods shipped by an unlinked trading company and can trigger customs or Amazon compliance holds.',
    actionStep:
      'Verify the certificate number directly in the issuing body’s public database and confirm the holder is either the contracting entity or its verified parent plant.',
  },
  {
    id: 'judicial_abnormal',
    category: 'Legal & Credit Risk',
    question:
      'Have you checked China’s 3-year court, judicial-auction (plant/machinery), tax-arrears, and abnormal-operations registries?',
    helper:
      'Active dishonest judgment-debtor flags, court auctions of factory machinery/premises, or unpaid corporate tax arrears signal imminent cash-flow collapse.',
    safeLabel: 'Checked & clean record',
    unsureLabel: 'Not checked yet',
    flagLabel: 'Found disputes / abnormal flags',
    flagPoints: 14,
    unsurePoints: 8,
    flagExplanation:
      'Wiring a 30% deposit to a cash-strapped entity under active court enforcement carries high risk of production delays or deposit freeze.',
    actionStep:
      'Run a public registry check covering active enforcement cases, dishonest debtor status, factory machinery judicial auctions, corporate tax arrears, and contract lawsuits before releasing funds.',
  },
  {
    id: 'deposit_terms',
    category: 'Contract & QC Terms',
    question:
      'Is your final balance (e.g., 70%) contractually gated on passing an independent Pre-Shipment Inspection (PSI)?',
    helper:
      'Paying 100% upfront or releasing the balance based solely on supplier photos removes your strongest quality leverage.',
    safeLabel: 'Yes, PSI gate in written PO',
    unsureLabel: 'Informal email / chat agreement',
    flagLabel: '100% upfront or no QC clause',
    flagPoints: 10,
    unsurePoints: 6,
    flagExplanation:
      'Without an explicit AQL pre-shipment inspection gate and defect-rework clause in the stamped PO, resolving defective bulk shipments after dispatch is extremely costly.',
    actionStep:
      'Add an explicit AQL 2.5 third-party PSI clause at the verified factory address before releasing the final 70% balance.',
  },
  {
    id: 'order_size_exposure',
    category: 'Financial Exposure',
    question:
      'Is your total first order (or deposit + tooling) above $10,000 USD with a supplier you have never visited?',
    helper:
      'Larger first-time orders amplify both markup leakage (15%–25% broker spread) and deposit loss exposure.',
    safeLabel: 'Small trial order (< $5,000)',
    unsureLabel: 'Mid-size ($5,000 – $15,000)',
    flagLabel: 'High exposure (> $15,000)',
    flagPoints: 8,
    unsurePoints: 4,
    flagExplanation:
      'At $15,000+ first-order exposure, even a 10% hidden trading spread or one defective batch costs far more than independent pre-wire due diligence.',
    actionStep:
      'Treat independent corporate & factory linkage verification as a mandatory pre-wire gate before committing $10,000+ to a new supplier.',
  },
];

export const SupplierRiskCheckPage: React.FC<SupplierRiskCheckPageProps> = ({
  navigate,
  onVerifySupplier,
}) => {
  const [supplierLabel, setSupplierLabel] = useState('');
  const [answers, setAnswers] = useState<Partial<Record<string, AnswerState>>>({});
  const [copied, setCopied] = useState(false);

  const handleSelect = (id: string, val: AnswerState) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const handleReset = () => {
    setAnswers({});
    setCopied(false);
  };

  const assessment = useMemo(() => {
    const totalCount = RISK_QUESTIONS.length;
    const answeredCount = RISK_QUESTIONS.filter((q) => Boolean(answers[q.id])).length;
    const isComplete = answeredCount === totalCount;

    const maxScore = RISK_QUESTIONS.reduce((sum, q) => sum + q.flagPoints, 0);
    let rawScore = 0;
    const riskFlags: RiskQuestion[] = [];
    const evidenceGaps: RiskQuestion[] = [];
    const verifiedItems: RiskQuestion[] = [];

    for (const q of RISK_QUESTIONS) {
      const a = answers[q.id];
      if (!a) continue;
      if (a === 'flag') {
        rawScore += q.flagPoints;
        riskFlags.push(q);
      } else if (a === 'unsure') {
        rawScore += q.unsurePoints;
        evidenceGaps.push(q);
      } else {
        verifiedItems.push(q);
      }
    }

    const score = isComplete ? Math.min(100, Math.round((rawScore / maxScore) * 100)) : null;
    const level: 'insufficient' | 'low' | 'moderate' | 'high' =
      score === null
        ? 'insufficient'
        : score >= 55
        ? 'high'
        : score >= 28
        ? 'moderate'
        : 'low';

    return {
      totalCount,
      answeredCount,
      isComplete,
      score,
      level,
      riskFlags,
      evidenceGaps,
      verifiedItems,
      nextActions: [...riskFlags, ...evidenceGaps],
    };
  }, [answers]);

  const checklistMarkdown = useMemo(() => {
    const headerScore =
      assessment.score !== null
        ? `${assessment.score}/100 (${assessment.level.toUpperCase()} CAUTION)`
        : `Insufficient Evidence (${assessment.answeredCount}/${assessment.totalCount} checks completed)`;
    const lines = [
      `# Pre-Wire China Supplier Risk Self-Check Summary`,
      supplierLabel.trim() ? `Supplier: ${supplierLabel.trim()}` : '',
      `Assessment Status: ${headerScore}`,
      ``,
      `## Risk Flags (${assessment.riskFlags.length})`,
      ...(assessment.riskFlags.length > 0
        ? assessment.riskFlags.map((item) => `- [${item.category}] ${item.flagExplanation}`)
        : ['- None flagged yet']),
      ``,
      `## Evidence Gaps (${assessment.evidenceGaps.length})`,
      ...(assessment.evidenceGaps.length > 0
        ? assessment.evidenceGaps.map((item) => `- [${item.category}] ${item.unsureLabel}`)
        : ['- None marked']),
      ``,
      `## Next Actions Before Wiring Deposit`,
      ...(assessment.nextActions.length > 0
        ? assessment.nextActions.map(
            (item, idx) => `${idx + 1}. [${item.category}] ${item.actionStep}`
          )
        : ['Complete all 8 checks to generate prioritized pre-wire actions.']),
      ``,
      `Generated with SinoDossier Pre-Wire Supplier Risk Check (www.sinodossier.com/tools/supplier-risk-check)`,
    ].filter((line) => line !== '');
    return lines.join('\n');
  }, [assessment, supplierLabel]);

  const handleCopyChecklist = async () => {
    try {
      await navigator.clipboard.writeText(checklistMarkdown);
      setCopied(true);
      trackEvent('supplier_risk_checklist_copy', {
        risk_score: assessment.score ?? -1,
        risk_level: assessment.level,
      });
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleGoVerification = (placement: string) => {
    trackEvent('supplier_risk_to_verification_click', {
      placement,
      risk_score: assessment.score ?? -1,
      risk_level: assessment.level,
    });
    if (supplierLabel.trim() && onVerifySupplier) {
      onVerifySupplier(supplierLabel.trim());
    } else {
      navigate('/supplier-verification');
    }
  };

  return (
    <div className="max-w-[1088px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
      {/* Header */}
      <div className="mb-8 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-sm mb-3">
          <ClipboardCheck className="w-3.5 h-3.5 text-primary" />
          Free Pre-Wire Self-Assessment · Evidence-Based (No Preset Score) · Zero Login
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-3">
          China Supplier Pre-Wire Risk Self-Check
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Answer all 8 practical checks before wiring a deposit to a new Chinese supplier. No
          artificial default score is shown until you complete every check—results break down into{' '}
          <strong className="text-foreground">Risk Flags</strong>,{' '}
          <strong className="text-foreground">Evidence Gaps</strong>, and{' '}
          <strong className="text-foreground">Next Actions</strong>.
        </p>
      </div>

      {/* Optional Supplier Name Bar (Carries Into Checklist & Verification Form) */}
      <div className="mb-6 dir-card p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <label className="text-xs font-medium text-foreground shrink-0">
          Supplier Name (Optional):
        </label>
        <input
          type="text"
          value={supplierLabel}
          onChange={(e) => setSupplierLabel(e.target.value)}
          placeholder="e.g. Ningbo Example Imp & Exp Co., Ltd. (pre-fills checklist & verification request)"
          className="flex-1 h-9 px-3 rounded-md border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring"
        />
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 8 Interactive Questions */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
            <span>
              Progress:{' '}
              <strong className="text-foreground">
                {assessment.answeredCount} / {assessment.totalCount} checks completed
              </strong>
            </span>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Clear all answers
            </button>
          </div>

          {RISK_QUESTIONS.map((q, idx) => {
            const current = answers[q.id];
            return (
              <div key={q.id} className="dir-card p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                    0{idx + 1} · {q.category}
                  </span>
                  {!current && (
                    <span className="text-[11px] font-mono text-muted-foreground">Unanswered</span>
                  )}
                  {current === 'flag' && (
                    <span className="text-[11px] font-medium text-rose-400 inline-flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Risk Flag
                    </span>
                  )}
                  {current === 'unsure' && (
                    <span className="text-[11px] font-medium text-warning inline-flex items-center gap-1">
                      <HelpCircle className="w-3 h-3" /> Evidence Gap
                    </span>
                  )}
                  {current === 'safe' && (
                    <span className="text-[11px] font-medium text-trend-green inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Confirmed
                    </span>
                  )}
                </div>

                <h2 className="text-sm sm:text-[15px] font-semibold text-foreground leading-snug mb-1.5">
                  {q.question}
                </h2>
                <p className="text-xs sm:text-[13px] text-muted-foreground leading-relaxed mb-3.5">
                  {q.helper}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      { key: 'safe', label: q.safeLabel },
                      { key: 'unsure', label: q.unsureLabel },
                      { key: 'flag', label: q.flagLabel },
                    ] as const
                  ).map((opt) => {
                    const active = current === opt.key;
                    const activeClass =
                      opt.key === 'safe'
                        ? 'bg-emerald-500/15 border-emerald-500/60 text-foreground'
                        : opt.key === 'flag'
                        ? 'bg-rose-500/15 border-rose-500/60 text-foreground'
                        : 'bg-amber-500/15 border-amber-500/60 text-foreground';
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => handleSelect(q.id, opt.key)}
                        className={`px-3 py-2 rounded-md border text-xs font-medium text-left transition-colors cursor-pointer ${
                          active
                            ? activeClass
                            : 'bg-background border-border text-secondary-foreground hover:border-ring hover:text-foreground'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Evidence-Based Assessment Panel */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
          <div className="dir-card p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Evidence Assessment
              </span>
              <span
                className={`px-2 py-0.5 rounded-sm text-[11px] font-semibold border ${
                  assessment.level === 'insufficient'
                    ? 'border-border text-muted-foreground bg-background'
                    : assessment.level === 'high'
                    ? 'border-rose-500/60 text-rose-400 bg-rose-500/10'
                    : assessment.level === 'moderate'
                    ? 'border-amber-500/60 text-warning bg-amber-500/10'
                    : 'border-emerald-500/50 text-trend-green bg-emerald-500/10'
                }`}
              >
                {assessment.level === 'insufficient'
                  ? 'Insufficient Evidence'
                  : assessment.level === 'high'
                  ? 'High Pre-Wire Caution'
                  : assessment.level === 'moderate'
                  ? 'Moderate Caution'
                  : 'Low Immediate Caution'}
              </span>
            </div>

            {assessment.isComplete && assessment.score !== null ? (
              <div>
                <div className="flex items-baseline gap-2 mb-2.5">
                  <span className="text-4xl font-bold font-mono text-foreground">
                    {assessment.score}
                  </span>
                  <span className="text-sm text-muted-foreground font-mono">/ 100 Caution Index</span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary overflow-hidden mb-3">
                  <div
                    className={`h-full transition-all duration-300 ${
                      assessment.level === 'high'
                        ? 'bg-rose-500'
                        : assessment.level === 'moderate'
                        ? 'bg-warning'
                        : 'bg-success'
                    }`}
                    style={{ width: `${Math.max(6, assessment.score)}%` }}
                  />
                </div>
                <p className="text-xs sm:text-[13px] text-secondary-foreground leading-relaxed">
                  {assessment.level === 'high'
                    ? 'Multiple high-impact risk flags or missing evidence items detected. Pause deposit transfer until corporate registration, parent-plant linkage, and PI beneficiary alignment are confirmed.'
                    : assessment.level === 'moderate'
                    ? 'Key evidence gaps remain unverified. Close the priority gaps below before wiring a $10k+ deposit.'
                    : 'Your baseline answers show strong controls. Keep timestamped registry proof, chopped contract terms, and PSI gates on file.'}
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="text-lg font-semibold text-foreground">
                    {assessment.answeredCount} / {assessment.totalCount} Checks Completed
                  </span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {assessment.totalCount - assessment.answeredCount} left
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-secondary overflow-hidden mb-3">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{
                      width: `${Math.round(
                        (assessment.answeredCount / assessment.totalCount) * 100
                      )}%`,
                    }}
                  />
                </div>
                <p className="text-xs sm:text-[13px] text-secondary-foreground leading-relaxed">
                  Answer all 8 checks on the left to compute your Caution Index. We refuse to show a
                  preset marketing score before you provide actual supplier evidence.
                </p>
              </div>
            )}

            {/* 1. Risk Flags */}
            {assessment.riskFlags.length > 0 && (
              <div className="border-t border-border pt-3.5 space-y-2">
                <div className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Risk Flags ({assessment.riskFlags.length})
                </div>
                {assessment.riskFlags.map((item) => (
                  <div
                    key={item.id}
                    className="p-2.5 rounded-md bg-rose-500/10 border border-rose-500/30 text-xs space-y-1"
                  >
                    <div className="font-medium text-foreground">{item.category}</div>
                    <p className="text-secondary-foreground leading-relaxed">
                      {item.flagExplanation}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* 2. Evidence Gaps */}
            {assessment.evidenceGaps.length > 0 && (
              <div className="border-t border-border pt-3.5 space-y-1.5">
                <div className="text-xs font-semibold text-warning flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5" />
                  Evidence Gaps ({assessment.evidenceGaps.length})
                </div>
                <ul className="space-y-1 text-xs text-secondary-foreground">
                  {assessment.evidenceGaps.map((item) => (
                    <li key={item.id} className="flex items-start gap-1.5">
                      <span className="text-warning font-mono">•</span>
                      <span>
                        <strong className="text-foreground">{item.category}:</strong>{' '}
                        {item.unsureLabel}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 3. Next Actions */}
            <div className="border-t border-border pt-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  Next Actions ({assessment.nextActions.length})
                </span>
                {assessment.answeredCount > 0 && (
                  <button
                    onClick={handleCopyChecklist}
                    className="text-[11px] font-medium text-primary hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy checklist
                      </>
                    )}
                  </button>
                )}
              </div>

              {assessment.answeredCount === 0 ? (
                <p className="text-xs text-muted-foreground">
                  Select answers on the left to populate tailored pre-wire actions.
                </p>
              ) : assessment.nextActions.length === 0 && assessment.isComplete ? (
                <div className="text-xs text-trend-green flex items-center gap-1.5 py-1">
                  <ShieldCheck className="w-4 h-4 shrink-0" /> All 8 baseline checks marked
                  confirmed.
                </div>
              ) : (
                <ul className="space-y-2 text-xs text-secondary-foreground">
                  {assessment.nextActions.slice(0, 5).map((item) => (
                    <li key={item.id} className="flex items-start gap-2">
                      <span className="text-primary font-mono mt-0.5">→</span>
                      <span>{item.actionStep}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Independent Verification Service CTA Card */}
          <div className="dir-card p-5 border-ring">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-primary mb-2">
              <FileSearch className="w-3.5 h-3.5" /> SinoDossier · Standardized PDF Reports
            </div>
            <h3 className="text-base font-semibold text-foreground leading-snug mb-2">
              Want Us to Close These Evidence Gaps in China’s Official Registries?
            </h3>
            <p className="text-xs sm:text-[13px] text-secondary-foreground leading-relaxed mb-4">
              Submit your supplier name for a free 2–4 hr Chinese registry traceability check ($0
              upfront). Full 3-file Evidence Pack delivered in 48–72 hours ($299).
            </p>

            <div className="space-y-2">
              <button
                onClick={() => handleGoVerification('risk-check-sidebar-primary')}
                className="w-full h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer btn-primary-peach"
              >
                {supplierLabel.trim()
                  ? `Order Dossier for “${supplierLabel.trim()}” ($299)`
                  : 'View Standardized PDF Reports ($99 / $299)'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                download
                data-placement="risk-check-sample-download"
                className="w-full h-9 px-4 rounded-md border border-border bg-background hover:border-ring text-foreground text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                Download 5-Page Redacted Sample (PDF)
              </a>
            </div>
          </div>

          <p className="text-[11px] text-muted-foreground leading-relaxed px-1">
            Disclaimer: This self-check is an educational risk-screening aid based on common
            cross-border sourcing pitfalls and does not constitute legal or financial advice.
          </p>
        </div>
      </div>
    </div>
  );
};
