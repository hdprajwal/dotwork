import {
  Dot,
  Drawing,
  clamp,
  list,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface HalftoneProps extends DrawingProps {
  /** Darkness at a point. Takes and returns 0 to 1. */
  tone?: (x: number, y: number) => number;
  cols?: number;
  rows?: number;
  gap?: number;
  color?: DotColor;
}

const diagonal = (x: number, y: number) => (x + y) / 2;

export function Halftone({
  tone = diagonal,
  cols = 24,
  rows = 14,
  gap = 9,
  color = 'ink',
  ...props
}: HalftoneProps) {
  return (
    <Drawing width={cols * gap} height={rows * gap} {...props}>
      {list(cols * rows, (i) => {
        const x = i % cols;
        const y = Math.floor(i / cols);
        const dark = clamp(
          tone(x / Math.max(1, cols - 1), y / Math.max(1, rows - 1))
        );
        return (
          <Dot
            key={i}
            x={(x + 0.5) * gap}
            y={(y + 0.5) * gap}
            r={0.5 + (gap / 2 - 1) * dark}
            color={color}
          />
        );
      })}
    </Drawing>
  );
}
