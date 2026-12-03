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
  placeholder = 'Enter your email',
  buttonText = 'Subscribe',
  successText = "You're subscribed! Check your inbox.",
  compact = false,
}) => {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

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
          body: JSON.stringify({ type: 'newsletter', email: cleaned, source }),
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
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-card border border-border text-success-text font-medium text-sm shrink-0">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>{successText}</span>
      </div>
    );
  }

  return (
    <div className={compact ? 'w-full md:w-auto shrink-0' : 'w-full max-w-md mx-auto'}>
      <form
        onSubmit={handleSubmit}
        className={`flex ${compact ? 'w-full md:w-auto gap-2' : 'flex-col sm:flex-row gap-2'}`}
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          disabled={loading}
          className={`${
            compact ? 'flex-1 md:w-56 h-9 px-3' : 'flex-1 h-10 px-3.5'
          } rounded-md border border-border bg-card text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-ring disabled:opacity-60`}
        />
        <button
          type="submit"
          disabled={loading}
          className={`${
            compact ? 'h-9 px-4' : 'h-10 px-5'
          } rounded-md bg-primary hover:opacity-90 text-primary-foreground font-medium text-sm inline-flex items-center justify-center gap-1.5 transition-opacity cursor-pointer disabled:opacity-60 shrink-0 btn-primary-peach`}
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {buttonText}
        </button>
      </form>
      {error && <p className="text-xs text-rose-400 mt-1.5 text-left">{error}</p>}
    </div>
  );
};
