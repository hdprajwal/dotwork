'use client';

import { useState } from 'react';

export function Copy({ text, label }: { text: string; label: string }) {
  const [state, setState] = useState('Copy');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('Copied');
    } catch {
      setState('Copy failed');
    }
    setTimeout(() => setState('Copy'), 2000);
  };
  return (
    <button
      onClick={copy}
      data-sound="copy"
      aria-label={`Copy ${label}`}
      className="link h-10 shrink-0"
    >
      <span aria-live="polite">{state}</span>
    </button>
  );
}
