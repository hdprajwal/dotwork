import { useId, type ReactNode } from 'react';
import {
  Drawing,
  paint,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface FillProps extends DrawingProps {
  kind: FillKind;
  width?: number;
  height?: number;
  color?: DotColor;
}

export type FillKind = 'stripe' | 'check' | 'dots' | 'grid' | 'lines' | 'cross';

// The size of one tile, and what's on it
const TILES: Record<FillKind, [size: number, tile: ReactNode]> = {
  stripe: [
    10,
    <path key="0" d="M-2 12L12-2M-7 7L7-7M3 17L17 3" strokeWidth={3.5} />,
  ],
  check: [
    12,
    <path
      key="0"
      d="M0 0h6v6H0zM6 6h6v6H6z"
      fill="currentColor"
      stroke="none"
    />,
  ],
  dots: [
    8,
    <circle key="0" cx={4} cy={4} r={1.6} fill="currentColor" stroke="none" />,
  ],
  grid: [8, <path key="0" d="M4 0V8M0 4H8" />],
  lines: [
    5,
    <path key="0" d="M2.5 0V5" strokeWidth={1.5} strokeLinecap="butt" />,
  ],
  cross: [12, <path key="0" d="M6 3V9M3 6H9" strokeWidth={1.5} />],
};

export const fills = Object.keys(TILES) as FillKind[];

export function Fill({
  kind,
  width = 64,
  height = 48,
  color = 'ink',
  ...props
}: FillProps) {
  const id = useId();
  const [size, tile] = TILES[kind];
  return (
    <Drawing width={width} height={height} {...props}>
      <pattern
        id={id}
        width={size}
        height={size}
        patternUnits="userSpaceOnUse"
        patternTransform="scale(0.75)"
        color={paint(color)}
        stroke="currentColor"
      >
        {tile}
      </pattern>
      <rect width={width} height={height} fill={`url(#${id})`} />
    </Drawing>
  );
}
