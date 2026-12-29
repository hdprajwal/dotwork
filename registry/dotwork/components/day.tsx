import {
  Dot,
  Drawing,
  Line,
  list,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface DayProps extends DrawingProps {
  /** Minutes since midnight. */
  minutes: number;
  width?: number;
  color?: DotColor;
  accent?: DotColor;
}

// One mark is 20 minutes, taller on the hour
export function Day({
  minutes,
  width = 216,
  color = 'green',
  accent = 'pink',
  ...props
}: DayProps) {
  const now = Math.min(71, Math.floor(minutes / 20));
  const step = width / 72;
  return (
    <Drawing width={width} height={44} {...props}>
      {list(72, (i) => {
        const x = round((i + 0.5) * step);
        if (i > now) return <Dot key={i} x={x} y={43} r={0.75} />;
        const top = i === now ? 0 : i % 3 ? 31 : 20;
        return (
          <Line
            key={i}
            flat
            d={`M${x} 44V${top}`}
            color={i === now ? accent : color}
            weight={i === now ? 2 : 1}
          />
        );
      })}
    </Drawing>
  );
}
