'use client';

import {
  list,
  paint,
  round,
  type DotColor,
} from '@/registry/dotwork/lib/dotwork';
import {
  Moving,
  type MotionProps,
} from '@/registry/dotwork/lib/dotwork-motion';

export interface PulseProps extends MotionProps {
  /** Beats a minute. */
  perMinute: number;
  count?: number;
  color?: DotColor;
}

export function Pulse({
  perMinute,
  count = 7,
  color = 'pink',
  ...props
}: PulseProps) {
  return (
    <Moving
      width={count * 12}
      height={12}
      frame={(t) => {
        const r = round(1.5 + 3 * Math.exp(-6 * (((t * perMinute) / 60) % 1)));
        return list(count, (i) => ({
          cx: i * 12 + 6,
          cy: 6,
          r,
          fill: paint(color),
        }));
      }}
      {...props}
    />
  );
}
