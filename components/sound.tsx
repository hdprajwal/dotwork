'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { SOUNDS, type SoundName } from '@/lib/sounds';

const KEY = 'sound';
const CHANGE = 'soundchange';

const soundOn = () => {
  try {
    return localStorage.getItem(KEY) !== 'off';
  } catch {
    return true;
  }
};
const listen = (update: () => void) => {
  addEventListener(CHANGE, update);
  addEventListener('storage', update);
  return () => {
    removeEventListener(CHANGE, update);
    removeEventListener('storage', update);
  };
};
const useSound = () => useSyncExternalStore(listen, soundOn, () => true);

const CONTROL = 'a, button';

function soundOf(control: Element): SoundName {
  const named = control.getAttribute('data-sound');
  // Like a light switch: on for light, off for dark
  if (named === 'theme')
    return document.documentElement.classList.contains('dark') ? 'on' : 'off';
  if (named) return named as SoundName;
  const href = control.getAttribute('href');
  if (href?.startsWith('#')) return 'select';
  return href?.startsWith('/') ? 'navigate' : 'tap';
}

/**
 * Plays a sound when a link or button is clicked, and only then. A control can name its own
 * sound with data-sound.
 */
export function Sound() {
  const on = useSound();

  useEffect(() => {
    if (!on) return;
    const stop = new AbortController();
    const { signal } = stop;
    addEventListener(
      'click',
      (event) => {
        const control = (event.target as Element).closest?.(CONTROL);
        if (control) SOUNDS[soundOf(control)].play();
      },
      { signal, capture: true }
    );
    return () => stop.abort();
  }, [on]);

  return null;
}

export function SoundButton() {
  const on = useSound();
  const toggle = () => {
    try {
      localStorage.setItem(KEY, on ? 'off' : 'on');
    } catch {}
    dispatchEvent(new Event(CHANGE));
    if (!on) SOUNDS.on.play();
  };
  return (
    <button
      onClick={toggle}
      aria-label="Sound"
      aria-pressed={on}
      data-sound="off"
      className="-mr-2.5 grid size-10 place-items-center"
    >
      <svg
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden
      >
        <path
          d={
            on
              ? 'M2 7v4M5.5 4v10M9 1.500v15M12.500 5v8M16 7.500v3'
              : 'M2 9h.01M5.500 9h.01M9 9h.01M12.500 9h.01M16 9h.01'
          }
        />
      </svg>
    </button>
  );
}
