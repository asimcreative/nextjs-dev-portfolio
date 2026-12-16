'use client';

import { useEffect, useState } from 'react';
import { Icon } from './Icon';

/** Copies the email address, for visitors without a mail app set up. */
export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(id);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      window.prompt('Copy this email address:', email);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-xl border border-line-strong bg-surface px-6 py-3.5 font-semibold transition hover:border-accent"
    >
      <Icon name={copied ? 'check' : 'copy'} className="size-5" />
      <span aria-live="polite">{copied ? 'Copied!' : 'Copy email'}</span>
    </button>
  );
}
