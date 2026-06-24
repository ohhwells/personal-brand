'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/Input';

interface ContactFormProps {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
}

/**
 * Contact form. No backend wired — on submit it shows a success state. Replace
 * `handleSubmit` with a route handler, a form service, or a mailto action.
 */
export function ContactForm(props: ContactFormProps) {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="contact__sent" role="status">
        <p className="contact__sent-title">Message sent.</p>
        <p className="contact__sent-text">
          Thanks for reaching out — I&rsquo;ll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <form
      className="contact__form"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <Input name="name" label={props.nameLabel} placeholder={props.namePlaceholder} required />
      <Input
        name="email"
        type="email"
        label={props.emailLabel}
        placeholder={props.emailPlaceholder}
        required
      />
      <Input
        name="message"
        type="textarea"
        label={props.messageLabel}
        placeholder={props.messagePlaceholder}
        required
      />
      <button type="submit" className="btn btn--primary btn--full contact__submit">
        {props.submitLabel}
      </button>
    </form>
  );
}
