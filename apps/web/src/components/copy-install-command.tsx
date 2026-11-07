'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const installCommand = 'npm install atlasbase-js';

export function CopyInstallCommand() {
  const [copied, setCopied] = useState(false);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(installCommand);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      className="install-command"
      onClick={copyCommand}
      aria-label={copied ? 'Install command copied' : 'Copy install command'}
    >
      <span className="install-prompt" aria-hidden="true">$</span>
      <code>{installCommand}</code>
      <span className="install-copy-icon" aria-hidden="true">
        {copied ? <Check size={15} /> : <Copy size={15} />}
      </span>
      <span className="sr-only" aria-live="polite">{copied ? 'Copied' : ''}</span>
    </button>
  );
}
