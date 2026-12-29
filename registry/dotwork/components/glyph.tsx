import {
  Drawing,
  Line,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

// Drawn on a 24 unit square
const GLYPHS = {
  target: 'M12 2V22M2 12H22M12 6a6 6 0 1 0 .01 0',
  plus: 'M12 4V20M4 12H20',
  star: 'M12 3V21M4.2 7.5L19.8 16.5M4.2 16.5L19.8 7.5',
  check: 'M4 13L10 19L20 6',
  close: 'M5 5L19 19M19 5L5 19',
  right: 'M3 12H21M14 5L21 12L14 19',
  up: 'M12 21V3M5 10L12 3L19 10',
  repeat: 'M20 12a8 8 0 1 1-2.3-5.7L20 8.5M20 3V8.5H14.5',
  clock: 'M12 3a9 9 0 1 0 .01 0M12 7V12L16 14',
  sun: 'M12 8a4 4 0 1 0 .01 0M12 1.5V4M12 20V22.5M1.5 12H4M20 12H22.5M4.6 4.6L6.3 6.3M17.7 17.7L19.4 19.4M4.6 19.4L6.3 17.7M17.7 6.3L19.4 4.6',
  drop: 'M12 3C16 8 18.5 11.500 18.500 15a6.500 6.500 0 0 1-13 0C5.500 11.500 8 8 12 3Z',
  wave: 'M2 12q2.500-9 5 0t5 0t5 0t5 0',
  eye: 'M2 12Q12 1 22 12Q12 23 2 12ZM12 9a3 3 0 1 0 .01 0',
  link: 'M9 6a6 6 0 1 0 .01 0M15 6a6 6 0 1 0 .01 0',
  frame: 'M3 8V3H8M16 3H21V8M21 16V21H16M8 21H3V16',
  spark: 'M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2Z',
  hourglass: 'M5 3H19L5 21H19Z',
  steps: 'M3 21V16H9V11H15V6H21',
  bars: 'M4 20V14M9.300 20V9M14.600 20V12M20 20V4',
  triangle: 'M12 4L21 20H3Z',
  heat: 'M7 21q-4-4.500 0-9t0-9M12 21q-4-4.500 0-9t0-9M17 21q-4-4.500 0-9t0-9',
  fork: 'M12 21V13M12 13L5 6V3M12 13L19 6V3',
  turn: 'M4 20V12a4 4 0 0 1 4-4H20M15 3L20 8L15 13',
  node: 'M12 9a3 3 0 1 0 .01 0M2 12H9M15 12H22',
  cube: 'M12 2.5L20.5 7V17L12 21.5L3.5 17V7ZM3.5 7L12 11.5L20.5 7M12 11.5V21.5',
  globe:
    'M12 3a9 9 0 1 0 .01 0M3 12H21M4.5 7.5H19.5M4.5 16.5H19.5M12 3C7 8 7 16 12 21M12 3C17 8 17 16 12 21',
  swap: 'M3 9H21L16 5M21 15H3L8 19',
  flask: 'M9 3H15M10 3V9L4 20H20L14 9V3M7 15H17',
  pin: 'M12 21C7 15 5 12 5 9a7 7 0 0 1 14 0C19 12 17 15 12 21ZM12 6.5a2.5 2.5 0 1 0 .01 0',
  key: 'M8 8a4 4 0 1 0 .01 0M12 12H21V16M17 12V15',
} as const;

export type GlyphName = keyof typeof GLYPHS;
export const glyphs = Object.keys(GLYPHS) as GlyphName[];

export interface GlyphProps extends DrawingProps {
  name: GlyphName;
  size?: number;
  color?: DotColor;
}

export function Glyph({
  name,
  size = 18,
  color = 'ink',
  ...props
}: GlyphProps) {
  return (
    <Drawing width={size} height={size} {...props}>
      <g transform={size === 24 ? undefined : `scale(${size / 24})`}>
        <Line d={GLYPHS[name]} color={color} />
      </g>
    </Drawing>
  );
}
