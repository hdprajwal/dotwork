import {
  Drawing,
  Line,
  list,
  paint,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface RouteProps extends DrawingProps {
  /** How many stops, two or more. */
  stops: number;
  /** Stops travelled. 1.5 is halfway from the second to the third. */
  at?: number;
  width?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Route({
  stops,
  at = 0,
  width = 216,
  color = 'ink',
  accent = 'green',
  ...props
}: RouteProps) {
  const x = (i: number) => round(6 + (i * (width - 12)) / (stops - 1));
  const here = x(at);
  const ahead = list(Math.ceil((width - 18 - here) / 5), (i) =>
    round(here + 8 + i * 5)
  );
  return (
    <Drawing width={width} height={16} {...props}>
      <Line
        d={ahead.map((p) => `M${p} 8h0`).join('')}
        color={color}
        weight={1.5}
      />
      <Line d={`M6 8H${here}`} color={accent} weight={1.5} />
      {list(stops, (i) => (
        <circle
          key={i}
          cx={x(i)}
          cy={8}
          r={4}
          fill={i <= at ? paint(accent) : 'var(--background)'}
          stroke={paint(i <= at ? accent : color)}
          strokeWidth={1.25}
        />
      ))}
      {at % 1 !== 0 && <Line d={`M${here} 1V15`} color={accent} weight={2} />}
    </Drawing>
  );
}
