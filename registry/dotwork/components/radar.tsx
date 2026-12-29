'use client';

import {
  TAU,
  list,
  paint,
  round,
  type DotColor,
} from '@/registry/dotwork/lib/dotwork';
import {
  Moving,
  type MotionProps,
} from '@/registry/dotwork/lib/dotwork-motion';

export interface RadarProps extends MotionProps {
  /** Seconds for one turn. */
  seconds?: number;
  size?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Radar({
  seconds = 5,
  size = 128,
  color = 'ink',
  accent = 'green',
  ...props
}: RadarProps) {
  const c = size / 2;
  const dots = [0.32, 0.64, 0.96].flatMap((part) => {
    const r = part * c;
    const count = Math.round(r * 1.05);
    return list(count, (i) => ({ r, angle: (i / count) * TAU }));
  });
  return (
    <Moving
      width={size}
      height={size}
      frame={(t) => {
        const turn = ((t / seconds) % 1) * TAU;
        return [
          ...dots.map(({ r, angle }) => {
            const behind = (turn - angle + TAU) % TAU;
            return {
              cx: round(c + Math.sin(angle) * r),
              cy: round(c - Math.cos(angle) * r),
              r: round(0.9 + 1.5 * Math.max(0, 1 - behind / 1.6)),
              fill: paint(color),
            };
          }),
          {
            d: `M${c} ${c}L${round(c + Math.sin(turn) * c * 0.98)} ${round(c - Math.cos(turn) * c * 0.98)}`,
            stroke: paint(accent),
            strokeWidth: 1.5,
          },
          { cx: c, cy: c, r: 3, fill: paint(accent) },
        ];
      }}
      {...props}
    />
  );
}
