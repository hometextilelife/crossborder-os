import React, { useState } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  FlaskConical,
  Mail,
  Megaphone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { trackEvent } from '../utils/analytics';
import type { RoutePath } from '../components/Navbar';

interface AboutPageProps {
  navigate: (path: RoutePath) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ navigate }) => {
  const [submitType, setSubmitType] = useState<'tool' | 'sponsor'>('tool');
  const [toolName, setToolName] = useState('');
  const [toolUrl, setToolUrl] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const methodology = [
    {
      title: '1. Real Workflow Verification Only',
      desc: 'Every blueprint and tool listed in CrossBorderOS must solve a concrete cross-border ecommerce bottleneck (product validation, review mining, localization, multi-account hygiene, or FX margin protection).',
    },
    {
      title: '2. Transparent Unit Economics',
      desc: 'We benchmark every SaaS tool on real monthly costs at 50, 200, and 1,000+ products/month—not promotional entry tiers alone. When a $4.99 VPS beats a $99/mo cloud tier, we state it openly.',
    },
    {
      title: '3. Free Assets First, Affiliate Support Second',
      desc: 'Our core n8n JSONs, Make.com blueprints, SKILL.md playbooks, CSV templates, and calculators remain free to use without paywalls. Partner affiliate links fund ongoing updates.',
    },
    {
      title: '4. Multi-Market Compliance & Safety',
      desc: 'We prioritize human-in-the-loop approvals for customer replies and clean residential proxy isolation for multi-region brand teams to protect store health.',
    },
    {
      title: '5. Continuous Pricing & API Audits',
      desc: 'SaaS APIs and fee structures shift frequently. Every comparison table and JSON blueprint is reviewed quarterly to keep endpoints and pricing accurate.',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!toolName.trim() || !contactEmail.trim()) return;
    if (SITE_CONFIG.newsletterEndpoint) {
      try {
        await fetch(SITE_CONFIG.newsletterEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            type: submitType,
            toolName,
            toolUrl,
            email: contactEmail,
            notes,
          }),
        });
      } catch {
        // graceful fallback
      }
    }
    trackEvent('tool_submit', { submit_type: submitType, tool_name: toolName.trim() });
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[CrossBorderOS ${submitType === 'sponsor' ? 'Sponsor Inquiry' : 'Tool Submission'}] ${toolName}`
  )}&body=${encodeURIComponent(
    `Type: ${submitType}\nTool/Brand: ${toolName}\nURL: ${toolUrl}\nContact: ${contactEmail}\nNotes: ${notes}`
  )}`;

  return (
    <div className="max-w-[1088px] mx-auto px-4 sm:px-6 py-12 space-y-14">
      {/* Hero / About Header */}
      <section className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary-foreground bg-card border border-border px-2.5 py-1 rounded-sm mb-4">
          <FlaskConical className="w-3.5 h-3.5 text-primary" />
          About CrossBorderOS · Independent Testing Methodology
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight mb-4">
          Built by Cross-Border Operators Who Were Tired of Bloated SaaS &amp; Fake AI Hype.
        </h1>
        <p className="text-base text-secondary-foreground leading-relaxed">
          CrossBorderOS is an independent resource hub dedicated to helping solo Shopify founders,
          TikTok Shop sellers, Amazon FBA brands, and global ecommerce agencies replace repetitive
          manual work with lean, modular <strong>AI Agent Skills</strong>,{' '}
          <strong>Notion &amp; ClickUp systems</strong>, and low-cost automation stacks.
        </p>
      </section>

      {/* 5-Pillar Methodology */}
      <section>
        <div className="flex items-center gap-2 mb-5">
          <BadgeCheck className="w-5 h-5 text-verified-gold" />
          <h2 className="text-xl font-semibold text-foreground">
            Our 5-Pillar Tool &amp; Blueprint Testing Methodology
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {methodology.map((item) => (
            <div key={item.title} className="dir-card p-5">
              <h3 className="text-sm font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-[13px] text-secondary-foreground leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Submit a Tool / Sponsor Advertising Slot (Direct B2B Revenue Channel) */}
      <section id="submit" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-primary">
            <Megaphone className="w-3.5 h-3.5" /> Submit a Tool or Sponsor
          </div>
          <h2 className="text-2xl font-semibold text-foreground tracking-tight">
            Reach High-Intent Global Ecommerce Founders &amp; AI Operators
          </h2>
          <p className="text-sm text-secondary-foreground leading-relaxed">
            Building an AI automation tool, scraping API, antidetect browser, fulfillment service,
            or cross-border fintech product? Submit your tool for editorial review or inquire about
            a Featured directory card placement.
          </p>

          <div className="dir-card p-4 space-y-2.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-secondary-foreground">Standard Directory Submission</span>
              <span className="font-semibold text-trend-green">Free (Editorial Review)</span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-2.5">
              <span className="text-secondary-foreground">Featured Homepage Card (Slot #3)</span>
              <span className="font-semibold text-foreground">Monthly Sponsorship</span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-2.5">
              <span className="text-secondary-foreground">Dedicated Comparison + Blueprint</span>
              <span className="font-semibold text-foreground">Partner Package</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1">
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-primary" />
              {SITE_CONFIG.contactEmail}
            </span>
            <button
              onClick={() => navigate('/disclosure')}
              className="inline-flex items-center gap-1 hover:text-foreground underline cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" /> FTC Policy
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 dir-card p-6">
          <div className="inline-flex p-1 rounded-md bg-background border border-border gap-1 mb-5">
            <button
              type="button"
              onClick={() => setSubmitType('tool')}
              className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
                submitType === 'tool'
                  ? 'bg-accent text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Submit a Tool
            </button>
            <button
              type="button"
              onClick={() => setSubmitType('sponsor')}
              className={`px-3 py-1.5 rounded text-xs font-medium cursor-pointer transition-colors ${
                submitType === 'sponsor'
                  ? 'bg-accent text-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sponsor / Featured Slot
            </button>
          </div>

          {submitted ? (
            <div className="rounded-lg bg-background border border-border p-6 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-trend-green mx-auto" />
              <div className="text-base font-semibold text-foreground">
                Submission Received — Thank You!
              </div>
              <p className="text-xs text-secondary-foreground max-w-md mx-auto">
                Our editorial team reviews every submitted tool &amp; sponsorship request within 48
                hours.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                <a
                  href={mailtoHref}
                  className="h-8 px-3.5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-xs font-medium inline-flex items-center gap-1.5 btn-primary-peach"
                >
                  <Mail className="w-3.5 h-3.5" />
                  Send Direct Copy via Email
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setToolName('');
                    setToolUrl('');
                    setNotes('');
                  }}
                  className="h-8 px-3 rounded-md border border-border bg-card hover:border-ring text-xs text-foreground cursor-pointer"
                >
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-secondary-foreground mb-1.5">
                    Tool / Brand Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={toolName}
                    onChange={(e) => setToolName(e.target.value)}
                    placeholder="e.g. Acme AI Scraper"
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-ring"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-secondary-foreground mb-1.5">
                    Website URL *
                  </label>
                  <input
                    type="url"
                    required
                    value={toolUrl}
                    onChange={(e) => setToolUrl(e.target.value)}
                    placeholder="https://yourtool.com"
                    className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-ring"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-secondary-foreground mb-1.5">
                  Work Email *
                </label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="founder@yourtool.com"
                  className="w-full h-9 px-3 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-ring"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-secondary-foreground mb-1.5">
                  {submitType === 'tool'
                    ? 'How does it help global ecommerce sellers? (Include affiliate program link if available)'
                    : 'Preferred placement (Featured Card / Newsletter / Blueprint Partner) & target month'}
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share pricing, key differentiator, or sponsorship goals..."
                  className="w-full p-3 rounded-md border border-border bg-background text-sm text-foreground focus:outline-none focus:border-ring"
                />
              </div>

              <button
                type="submit"
                className="h-9 px-5 rounded-md bg-primary hover:opacity-90 text-primary-foreground text-sm font-medium inline-flex items-center gap-2 transition-opacity cursor-pointer btn-primary-peach"
              >
                <Send className="w-3.5 h-3.5" />
                {submitType === 'tool' ? 'Submit Tool for Review' : 'Request Sponsor Media Kit'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
