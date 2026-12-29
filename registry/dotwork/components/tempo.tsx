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

export interface TempoProps extends MotionProps {
  /** Beats a minute. */
  perMinute: number;
  width?: number;
  color?: DotColor;
  accent?: DotColor;
}

const SPEED = 45; // units a second
const HIT = 45; // where a beat lands

export function Tempo({
  perMinute,
  width = 216,
  color = 'ink',
  accent = 'pink',
  ...props
}: TempoProps) {
  const gap = (SPEED * 60) / perMinute;
  return (
    <Moving
      width={width}
      height={14}
      frame={(t) =>
        list(Math.ceil(width / gap) + 2, (i) => {
          const x = (HIT % gap) - ((t * SPEED) % gap) + (i - 1) * gap;
          const on = x <= HIT && HIT - x < 6;
          return {
            d: `M${round(x)} 14V${on ? 1 : 7}`,
            stroke: paint(on ? accent : color),
            strokeWidth: on ? 2 : 1,
          };
        })
      }
      {...props}
    />
  );
}
