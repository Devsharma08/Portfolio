import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyEmailButtonProps {
  email: string;
  className?: string;
}

export default function CopyEmailButton({ email, className = '' }: CopyEmailButtonProps) {
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyState('copied');
      window.setTimeout(() => setCopyState('idle'), 2000);
    } catch {
      setCopyState('error');
    }
  };

  return (
    <button
      type="button"
      className={`copy-email-button ${className}`.trim()}
      onClick={copyEmail}
      aria-label={copyState === 'copied' ? 'Email copied' : `Copy ${email} to clipboard`}
    >
      {copyState === 'copied' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
      <span>{copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy'}</span>
      <span className="sr-only" role="status" aria-live="polite">
        {copyState === 'copied' ? 'Email copied to clipboard.' : copyState === 'error' ? 'Unable to copy the email address. Use the email link instead.' : ''}
      </span>
    </button>
  );
}
