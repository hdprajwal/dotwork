import {
  Drawing,
  Line,
  list,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface RangeProps extends DrawingProps {
  /** Tall lines, up to here. */
  min: number;
  /** Short lines, up to here. */
  max: number;
  gap?: number;
  height?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Range({
  min,
  max,
  gap = 8,
  height = 10,
  color = 'teal',
  accent = 'orange',
  ...props
}: RangeProps) {
  return (
    <Drawing width={max * gap} height={height} {...props}>
      {list(max, (i) => (
        <Line
          key={i}
          flat
          d={`M${i * gap + 1} ${height}V${i < min ? 0 : round(height * 0.57)}`}
          color={i < min ? color : accent}
          weight={1.5}
        />
      ))}
    </Drawing>
  );
}
