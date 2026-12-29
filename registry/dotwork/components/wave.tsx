'use client';

import {
  TAU,
  list,
  paint,
  toPath,
  type DotColor,
} from '@/registry/dotwork/lib/dotwork';
import {
  Moving,
  type MotionProps,
} from '@/registry/dotwork/lib/dotwork-motion';

export interface WaveProps extends MotionProps {
  /** From one crest to the next. */
  length?: number;
  width?: number;
  height?: number;
  color?: DotColor;
}

export function Wave({
  length = 45,
  width = 216,
  height = 22,
  color = 'blue',
  ...props
}: WaveProps) {
  return (
    <Moving
      width={width}
      height={height}
      frame={(t) => [
        {
          d: toPath(
            list(width + 1, (x) => [
              x,
              height / 2 -
                (height / 2 - 2) * Math.sin(((x - t * 22) / length) * TAU),
            ])
          ),
          stroke: paint(color),
          strokeWidth: 1.25,
        },
      ]}
      {...props}
    />
  );
}
