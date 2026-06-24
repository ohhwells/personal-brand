'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import './NewsletterForm.styles.css';

interface NewsletterFormProps {
  placeholder?: string;
  ctaLabel?: string;
  /** inline = field + button in a row; stacked = full-width button below field. */
  variant?: 'inline' | 'stacked';
  theme?: 'light' | 'dark' | 'warm';
  className?: string;
}

/**
 * Email capture form. No backend wired — on submit it validates and shows an
 * inline success state. Swap `handleSubmit` for your provider (ConvertKit,
 * Beehiiv, Mailchimp, a route handler, etc.).
 */
export function NewsletterForm({
  placeholder = 'Email address',
  ctaLabel = 'Subscribe',
  variant = 'inline',
  theme = 'light',
  className,
}: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className={cn('newsletter-form__success', theme === 'dark' && 'is-dark', className)}>
        You&rsquo;re in — check your inbox to confirm.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn('newsletter-form', `newsletter-form--${variant}`, (theme === 'dark' || theme === 'warm') && 'is-dark', className)}
    >
      <input
        type="email"
        name="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        aria-label="Email address"
        className="input newsletter-form__input"
      />
      <button
        type="submit"
        className={cn(
          'btn',
          theme === 'warm' ? 'btn--on-warm' : theme === 'dark' ? 'btn--on-dark' : 'btn--primary',
          variant === 'stacked' && 'btn--full',
        )}
      >
        {ctaLabel}
      </button>
    </form>
  );
}
