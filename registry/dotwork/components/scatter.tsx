'use client';

import {
  list,
  paint,
  round,
  toMatrix,
  type DotColor,
} from '@/registry/dotwork/lib/dotwork';
import {
  Moving,
  type MotionProps,
} from '@/registry/dotwork/lib/dotwork-motion';

export interface ScatterProps extends MotionProps {
  /** 0 to 9, colon, dot, dash and space. */
  text: string;
  width?: number;
  /** How far the pointer pushes. */
  reach?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Scatter({
  text,
  width = 216,
  reach = 36,
  color = 'ink',
  accent = 'teal',
  className = 'overflow-visible',
  ...props
}: ScatterProps) {
  const { cols, cells } = toMatrix(text);
  const g = width / cols / 2;
  const height = g * 14;
  // Four dots for every lit cell
  const dots = cells
    .filter((cell) => cell.on)
    .flatMap(({ x, y }) =>
      list(4, (k) => ({
        x: (x * 2 + (k % 2) + 0.5) * g,
        y: (y * 2 + (k >> 1) + 0.5) * g,
      }))
    );
  return (
    <Moving
      width={width}
      height={height}
      className={className}
      frame={(_, at) =>
        dots.map(({ x, y }) => {
          const dx = x - at[0] * width;
          const dy = y - at[1] * height;
          const far = Math.hypot(dx, dy) || 0.01;
          const push = far < reach ? (1 - far / reach) ** 1.5 * reach * 0.7 : 0;
          return {
            cx: round(x + (dx / far) * push),
            cy: round(y + (dy / far) * push),
            r: round(g * 0.36),
            fill: paint(push > 2 ? accent : color),
          };
        })
      }
      {...props}
    />
  );
}
