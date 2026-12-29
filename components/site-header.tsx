'use client';

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { REPO } from '@/lib/site';
import { SoundButton } from './sound';

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <header className="bg-background sticky top-0 z-10">
      <div className="mx-auto flex h-16 max-w-[960px] items-center gap-2.5 px-4 sm:px-6">
        <Link href="/" className="leading-10">
          Dotwork
        </Link>
        <span aria-hidden className="h-px flex-1 bg-current" />
        <a href={`https://github.com/${REPO}`} className="leading-10">
          GitHub
        </a>
        <SoundButton />
        <button
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          aria-label="Switch theme"
          data-sound="theme"
          className="-mr-2.5 grid size-10 place-items-center"
        >
          <svg width="18" height="18" aria-hidden>
            <circle
              cx="9"
              cy="9"
              r="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path d="M9 1a8 8 0 0 1 0 16z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  );
}
