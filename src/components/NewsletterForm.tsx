import React, { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { trackEvent } from '../utils/analytics';
import { useI18n } from '../i18n/I18nContext';

interface NewsletterFormProps {
  source: string;
  placeholder?: string;
  buttonText?: string;
  successText?: string;
  compact?: boolean;
  accent?: 'emerald' | 'indigo' | 'amber';
}

export const NewsletterForm: React.FC<NewsletterFormProps> = ({
  source,
  placeholder = 'founder@yourstore.com',
  buttonText = 'Send Me Skills',
  successText = "You're in! Check your inbox shortly.",
  compact = false,
  accent = 'emerald',
}) => {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const accentBtn =
    accent === 'indigo'
      ? 'hover:bg-indigo-600 focus:ring-indigo-500'
      : accent === 'amber'
      ? 'hover:bg-amber-600 focus:ring-amber-500'
      : 'hover:bg-emerald-600 focus:ring-emerald-500';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !cleaned.includes('@')) {
      setError(t.newsletter.invalidEmail);
      return;
    }

    setError('');
    setLoading(true);
    try {
      if (SITE_CONFIG.newsletterEndpoint) {
        const res = await fetch(SITE_CONFIG.newsletterEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email: cleaned, source }),
        });
        if (!res.ok) throw new Error('Subscription failed');
      }
      trackEvent('newsletter_subscribe', { source });
      setSubmitted(true);
      setEmail('');
    } catch {
      setError(t.newsletter.networkError);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm shrink-0">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>{successText}</span>
      </div>
    );
  }

  return (
    <div className={compact ? 'w-full md:w-auto shrink-0' : 'w-full max-w-md mx-auto'}>
      <form
        onSubmit={handleSubmit}
        className={`flex ${compact ? 'w-full md:w-auto gap-2' : 'flex-col sm:flex-row gap-3'}`}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          disabled={loading}
          className={`${
            compact ? 'flex-1 md:w-56 px-3.5 py-2.5' : 'flex-1 px-4 py-3'
          } rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-60`}
        />
        <button
          type="submit"
          disabled={loading}
          className={`${
            compact ? 'px-4 py-2.5' : 'px-6 py-3'
          } rounded-xl bg-slate-900 ${accentBtn} text-white font-semibold text-sm inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 shrink-0`}
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {buttonText}
        </button>
      </form>
      {error && <p className="text-xs text-rose-600 mt-1.5 text-left">{error}</p>}
    </div>
  );
};
