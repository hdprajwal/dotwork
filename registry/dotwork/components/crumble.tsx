'use client';

import {
  clamp,
  paint,
  round,
  toMatrix,
  type DotColor,
} from '@/registry/dotwork/lib/dotwork';
import {
  Moving,
  type MotionProps,
} from '@/registry/dotwork/lib/dotwork-motion';

export interface CrumbleProps extends MotionProps {
  /** 0 to 9, colon, dot, dash and space. */
  text: string;
  width?: number;
  color?: DotColor;
  accent?: DotColor;
}

const ease = (n: number) => n * n * (3 - 2 * n);

/** Where each dot stands, and where it lands. The lowest fall first. */
function plan(text: string) {
  const { cols, cells } = toMatrix(text);
  const pile: number[] = Array(cols).fill(0);
  const mix = (x: number) => (x * 7) % cols;
  const dots = cells
    .filter((cell) => cell.on)
    .sort((a, b) => b.y - a.y || mix(a.x) - mix(b.x))
    .map(({ x, y }) => {
      let to = x;
      // Roll towards a lower neighbour
      for (;;) {
        const lower = [to - 1, to + 1]
          .filter((n) => n >= 0 && n < cols && pile[n] < pile[to])
          .sort((a, b) => pile[a] - pile[b])[0];
        if (lower === undefined) break;
        to = lower;
      }
      return { x, y, to, level: pile[to]++ };
    });
  return { cols, dots };
}

export function Crumble({
  text,
  width = 216,
  color = 'ink',
  accent = 'orange',
  ...props
}: CrumbleProps) {
  const { cols, dots } = plan(text);
  const g = width / cols;
  const height = g * 10;
  return (
    <Moving
      width={width}
      height={height}
      frame={(t) => {
        const now = t % 9;
        const back = 1 - ease(clamp((now - 7) / 1.2));
        return [
          ...dots.map(({ x, y, to, level }, i) => {
            const fall = clamp((now - 1.6 - (i * 1.8) / dots.length) / 0.7);
            const top = (y + 0.5) * g;
            const bottom = height - g * 0.5 - g * 0.8 * level;
            return {
              cx: round((x + 0.5 + (to - x) * fall * back) * g),
              cy: round(top + (bottom - top) * fall * fall * back),
              r: round(g * 0.36),
              fill: paint(fall * back > 0.1 ? accent : color),
            };
          }),
          {
            d: `M0 ${round(height - 1)}H${width}`,
            stroke: paint(color),
            strokeWidth: 1,
          },
        ];
      }}
      {...props}
    />
  );
}
