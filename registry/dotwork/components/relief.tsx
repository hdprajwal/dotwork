import {
  Drawing,
  list,
  paint,
  toPath,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface ReliefProps extends DrawingProps {
  /** Height at a point. Takes and returns 0 to 1. */
  surface?: (x: number, y: number) => number;
  width?: number;
  rows?: number;
  gap?: number;
  /** How tall a height of 1 is drawn. */
  lift?: number;
  color?: DotColor;
  /** The colour of the highest ridge. */
  accent?: DotColor;
}

const hill = (x: number, y: number, cx: number, cy: number, size: number) =>
  Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / size);

const hills = (x: number, y: number) =>
  0.95 * hill(x, y, 0.42, 0.45, 0.02) +
  0.6 * hill(x, y, 0.68, 0.65, 0.015) +
  0.3 * hill(x, y, 0.22, 0.75, 0.01) +
  0.025 * (Math.sin(x * 61 + y * 40) + Math.sin(x * 97 - y * 71));

export function Relief({
  surface = hills,
  width = 216,
  rows = 22,
  gap = 4,
  lift = 66,
  color = 'ink',
  accent = 'teal',
  ...props
}: ReliefProps) {
  const heights = list(rows, (row) =>
    list(97, (i) => Math.max(0, surface(i / 96, row / Math.max(1, rows - 1))))
  );
  const peaks = heights.map((row) => Math.max(...row));
  const top = peaks.indexOf(Math.max(...peaks));
  return (
    <Drawing width={width} height={lift + rows * gap} {...props}>
      {heights.map((row, r) => (
        <path
          key={r}
          d={toPath(
            row.map((h, i) => [(i / 96) * width, lift + r * gap - h * lift])
          )}
          fill="var(--background)"
          stroke={paint(r === top ? accent : color)}
          strokeWidth={r === top ? 1.5 : 0.75}
        />
      ))}
    </Drawing>
  );
}
