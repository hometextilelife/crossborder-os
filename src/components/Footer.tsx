import React from 'react';
import { Clock, Lock, Mail, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SITE_METRICS } from '../config/metrics';
import { OPERATOR_IDENTITY } from '../config/identity';
import { CREEM_CONFIG } from '../config/checkout';
import { BrandLogo } from './BrandLogo';
import type { RoutePath } from './Navbar';

interface FooterProps {
  currentPath: RoutePath;
  navigate: (path: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ navigate }) => {
  const handleLinkClick = (path: RoutePath) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="bg-background text-muted-foreground border-t border-border mt-20">
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 pt-12 pb-10">
        {/* 第一层：顶部品牌说明 + 独立值守台信息条 */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-8 border-b border-border">
          <div className="space-y-2.5 max-w-xl">
            <div>
              <BrandLogo iconSize={22} textClassName="text-base" />
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-1">
                Independent China Supply Chain &amp; Compliance Intelligence
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-secondary-foreground">
              100% buyer-funded China certificate verification (CNAS / FDA / FCC / CE), parent-plant
              ownership penetration, Hong Kong PI beneficiary checks, and 3-year Chinese judicial
              screening for Amazon FBA sellers, DTC brands, and SMB importers.
            </p>
          </div>

          <div className="lg:min-w-[420px] shrink-0 rounded-md bg-card/60 border border-border px-4 py-3.5 space-y-2 text-xs text-secondary-foreground">
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>
                Customer Support:{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="text-foreground hover:text-primary font-mono"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-trend-green shrink-0" />
              <span className="lg:whitespace-nowrap">
                Delivery: 24/7 Instant Automated Software &amp; PDF Report Export
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-info shrink-0" />
              <span className="lg:whitespace-nowrap">
                Self-Service B2B Data Software · 30-Day Automatic Data Purge
              </span>
            </div>
          </div>
        </div>

        {/* 第二层：4 栏等宽均分导航区（5 / 6 / 6 / 6 视觉对称，避免单列过长与断行） */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 py-9 border-b border-border">
          {/* Col 1: Verification Services (5 items) */}
          <div>
            <h4 className="text-foreground font-semibold text-xs uppercase tracking-wider mb-3.5">
              Verification
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm leading-snug">
              <li>
                <a
                  href="/supplier-verification"
                  onClick={handleLinkClick('/supplier-verification')}
                  className="text-primary hover:underline font-medium transition-colors cursor-pointer"
                >
                  Digital Verification Reports
                </a>
              </li>
              <li>
                <a
                  href="/order-intake"
                  onClick={handleLinkClick('/order-intake')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Order Intake &amp; Fulfillment
                </a>
              </li>
              <li>
                <a
                  href="/services/china-certificate-verification"
                  onClick={handleLinkClick('/services/china-certificate-verification')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Certificate &amp; CNAS Report ($99)
                </a>
              </li>
              <li>
                <a
                  href="/services/hong-kong-company-verification"
                  onClick={handleLinkClick('/services/hong-kong-company-verification')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Hong Kong Company &amp; PI Check
                </a>
              </li>
              <li>
                <a
                  href="/services/pre-payment-due-diligence"
                  onClick={handleLinkClick('/services/pre-payment-due-diligence')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Supplier Registry Dossier ($299)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 2: Free Tools & Registries (6 items) */}
          <div>
            <h4 className="text-foreground font-semibold text-xs uppercase tracking-wider mb-3.5">
              Tools &amp; Registries
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm leading-snug">
              <li>
                <a
                  href="/tools/cert-check"
                  onClick={handleLinkClick('/tools/cert-check')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  CE / FDA / 510(k) Check ({SITE_METRICS.totalEntitiesFormatted})
                </a>
              </li>
              <li>
                <a
                  href="/suppliers"
                  onClick={handleLinkClick('/suppliers')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Public Exporter Directory ({SITE_METRICS.publishedProfilesFormatted})
                </a>
              </li>
              <li>
                <a
                  href="/tools/uscc-decoder"
                  onClick={handleLinkClick('/tools/uscc-decoder')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  18-Digit USCC License Decoder
                </a>
              </li>
              <li>
                <a
                  href="/tools/importyeti-check"
                  onClick={handleLinkClick('/tools/importyeti-check')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  ImportYeti / Alibaba Blind-Spot
                </a>
              </li>
              <li>
                <a
                  href="/labs"
                  onClick={handleLinkClick('/labs')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  CNAS Testing Lab Directory (24)
                </a>
              </li>
              <li>
                <a
                  href="/tools/supplier-risk-check"
                  onClick={handleLinkClick('/tools/supplier-risk-check')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Pre-Wire Risk Self-Check
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Research & Samples (6 items) */}
          <div>
            <h4 className="text-foreground font-semibold text-xs uppercase tracking-wider mb-3.5">
              Research &amp; Samples
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm leading-snug">
              <li>
                <a
                  href="/guides"
                  onClick={handleLinkClick('/guides')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Due-Diligence Guides &amp; Blog
                </a>
              </li>
              <li>
                <a
                  href="/recalls"
                  onClick={handleLinkClick('/recalls')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  U.S. CPSC China Recalls (300)
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={handleLinkClick('/about')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Methodology &amp; Charter
                </a>
              </li>
              <li>
                <a
                  href="/downloads/SinoDossier-Sample-Verification-Dossier-Redacted.pdf"
                  download
                  className="hover:text-foreground transition-colors"
                >
                  Redacted Sample (5p PDF)
                </a>
              </li>
              <li>
                <a
                  href="/downloads/SinoDossier-Sample-Medical-Device-OEM-Redacted.pdf"
                  download
                  className="hover:text-foreground transition-colors"
                >
                  Medical OEM Sample (3p PDF)
                </a>
              </li>
              <li>
                <a
                  href="/rss.xml"
                  className="hover:text-foreground transition-colors"
                >
                  Research RSS Feed
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Governance & Legal (6 items) */}
          <div>
            <h4 className="text-foreground font-semibold text-xs uppercase tracking-wider mb-3.5">
              Governance
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm leading-snug">
              <li>
                <a
                  href="/refund"
                  onClick={handleLinkClick('/refund')}
                  className="text-trend-green hover:underline font-medium transition-colors cursor-pointer"
                >
                  Delivery &amp; Refund SLA
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={handleLinkClick('/privacy')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Privacy &amp; NDA Policy
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={handleLinkClick('/terms')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href={CREEM_CONFIG.customerPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline font-medium transition-colors"
                >
                  {CREEM_CONFIG.customerPortalLabel}
                </a>
              </li>
              <li>
                <a
                  href={OPERATOR_IDENTITY.standardNdaPdfPath}
                  download
                  className="hover:text-foreground transition-colors"
                >
                  Standard Mutual NDA (PDF)
                </a>
              </li>
              <li>
                <a
                  href="/disclosure"
                  onClick={handleLinkClick('/disclosure')}
                  className="hover:text-foreground transition-colors cursor-pointer"
                >
                  Independence Charter
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 第三层：合规徽章与法定主体声明 */}
        <div className="pt-7 space-y-4 text-xs text-muted-foreground">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] text-secondary-foreground">
              <ShieldCheck className="w-3.5 h-3.5 text-trend-green shrink-0" />
              100% Buyer-Funded · Zero Factory Commissions
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] text-secondary-foreground">
              B2B Corporate Registries Only · Zero Personal Background Checks
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-card border border-border text-[11px] text-secondary-foreground">
              Automated Tax Receipt by {CREEM_CONFIG.merchantOfRecordName} (Merchant of Record)
            </span>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-3 pt-1">
            <p className="leading-relaxed max-w-3xl">
              © {new Date().getFullYear()} {OPERATOR_IDENTITY.legalEntityName} ·{' '}
              {OPERATOR_IDENTITY.registeredAddress}
              {OPERATOR_IDENTITY.registrationNumber
                ? ` · Reg #: ${OPERATOR_IDENTITY.registrationNumber}`
                : ''}
              . B2B commercial compliance PDF reports referencing public corporate registries only —
              not consumer background checks, people-search, lead lists, or legal counsel.
            </p>
            <p className="md:text-right shrink-0">
              Supplier record corrections:{' '}
              <a
                href={`mailto:${SITE_CONFIG.correctionEmail}`}
                className="text-foreground hover:text-primary underline font-mono"
              >
                {SITE_CONFIG.correctionEmail}
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
