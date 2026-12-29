import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** A palette name, or any CSS colour. `ink` is the text colour. */
export type DotColor =
  'ink' | 'teal' | 'blue' | 'orange' | 'green' | 'pink' | (string & {});

const PALETTE: Record<string, string> = {
  ink: 'currentColor',
  teal: 'var(--dot-teal, #0891a3)',
  blue: 'var(--dot-blue, #2f4bff)',
  orange: 'var(--dot-orange, #e2500a)',
  green: 'var(--dot-green, #1f8a3b)',
  pink: 'var(--dot-pink, #d6247f)',
};

export const paint = (color: DotColor) => PALETTE[color] ?? color;

export const TAU = Math.PI * 2;

// Rounding keeps the markup small and the same on server and client
export const round = (n: number) => +n.toFixed(2);
export const clamp = (n: number) => Math.max(0, Math.min(1, n));
export const list = <T,>(n: number, fn: (i: number) => T): T[] =>
  Array.from({ length: Math.max(0, n) }, (_, i) => fn(i));
export const toPath = (points: number[][]) =>
  points.map(([x, y], i) => `${i ? 'L' : 'M'}${round(x)} ${round(y)}`).join('');

/** Which value to pick out: its index, or a test. */
export type Pick = number | ((value: number, index: number) => boolean);
export const isPicked = (pick: Pick | undefined, value: number, i: number) =>
  typeof pick === 'function' ? pick(value, i) : pick === i;

export interface DrawingProps {
  /** Describes the drawing. Without it, screen readers skip the drawing. */
  'aria-label'?: string;
  className?: string;
  style?: CSSProperties;
}

export function Drawing({
  width,
  height,
  className,
  children,
  'aria-label': label,
  ...props
}: DrawingProps & { width: number; height: number; children: ReactNode }) {
  return (
    <svg
      width={round(width)}
      height={round(height)}
      viewBox={`0 0 ${round(width)} ${round(height)}`}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn('block h-auto max-w-full', className)}
      {...props}
    >
      {children}
    </svg>
  );
}

interface CircleProps {
  x: number;
  y: number;
  r: number;
  color?: DotColor;
}

export function Dot({ x, y, r, color = 'ink' }: CircleProps) {
  return (
    <circle cx={round(x)} cy={round(y)} r={round(r)} fill={paint(color)} />
  );
}

export function Ring({
  x,
  y,
  r,
  color = 'ink',
  weight = 1.5,
}: CircleProps & { weight?: number }) {
  return (
    <circle
      cx={round(x)}
      cy={round(y)}
      r={round(r)}
      stroke={paint(color)}
      strokeWidth={weight}
    />
  );
}

export function Line({
  d,
  color = 'ink',
  weight = 1.5,
  dash,
  flat,
}: {
  d: string;
  color?: DotColor;
  weight?: number;
  dash?: string;
  /** Square ends, for lines whose length is the value */
  flat?: boolean;
}) {
  return (
    <path
      d={d}
      stroke={paint(color)}
      strokeWidth={weight}
      strokeDasharray={dash}
      strokeLinecap={flat ? 'butt' : undefined}
    />
  );
}

export function Label({
  x,
  y,
  size = 11,
  anchor,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
  children: ReactNode;
}) {
  return (
    <text
      x={round(x)}
      y={round(y)}
      fontSize={round(size)}
      textAnchor={anchor}
      fill="currentColor"
    >
      {children}
    </text>
  );
}

const DIGITS: Record<string, string> = {
  0: '01110 10001 10011 10101 11001 10001 01110',
  1: '00100 01100 00100 00100 00100 00100 01110',
  2: '01110 10001 00001 00010 00100 01000 11111',
  3: '11111 00010 00100 00010 00001 10001 01110',
  4: '00010 00110 01010 10010 11111 00010 00010',
  5: '11111 10000 11110 00001 00001 10001 01110',
  6: '00110 01000 10000 11110 10001 10001 01110',
  7: '11111 00001 00010 00100 01000 01000 01000',
  8: '01110 10001 10001 01110 10001 10001 01110',
  9: '01110 10001 10001 01111 00001 00010 01100',
  ':': '0 0 1 0 1 0 0',
  '.': '0 0 0 0 0 0 1',
  '-': '000 000 000 111 000 000 000',
  ' ': '00 00 00 00 00 00 00',
};

/** Text on a dot matrix, seven rows tall. Holds 0-9, colon, dot, dash, space. */
export function toMatrix(text: string) {
  const glyphs = [...text].map((char) => {
    if (!DIGITS[char]) throw new Error(`The dot matrix can't draw "${char}"`);
    return DIGITS[char].split(' ');
  });
  const rows = list(7, (y) => glyphs.map((glyph) => glyph[y]).join('0'));
  return {
    cols: rows[0].length,
    cells: rows.flatMap((row, y) =>
      [...row].map((on, x) => ({ x, y, on: on === '1' }))
    ),
  };
}
