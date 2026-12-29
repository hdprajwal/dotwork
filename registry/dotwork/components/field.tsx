import {
  Dot,
  Drawing,
  Line,
  list,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface FieldProps extends DrawingProps {
  /** Direction at a point, in radians. x and y run from 0 to 1. */
  angle?: (x: number, y: number) => number;
  cols?: number;
  rows?: number;
  gap?: number;
  color?: DotColor;
  accent?: DotColor;
}

const swirl = (x: number, y: number) =>
  Math.atan2(y - 0.5, (x - 0.35) * 1.8) +
  Math.PI / 2 -
  Math.atan2(y - 0.5, (x - 0.8) * 1.8) * 0.5;

export function Field({
  angle = swirl,
  cols = 18,
  rows = 10,
  gap = 12,
  color = 'ink',
  accent = 'teal',
  ...props
}: FieldProps) {
  return (
    <Drawing width={cols * gap} height={rows * gap} {...props}>
      {list(cols * rows, (i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const a = angle(
          col / Math.max(1, cols - 1),
          row / Math.max(1, rows - 1)
        );
        const x = (col + 0.5) * gap;
        const y = (row + 0.5) * gap;
        const dx = Math.cos(a) * gap * 0.31;
        const dy = Math.sin(a) * gap * 0.31;
        return (
          <g key={i}>
            <Line
              d={`M${round(x - dx)} ${round(y - dy)}L${round(x + dx)} ${round(y + dy)}`}
              color={color}
              weight={1}
            />
            <Dot x={x + dx} y={y + dy} r={1.3} color={accent} />
          </g>
        );
      })}
    </Drawing>
  );
}
