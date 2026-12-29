'use client';

import {
  clamp,
  list,
  paint,
  round,
  type DotColor,
} from '@/registry/dotwork/lib/dotwork';
import {
  Moving,
  type MotionProps,
} from '@/registry/dotwork/lib/dotwork-motion';

export interface BreathProps extends MotionProps {
  /** Seconds breathing in. */
  rise?: number;
  /** Seconds holding. */
  hold?: number;
  /** Seconds breathing out. */
  fall?: number;
  cols?: number;
  rows?: number;
  gap?: number;
  color?: DotColor;
}

const ease = (n: number) => n * n * (3 - 2 * n);

export function Breath({
  rise = 4,
  hold = 7,
  fall = 8,
  cols = 17,
  rows = 9,
  gap = 12,
  color = 'teal',
  ...props
}: BreathProps) {
  const midX = Math.max(1, cols - 1) / 2;
  const midY = Math.max(1, rows - 1) / 2;
  return (
    <Moving
      width={cols * gap}
      height={rows * gap}
      frame={(t) => {
        const s = t % (rise + hold + fall);
        const full =
          s < rise
            ? s / rise
            : s < rise + hold
              ? 1
              : 1 - (s - rise - hold) / fall;
        return list(cols * rows, (i) => {
          const x = i % cols;
          const y = Math.floor(i / cols);
          const far =
            Math.hypot((x - midX) / midX, (y - midY) / midY) / Math.SQRT2;
          const size = ease(clamp(full * 2 - far));
          return {
            cx: (x + 0.5) * gap,
            cy: (y + 0.5) * gap,
            r: round((gap / 17) * (1 + (6 - 4 * far) * size)),
            fill: paint(color),
          };
        });
      }}
      {...props}
    />
  );
}
