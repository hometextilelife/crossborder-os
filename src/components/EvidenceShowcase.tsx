import React from 'react';
import { ArrowUpRight, Download, FileSearch, ShieldCheck } from 'lucide-react';
import type { RoutePath } from './Navbar';

interface EvidenceShowcaseProps {
  navigate: (path: RoutePath) => void;
}

/**
 * 首页核心可视化证据区：中文官方工商红框批注 + 股权穿透找关联母厂拓扑图
 */
export const EvidenceShowcase: React.FC<EvidenceShowcaseProps> = ({ navigate }) => {
  return (
    <section className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="max-w-2xl">
          <div className="text-xs font-medium text-primary uppercase tracking-wider mb-1">
            Visual Proof · Why SinoDossier Beats English Directories &amp; AI Guesswork
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold text-foreground tracking-tight">
            See What $299 Uncovers: Chinese Registry Red-Boxes + Parent-Plant Penetration
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Real redacted case (<span className="font-mono text-xs">SD-SV-2026-SAMPLE-01</span>): a
            $42,000 drinkware PO quoted by a 4-person Ningbo exporter—and how domestic equity
            penetration proved its real 84-staff Yongkang parent plant.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
            download
            className="h-8 px-3 rounded-md border border-border bg-card hover:border-ring text-xs font-medium text-foreground inline-flex items-center gap-1.5 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-primary" />
            4-Page Sample PDF
          </a>
          <button
            onClick={() => navigate('/supplier-verification')}
            className="h-8 px-3 rounded-md bg-secondary hover:bg-accent border border-border text-xs font-medium text-primary inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <FileSearch className="w-3.5 h-3.5" />
            Full Interactive Sample
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* EXHIBIT A: Annotated Chinese Official Registry Card */}
        <div className="lg:col-span-6 dir-card overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 bg-secondary/70 border-b border-border flex items-center justify-between gap-2 text-[11px]">
            <span className="font-semibold text-foreground">
              EXHIBIT A · Chinese Official Registry Extract (GSXT)
            </span>
            <span className="font-mono text-primary text-[10px]">
              STAMP: 2026-11-18 14:15 UTC+8
            </span>
          </div>

          <div className="p-4 sm:p-5 space-y-3 flex-1 bg-background/40">
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-rose-500/30">
              <div className="text-xs font-semibold text-foreground">
                国家企业信用信息公示系统 · 基础登记信息（脱敏）
              </div>
              <span className="px-2 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/30 text-trend-green text-[10px] font-medium shrink-0">
                存续（在营）
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-2.5 rounded-md border border-border bg-card/80 space-y-1">
                <div className="text-[11px] text-muted-foreground">Quoted Contracting Entity</div>
                <div className="font-medium text-foreground">宁波[已脱敏]进出口有限公司</div>
                <div className="font-mono text-[10px] text-muted-foreground">
                  USCC: 91330200MA2H******
                </div>
                <div className="text-[11px] text-muted-foreground">Est. 2021-04-12 · Haishu Office</div>
              </div>

              {/* RED BOX #1 */}
              <div className="p-2.5 rounded-md border-2 border-dashed border-rose-500/80 bg-rose-500/10 space-y-1">
                <div className="text-[11px] text-foreground">
                  注册资本：100万 ｜{' '}
                  <strong className="text-rose-400">实缴：0万人民币</strong>
                </div>
                <div className="text-[11px] text-foreground">
                  2025年报社保人数：<strong className="text-rose-400">4 人</strong>
                </div>
                <div className="inline-block mt-1 px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-semibold">
                  RED FLAG #1 · 0 Paid-In &amp; Thin Recourse
                </div>
              </div>
            </div>

            {/* RED BOX #2 */}
            <div className="p-2.5 rounded-md border-2 border-dashed border-rose-500/80 bg-rose-500/10 space-y-1.5 text-xs">
              <div className="text-[11px] text-foreground leading-relaxed">
                <strong>经营范围：</strong>货物进出口；技术进出口；日用百货销售；金属制品销售；塑料制品销售。（无任何生产、制造、加工许可范围）
              </div>
              <div className="inline-block px-1.5 py-0.5 rounded bg-rose-600 text-white text-[10px] font-semibold">
                RED FLAG #2 · Trading Scope Only (Not a Licensed Factory)
              </div>
            </div>

            {/* CLEAN JUDICIAL BAR */}
            <div className="p-2.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <span className="text-foreground inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-trend-green shrink-0" />
                经营异常名录 / 失信被执行人（近3年）：<strong>0 条记录</strong>
              </span>
              <span className="px-1.5 py-0.5 rounded bg-emerald-600/90 text-white text-[10px] font-semibold">
                CLEAN COURT SCREENING
              </span>
            </div>
          </div>
        </div>

        {/* EXHIBIT B: Equity Penetration Visual Topology */}
        <div className="lg:col-span-6 dir-card overflow-hidden flex flex-col">
          <div className="px-4 py-2.5 bg-secondary/70 border-b border-border flex items-center justify-between gap-2 text-[11px]">
            <span className="font-semibold text-foreground">
              EXHIBIT B · Shareholder Equity Penetration (Export Arm → Parent Plant)
            </span>
            <span className="font-mono text-trend-green text-[10px]">LINK CONFIRMED</span>
          </div>

          <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between bg-background/40 space-y-3">
            <svg
              viewBox="0 0 540 236"
              className="w-full h-auto"
              role="img"
              aria-label="Equity penetration diagram showing controlling shareholder owning 70% of Ningbo exporter and 65% of Yongkang factory"
            >
              {/* Top UBO Node */}
              <rect
                x="110"
                y="6"
                width="320"
                height="48"
                rx="8"
                fill="#141414"
                stroke="#FFBE87"
                strokeWidth="1.5"
              />
              <text
                x="270"
                y="25"
                textAnchor="middle"
                fill="#FFBE87"
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-monospace, SFMono-Regular, monospace"
              >
                CONTROLLING NATURAL PERSON SHAREHOLDER
              </text>
              <text
                x="270"
                y="43"
                textAnchor="middle"
                fill="#F5F5F5"
                fontSize="12"
                fontWeight="600"
                fontFamily="Inter, system-ui, sans-serif"
              >
                Chen [REDACTED] · Legal Rep &amp; Majority UBO
              </text>

              {/* Connecting Lines */}
              <path d="M210 54 L132 104" stroke="#F87171" strokeWidth="2" fill="none" />
              <path d="M330 54 L408 104" stroke="#34D399" strokeWidth="2" fill="none" />

              {/* Equity Badges */}
              <rect
                x="116"
                y="68"
                width="74"
                height="20"
                rx="4"
                fill="#450A0A"
                stroke="#F87171"
                strokeWidth="1"
              />
              <text
                x="153"
                y="82"
                textAnchor="middle"
                fill="#FCA5A5"
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-monospace, monospace"
              >
                70% Stake
              </text>

              <rect
                x="350"
                y="68"
                width="74"
                height="20"
                rx="4"
                fill="#064E3B"
                stroke="#34D399"
                strokeWidth="1"
              />
              <text
                x="387"
                y="82"
                textAnchor="middle"
                fill="#6EE7B7"
                fontSize="10"
                fontWeight="700"
                fontFamily="ui-monospace, monospace"
              >
                65% Stake
              </text>

              {/* Left Card: Ningbo Exporter */}
              <rect
                x="8"
                y="106"
                width="248"
                height="122"
                rx="8"
                fill="#1C1917"
                stroke="#F59E0B"
                strokeWidth="1.5"
              />
              <text
                x="22"
                y="126"
                fill="#FBBF24"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="ui-monospace, monospace"
              >
                QUOTED ON PI · EXPORT SUBSIDIARY
              </text>
              <text
                x="22"
                y="144"
                fill="#FAFAFA"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="Inter, system-ui, sans-serif"
              >
                Ningbo [REDACTED] Imp &amp; Exp
              </text>
              <text x="22" y="164" fill="#D4D4D4" fontSize="10" fontFamily="Inter, sans-serif">
                • Est. 2021 · 0 RMB Paid-In · 4 Staff
              </text>
              <text x="22" y="180" fill="#D4D4D4" fontSize="10" fontFamily="Inter, sans-serif">
                • Commercial office · Trading scope only
              </text>
              <text x="22" y="196" fill="#D4D4D4" fontSize="10" fontFamily="Inter, sans-serif">
                • Onshore USD corporate bank matches PI
              </text>
              <text
                x="22"
                y="215"
                fill="#FCA5A5"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                ⚠ Require parent factory co-confirmation
              </text>

              {/* Right Card: Yongkang Factory */}
              <rect
                x="284"
                y="106"
                width="248"
                height="122"
                rx="8"
                fill="#052E16"
                stroke="#34D399"
                strokeWidth="1.6"
              />
              <text
                x="298"
                y="126"
                fill="#6EE7B7"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="ui-monospace, monospace"
              >
                DISCOVERED · REAL PARENT PLANT
              </text>
              <text
                x="298"
                y="144"
                fill="#FAFAFA"
                fontSize="11.5"
                fontWeight="700"
                fontFamily="Inter, system-ui, sans-serif"
              >
                Yongkang [REDACTED] Metal Co.
              </text>
              <text x="298" y="164" fill="#D1FAE5" fontSize="10" fontFamily="Inter, sans-serif">
                • Est. 2016 · 3.2M RMB Paid-In · 84 Staff
              </text>
              <text x="298" y="180" fill="#D1FAE5" fontSize="10" fontFamily="Inter, sans-serif">
                • Industrial park workshop · Mfg. scope
              </text>
              <text x="298" y="196" fill="#D1FAE5" fontSize="10" fontFamily="Inter, sans-serif">
                • 17 Patents · Valid ISO 9001 &amp; BSCI
              </text>
              <text
                x="298"
                y="215"
                fill="#7BF1A8"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="Inter, sans-serif"
              >
                ✓ Legitimate export arm of real plant
              </text>
            </svg>

            <p className="text-[11px] text-secondary-foreground leading-relaxed border-t border-border pt-2.5">
              <strong className="text-foreground">Why this matters:</strong> Basic English checks
              either miss the 0-capital shell risk or wrongly kill a legitimate factory deal.
              Shareholder penetration tells you the truth—and gives you exact red-chop contract
              leverage before you wire.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
