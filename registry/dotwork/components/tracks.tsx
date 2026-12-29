import {
  Dot,
  Drawing,
  list,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface TracksProps extends DrawingProps {
  rows: { start: number; end: number; color?: DotColor }[];
  /** The full length of a row, in the same unit as `start` and `end`. */
  span: number;
  width?: number;
  gap?: number;
  /** The colour of empty dots. */
  color?: DotColor;
}

export function Tracks({
  rows,
  span,
  width = 216,
  gap = 8,
  color = 'ink',
  ...props
}: TracksProps) {
  const count = Math.round(width / 6);
  return (
    <Drawing width={width} height={rows.length * gap} {...props}>
      {rows.map((row, r) =>
        list(count, (i) => {
          const at = ((i + 0.5) / count) * span;
          const on = at >= row.start && at < row.end;
          return (
            <Dot
              key={`${r}-${i}`}
              x={((i + 0.5) / count) * width}
              y={(r + 0.5) * gap}
              r={on ? 2.1 : 0.6}
              color={on ? (row.color ?? 'teal') : color}
            />
          );
        })
      )}
    </Drawing>
  );
}
