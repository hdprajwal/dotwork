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

export interface HoleProps extends MotionProps {
  cols?: number;
  rows?: number;
  gap?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Hole({
  cols = 18,
  rows = 10,
  gap = 12,
  color = 'ink',
  accent = 'pink',
  className = 'overflow-visible',
  ...props
}: HoleProps) {
  const width = cols * gap;
  const height = rows * gap;
  return (
    <Moving
      width={width}
      height={height}
      className={className}
      frame={(_, at) => {
        const px = at[0] * width;
        const py = at[1] * height;
        return [
          ...list(cols * rows, (i) => {
            const dx = ((i % cols) + 0.5) * gap - px;
            const dy = (Math.floor(i / cols) + 0.5) * gap - py;
            const far = Math.hypot(dx, dy) || 0.01;
            const out = Math.sqrt(far * far + 500 * Math.exp(-far / 30)) / far;
            return {
              cx: round(px + dx * out),
              cy: round(py + dy * out),
              r: 1.5,
              fill: paint(color),
            };
          }),
          {
            cx: round(px),
            cy: round(py),
            r: 3,
            fill: 'none',
            stroke: paint(accent),
            strokeWidth: 1.25,
          },
        ];
      }}
      {...props}
    />
  );
}
