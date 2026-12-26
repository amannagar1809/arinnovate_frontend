'use client';

import { FormEvent, useState } from 'react';

type NewsletterFormProps = {
  className?: string;
  inputClassName?: string;
  buttonClassName?: string;
};

export default function NewsletterForm({
  className = '',
  inputClassName = '',
  buttonClassName = '',
}: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();

      if (!response.ok) {
        setStatus(result.error || 'Failed to subscribe.');
        return;
      }

      setEmail('');
      setStatus('Thank you for subscribing!');
    } catch {
      setStatus('Failed to subscribe. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="flex">
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          className={inputClassName}
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClassName}
        >
          {isSubmitting ? 'Subscribing...' : 'Subscribe'}
        </button>
      </div>
      {status && <p className="mt-2 text-xs text-gray-300" role="status">{status}</p>}
    </form>
  );
}
