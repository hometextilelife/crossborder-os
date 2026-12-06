import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Building2,
  ClipboardCheck,
  Info,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { GUIDES } from '../data/guides';
import { PUBLIC_SUPPLIERS } from '../data/suppliers';
import { SITE_METRICS } from '../config/metrics';
import type { RoutePath } from './Navbar';

interface CommandSearchProps {
  open: boolean;
  onClose: () => void;
  navigate: (path: RoutePath) => void;
  onVerifySupplier?: (supplierName: string) => void;
}

const DUE_DILIGENCE_GUIDE_SLUGS = new Set([
  'verify-chinese-supplier-before-wiring-deposit',
  'alibaba-verified-supplier-limits-due-diligence',
  'five-china-supplier-red-flags-before-deposit',
  'verify-hong-kong-bank-account-china-proforma-invoice',
  'china-trading-company-vs-factory-how-to-tell',
  'verify-shenzhen-electronics-medical-oem-factory',
  'china-checkup-importyeti-vs-sinodossier',
  'spot-fake-chinese-ce-fda-fcc-test-report',
]);

export const CommandSearch: React.FC<CommandSearchProps> = ({
  open,
  onClose,
  navigate,
  onVerifySupplier,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const dueDiligenceGuides = useMemo(
    () => GUIDES.filter((g) => DUE_DILIGENCE_GUIDE_SLUGS.has(g.slug)),
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matchedSuppliers = q
      ? PUBLIC_SUPPLIERS.filter(
          (s) =>
            s.canonical_name_en.toLowerCase().includes(q) ||
            (s.city && s.city.toLowerCase().includes(q)) ||
            (s.province && s.province.toLowerCase().includes(q)) ||
            s.core_vertical.toLowerCase().includes(q) ||
            s.aliases.some((a) => a.toLowerCase().includes(q))
        ).slice(0, 6)
      : PUBLIC_SUPPLIERS.slice(0, 4);

    const matchedGuides = dueDiligenceGuides.filter(
      (g) => !q || g.headline.toLowerCase().includes(q) || g.subheadline.toLowerCase().includes(q)
    );

    return { matchedSuppliers, matchedGuides };
  }, [query, dueDiligenceGuides]);

  if (!open) return null;

  const goInternal = (path: RoutePath) => {
    navigate(path);
    onClose();
  };

  const triggerVerify = (name: string) => {
    onClose();
    if (onVerifySupplier) {
      onVerifySupplier(name);
    } else {
      navigate('/supplier-verification');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xs flex items-start justify-center pt-[10vh] px-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-xl bg-popover border border-border overflow-hidden shadow-2xl">
        {/* Search Input Header */}
        <div className="flex items-center gap-2.5 px-4 h-12 border-b border-border">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${SITE_METRICS.publishedProfilesFormatted} public profiles, FDA/EUDAMED reg IDs, city (Shenzhen, Ningbo) or guide...`}
            className="flex-1 bg-transparent border-none text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1 rounded text-muted-foreground hover:text-foreground cursor-pointer"
            aria-label="Close Search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Results */}
        <div className="max-h-[65vh] overflow-y-auto p-2.5 space-y-4">
          {!query && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Quick Actions
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                <button
                  onClick={() => goInternal('/tools/cert-check')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-ring text-left cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-primary mb-1" />
                  <div className="text-xs font-medium text-foreground">Free Cert Check</div>
                </button>
                <button
                  onClick={() => goInternal('/supplier-verification')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-trend-green mb-1" />
                  <div className="text-xs font-medium text-foreground">Audit ($99 / $299)</div>
                </button>
                <button
                  onClick={() => goInternal('/suppliers')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <Building2 className="w-3.5 h-3.5 text-info mb-1" />
                  <div className="text-xs font-medium text-foreground">{SITE_METRICS.publishedProfilesFormatted} Public Profiles</div>
                </button>
                <button
                  onClick={() => goInternal('/tools/supplier-risk-check')}
                  className="p-2.5 rounded-md bg-card hover:bg-accent border border-border text-left cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-muted-foreground mb-1" />
                  <div className="text-xs font-medium text-foreground">60s Risk Check</div>
                </button>
              </div>
            </div>
          )}

          {/* Public Suppliers */}
          {results.matchedSuppliers.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {query ? `Matching Public Exporters (${results.matchedSuppliers.length})` : 'Sample Public Exporters (US/EU/BR Registries)'}
              </div>
              <div className="space-y-0.5">
                {results.matchedSuppliers.map((s) => (
                  <button
                    key={s.slug}
                    onClick={() => goInternal(`/suppliers/${s.slug}` as RoutePath)}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-foreground truncate">
                        {s.canonical_name_en}
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate">
                        {s.city ? `${s.city}, China` : 'China'} · {s.target_markets.join(' / ')} ·{' '}
                        {s.compliance_badges.map((b) => b.body).slice(0, 2).join(', ')}
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-primary shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Due-Diligence Guides */}
          {results.matchedGuides.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Pre-Wire Due-Diligence Guides
              </div>
              <div className="space-y-0.5">
                {results.matchedGuides.map((g) => (
                  <button
                    key={g.slug}
                    onClick={() => goInternal(g.route)}
                    className="w-full px-2.5 py-2 rounded-md hover:bg-accent text-left flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <BookOpen className="w-3.5 h-3.5 text-info shrink-0" />
                      <span className="text-xs font-medium text-foreground truncate">
                        {g.headline}
                      </span>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Unmatched Supplier -> Standardized Report / Pre-Order Check */}
          {query.trim() && results.matchedSuppliers.length === 0 && (
            <div className="p-4 rounded-lg bg-card border border-ring/60 space-y-2.5">
              <div className="text-xs font-semibold text-foreground">
                No US/EU/BR public registry filing found for &ldquo;{query.trim()}&rdquo;
              </div>
              <p className="text-[11px] text-secondary-foreground leading-relaxed">
                Most Chinese OEM factories only appear in domestic Chinese SAMR/GSXT corporate
                registries. Order a standardized PDF verification report (100% refund if
                untraceable) or run an optional pre-order traceability check.
              </p>
              <button
                onClick={() => triggerVerify(query.trim())}
                className="h-8 px-3.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer btn-primary-peach"
              >
                Verify &ldquo;{query.trim()}&rdquo; ($99 / $299)
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2 border-t border-border bg-card flex items-center justify-between text-[11px] text-muted-foreground">
          <span>Press ⌘K / Ctrl+K anytime to lookup a supplier</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
};
