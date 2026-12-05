import React from 'react';
import { ArrowLeft, ArrowRight, Building2, MapPin, ShieldCheck } from 'lucide-react';
import {
  getClusterBySlug,
  getSuppliersInCluster,
  MARKET_SHORT,
} from '../data/suppliers';
import type { RoutePath } from '../components/Navbar';

interface ClusterDetailPageProps {
  slug: string;
  navigate: (path: RoutePath) => void;
  onVerifySupplier: (supplierName: string) => void;
}

export const ClusterDetailPage: React.FC<ClusterDetailPageProps> = ({
  slug,
  navigate,
  onVerifySupplier,
}) => {
  const cluster = getClusterBySlug(slug);
  const suppliers = getSuppliersInCluster(slug);

  if (!cluster || suppliers.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-foreground">Industrial Cluster Not Found</h1>
        <button
          onClick={() => navigate('/suppliers')}
          className="mt-6 h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-medium btn-primary-peach cursor-pointer"
        >
          Back to Public Supplier Directory
        </button>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground">
      <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-10">
        <nav className="mb-6 text-xs text-muted-foreground">
          <a
            href="/suppliers"
            onClick={(e) => {
              e.preventDefault();
              navigate('/suppliers');
            }}
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Public Supplier Directory
          </a>
        </nav>

        <header className="rounded-xl border border-border bg-card p-6 sm:p-8">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-accent border border-border text-xs text-secondary-foreground">
            <MapPin className="w-3.5 h-3.5 text-primary" />
            <span>
              {cluster.city}, {cluster.province}, China
            </span>
          </div>
          <h1 className="mt-3 text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
            {cluster.name}
          </h1>
          {cluster.context && (
            <p className="mt-3 text-sm text-secondary-foreground leading-relaxed max-w-3xl">
              {cluster.context}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs">
            <span className="text-muted-foreground">
              Publicly Indexed Entities:{' '}
              <strong className="text-foreground font-mono">{cluster.count}</strong>
            </span>
            <span className="text-muted-foreground">
              US + Brazil Multi-Market:{' '}
              <strong className="text-trend-green font-mono">{cluster.crossMarketCount}</strong>
            </span>
            <button
              onClick={() => onVerifySupplier(`${cluster.city} Backup Factory Search`)}
              className="inline-flex items-center gap-1.5 text-primary hover:underline font-medium cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Order Registry Intelligence Pack for {cluster.city} ($299 USD) →
            </button>
          </div>
        </header>

        <section className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {suppliers.map((s) => (
            <a
              key={s.slug}
              href={`/suppliers/${s.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/suppliers/${s.slug}` as RoutePath);
              }}
              className="group rounded-xl border border-border bg-card hover:border-ring p-5 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex flex-wrap gap-1.5">
                  {s.target_markets.map((m) => (
                    <span
                      key={m}
                      className="px-2 py-0.5 rounded-sm bg-accent border border-border text-[11px] text-foreground"
                    >
                      {MARKET_SHORT[m] || m}
                    </span>
                  ))}
                  {s.cross_market_score >= 2 && (
                    <span className="px-2 py-0.5 rounded-sm bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-semibold text-trend-green">
                      Dual-Market
                    </span>
                  )}
                </div>
                <h2 className="mt-3 text-sm sm:text-base font-semibold text-foreground group-hover:text-primary transition-colors">
                  {s.canonical_name_en}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                  {s.primary_categories.slice(0, 3).join(' · ')}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border/70 flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  {s.source_record_count} official record(s)
                </span>
                <span className="inline-flex items-center gap-1 font-medium text-foreground group-hover:text-primary">
                  Inspect
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </section>
      </div>
    </div>
  );
};
