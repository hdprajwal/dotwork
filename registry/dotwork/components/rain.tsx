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

export interface RainProps extends MotionProps {
  /** How many lines fall. */
  count: number;
  width?: number;
  height?: number;
  color?: DotColor;
}

const DROP = 9;

export function Rain({
  count,
  width = 60,
  height = 90,
  color = 'teal',
  ...props
}: RainProps) {
  return (
    <Moving
      width={width}
      height={height}
      frame={(t) =>
        list(count, (i) => {
          const x = 2 + ((i * 0.755 + 0.2) % 1) * (width - 4);
          const start = ((i * 0.57 + 0.3) % 1) * (height + DROP);
          const y = ((start + t * 80) % (height + DROP)) - DROP;
          return {
            d: `M${round(x)} ${round(y)}v${DROP}`,
            stroke: paint(color),
            strokeWidth: 1.25,
          };
        })
      }
      {...props}
    />
  );
}
