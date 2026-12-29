import { useId, type ReactNode } from 'react';
import {
  Drawing,
  Line,
  Ring,
  TAU,
  list,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface StampProps extends DrawingProps {
  /** Set around the edge. End it with a separator so it reads as a loop. */
  text: string;
  /** Goes in the middle, 36 units square. */
  children?: ReactNode;
  size?: number;
  color?: DotColor;
}

export function Stamp({
  text,
  children,
  size = 128,
  color = 'ink',
  ...props
}: StampProps) {
  const id = useId();
  const c = size / 2;
  const r = c - 17;
  const spot = (angle: number, far: number) =>
    `${round(c + Math.cos(angle) * far)} ${round(c + Math.sin(angle) * far)}`;
  return (
    <Drawing width={size} height={size} {...props}>
      <Ring x={c} y={c} r={c - 2} color={color} />
      <Ring x={c} y={c} r={c - 21} color={color} weight={1} />
      <path id={id} d={`M${c} ${c + r}a${r} ${r} 0 1 1 .01 0`} />
      <text fontSize={10} fill="currentColor">
        <textPath href={`#${id}`} textLength={round(TAU * r - 6)}>
          {text}
        </textPath>
      </text>
      {list(48, (i) => (
        <Line
          key={i}
          d={`M${spot((i / 48) * TAU, c - 25)}L${spot((i / 48) * TAU, c - 29)}`}
          color={color}
          weight={1}
        />
      ))}
      <g transform={`translate(${c - 18} ${c - 18})`}>{children}</g>
    </Drawing>
  );
}
