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
    question: 'Do you have the supplier’s exact Chinese legal name & 18-digit Unified Social Credit Code?',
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
      'Request a clear scan of the Chinese Business License (营业执照) and verify the 18-digit credit code before paying any deposit.',
  },
  {
    id: 'trading_vs_mfg',
    category: 'Entity Profile',
    question: 'Does the quoted entity name or business scope suggest a trading/export company rather than a factory?',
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
    question: 'Does the SWIFT beneficiary bank account name exactly match the contracting company on your Proforma Invoice (PI)?',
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
    question: 'Has the supplier completed an uncut live video walkthrough from the exterior factory gate into the production line?',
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
    question: 'If they sent CE, UL, FDA, ISO, or BSCI certificates, does the certificate holder name match the supplier’s Chinese entity?',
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
    question: 'Have you checked China’s public court, enforcement, and abnormal-operations registries for the last 3 years?',
    helper:
      'Active judgment-debtor flags (失信被执行人) or repeated supplier/buyer contract lawsuits indicate severe cash-flow stress.',
    safeLabel: 'Checked & clean record',
    unsureLabel: 'Not checked yet',
    flagLabel: 'Found disputes / abnormal flags',
    flagPoints: 14,
    unsurePoints: 8,
    flagExplanation:
      'Wiring a 30% deposit to a cash-strapped entity under active court enforcement carries high risk of production delays or deposit freeze.',
    actionStep:
      'Run a public registry check covering active enforcement cases, dishonest debtor status, tax anomalies, and contract lawsuits before releasing funds.',
  },
  {
    id: 'deposit_terms',
    category: 'Contract & QC Terms',
    question: 'Is your final balance (e.g., 70%) contractually gated on passing an independent Pre-Shipment Inspection (PSI)?',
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
    question: 'Is your total first order (or deposit + tooling) above $10,000 USD with a supplier you have never visited?',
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

export const SupplierRiskCheckPage: React.FC<SupplierRiskCheckPageProps> = ({ navigate }) => {
  const [answers, setAnswers] = useState<Record<string, AnswerState>>(() => {
    const initial: Record<string, AnswerState> = {};
    for (const q of RISK_QUESTIONS) {
      initial[q.id] = 'unsure';
    }
    return initial;
  });
  const [copied, setCopied] = useState(false);
  const [trackedHigh, setTrackedHigh] = useState(false);

  const handleSelect = (id: string, val: AnswerState) => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  };

  const handleReset = () => {
    const next: Record<string, AnswerState> = {};
    for (const q of RISK_QUESTIONS) next[q.id] = 'unsure';
    setAnswers(next);
    setCopied(false);
  };

  const assessment = useMemo(() => {
    const maxScore = RISK_QUESTIONS.reduce((sum, q) => sum + q.flagPoints, 0);
    let rawScore = 0;
    const triggeredFlags: RiskQuestion[] = [];
    const triggeredUnsure: RiskQuestion[] = [];

    for (const q of RISK_QUESTIONS) {
      const a = answers[q.id] ?? 'unsure';
      if (a === 'flag') {
        rawScore += q.flagPoints;
        triggeredFlags.push(q);
      } else if (a === 'unsure') {
        rawScore += q.unsurePoints;
        triggeredUnsure.push(q);
      }
    }

    const score = Math.min(100, Math.round((rawScore / maxScore) * 100));
    const level: 'low' | 'moderate' | 'high' =
      score >= 55 ? 'high' : score >= 28 ? 'moderate' : 'low';

    return {
      score,
      level,
      triggeredFlags,
      triggeredUnsure,
      actionItems: [...triggeredFlags, ...triggeredUnsure],
    };
  }, [answers]);

  const checklistMarkdown = useMemo(() => {
    const lines = [
      `# Pre-Wire China Supplier Risk Self-Check Summary`,
      `Risk Index: ${assessment.score}/100 (${assessment.level.toUpperCase()} CAUTION)`,
      ``,
      `## Priority Verification Steps Before Wiring Deposit`,
      ...assessment.actionItems.map(
        (item, idx) => `${idx + 1}. [${item.category}] ${item.actionStep}`
      ),
      ``,
      `Generated with SinoDossier Pre-Wire Supplier Risk Check (www.sinodossier.com/tools/supplier-risk-check)`,
    ];
    return lines.join('\n');
  }, [assessment]);

  const handleCopyChecklist = async () => {
    try {
      await navigator.clipboard.writeText(checklistMarkdown);
      setCopied(true);
      trackEvent('supplier_risk_checklist_copy', {
        risk_score: assessment.score,
        risk_level: assessment.level,
      });
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleGoVerification = (placement: string) => {
    if (!trackedHigh) {
      setTrackedHigh(true);
    }
    trackEvent('supplier_risk_to_verification_click', {
      placement,
      risk_score: assessment.score,
      risk_level: assessment.level,
    });
    navigate('/supplier-verification');
  };

  return (
    <div className="max-w-[1088px] mx-auto px-4 sm:px-6 py-10 sm:py-12">
      {/* Header */}
      <div className="mb-8 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-sm mb-3">
          <ClipboardCheck className="w-3.5 h-3.5 text-primary" />
          Free Pre-Wire Self-Assessment · 60 Seconds · Zero Login
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-3">
          China Supplier Pre-Wire Risk Self-Check
        </h1>
        <p className="text-sm sm:text-base text-secondary-foreground leading-relaxed">
          Answer 8 practical checks before wiring a deposit to a new Chinese supplier. Spot
          unverified trading intermediaries, bank-account mismatches, and registry blind spots—then
          export an actionable pre-wire checklist.
        </p>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 8 Interactive Questions */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
            <span>8 Practical Pre-Wire Checks</span>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset answers
            </button>
          </div>

          {RISK_QUESTIONS.map((q, idx) => {
            const current = answers[q.id] ?? 'unsure';
            return (
              <div key={q.id} className="dir-card p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-primary">
                    0{idx + 1} · {q.category}
                  </span>
                  {current === 'flag' && (
                    <span className="text-[11px] font-medium text-warning inline-flex items-center gap-1">
                      <AlertTriangle className="w-3 h-3" /> Needs verification
                    </span>
                  )}
                  {current === 'safe' && (
                    <span className="text-[11px] font-medium text-trend-green inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Verified
                    </span>
                  )}
                </div>

                <h2 className="text-sm sm:text-[15px] font-semibold text-foreground leading-snug mb-1.5">
                  {q.question}
                </h2>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3.5">{q.helper}</p>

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
                        ? 'bg-accent border-success text-foreground'
                        : opt.key === 'flag'
                        ? 'bg-accent border-warning text-foreground'
                        : 'bg-accent border-ring text-foreground';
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

        {/* Right: Live Risk Score + Action Checklist + Verification Conversion */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-4">
          {/* Score Card */}
          <div className="dir-card p-5">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Pre-Wire Caution Index
              </span>
              <span
                className={`px-2 py-0.5 rounded-sm text-[11px] font-semibold border ${
                  assessment.level === 'high'
                    ? 'border-warning text-warning bg-background'
                    : assessment.level === 'moderate'
                    ? 'border-primary text-primary bg-background'
                    : 'border-success text-trend-green bg-background'
                }`}
              >
                {assessment.level === 'high'
                  ? 'High Pre-Wire Caution'
                  : assessment.level === 'moderate'
                  ? 'Verification Recommended'
                  : 'Low Immediate Caution'}
              </span>
            </div>

            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-4xl font-bold font-mono text-foreground">
                {assessment.score}
              </span>
              <span className="text-sm text-muted-foreground font-mono">/ 100</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 rounded-full bg-secondary overflow-hidden mb-4">
              <div
                className={`h-full transition-all duration-300 ${
                  assessment.level === 'high'
                    ? 'bg-warning'
                    : assessment.level === 'moderate'
                    ? 'bg-primary'
                    : 'bg-success'
                }`}
                style={{ width: `${Math.max(6, assessment.score)}%` }}
              />
            </div>

            <p className="text-xs text-secondary-foreground leading-relaxed mb-4">
              {assessment.level === 'high'
                ? 'Multiple high-impact items remain unverified or flagged. Pause your deposit transfer until corporate registration, factory linkage, and bank beneficiary details are independently confirmed.'
                : assessment.level === 'moderate'
                ? 'Several critical details are not yet verified. Complete the priority checks below before releasing a deposit, especially if your order exceeds $10,000.'
                : 'Your baseline checks look solid. Keep timestamped records of the business license, bank beneficiary match, and pre-shipment inspection gate in your purchase contract.'}
            </p>

            {/* Triggered Risk Signals */}
            {assessment.triggeredFlags.length > 0 && (
              <div className="border-t border-border pt-3.5 mb-3.5 space-y-2.5">
                <div className="text-xs font-semibold text-warning flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  Key Flagged Signals ({assessment.triggeredFlags.length})
                </div>
                {assessment.triggeredFlags.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="p-2.5 rounded-md bg-background border border-border text-xs space-y-1"
                  >
                    <div className="font-medium text-foreground">{item.category}</div>
                    <p className="text-secondary-foreground leading-relaxed">
                      {item.flagExplanation}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Actionable Checklist */}
            <div className="border-t border-border pt-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-primary" />
                  Next Steps ({assessment.actionItems.length})
                </span>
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
              </div>

              {assessment.actionItems.length === 0 ? (
                <div className="text-xs text-trend-green flex items-center gap-1.5 py-1">
                  <ShieldCheck className="w-4 h-4 shrink-0" /> All 8 baseline checks marked verified.
                </div>
              ) : (
                <ul className="space-y-2 text-xs text-secondary-foreground">
                  {assessment.actionItems.slice(0, 5).map((item) => (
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
              <FileSearch className="w-3.5 h-3.5" /> SinoDossier Verification · Pilot
            </div>
            <h3 className="text-base font-semibold text-foreground leading-snug mb-2">
              Want Us to Verify This Supplier in China’s Official Registries?
            </h3>
            <p className="text-xs text-secondary-foreground leading-relaxed mb-4">
              Before you wire your deposit, we run an independent corporate registry, linked-factory
              shareholder, judicial, and certification check—delivered in 48–72 hours with
              timestamped evidence. 100% buyer-funded; zero factory commissions.
            </p>

            <div className="space-y-2">
              <button
                onClick={() => handleGoVerification('risk-check-sidebar-primary')}
                className="w-full h-9 px-4 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer btn-primary-peach"
              >
                Request Pilot Verification ($299)
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                download
                data-placement="risk-check-sample-download"
                className="w-full h-9 px-4 rounded-md border border-border bg-background hover:border-ring text-foreground text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                Download 4-Page Redacted Sample (PDF)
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
