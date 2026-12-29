'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { DotworkMotion } from '@/registry/dotwork/lib/dotwork-motion';

const Switch = createContext({ paused: false, toggle: () => {} });

export function PauseButton() {
  const { paused, toggle } = useContext(Switch);
  return (
    <button
      onClick={toggle}
      data-sound={paused ? 'on' : 'off'}
      className="link h-10 motion-reduce:hidden"
    >
      {paused ? 'Play' : 'Pause'}
    </button>
  );
}

export function MotionSwitch({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  return (
    <Switch.Provider value={{ paused, toggle: () => setPaused(!paused) }}>
      <DotworkMotion paused={paused}>{children}</DotworkMotion>
    </Switch.Provider>
  );
}
