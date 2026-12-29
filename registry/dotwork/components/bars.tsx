import {
  Drawing,
  Line,
  isPicked,
  round,
  type DotColor,
  type DrawingProps,
  type Pick,
} from '@/registry/dotwork/lib/dotwork';

export interface BarsProps extends DrawingProps {
  values: number[];
  /** The line to pick out: its index, or a test. */
  pick?: Pick;
  width?: number;
  height?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Bars({
  values,
  pick,
  width = 216,
  height = 80,
  color = 'blue',
  accent = 'orange',
  ...props
}: BarsProps) {
  const top = Math.max(...values) || 1;
  const step = width / values.length;
  return (
    <Drawing width={width} height={height} {...props}>
      {values.map((value, i) => {
        if (value <= 0) return null;
        const on = isPicked(pick, value, i);
        const x = round((i + 0.5) * step);
        return (
          <Line
            key={i}
            flat
            d={`M${x} ${height}V${round(height - (value / top) * height)}`}
            color={on ? accent : color}
            weight={round(Math.min(step * 0.6, on ? 2 : 1.25))}
          />
        );
      })}
    </Drawing>
  );
}
