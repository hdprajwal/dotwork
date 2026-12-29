import {
  Dot,
  Drawing,
  Label,
  Line,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';
import { SkyDots, type SkyName } from '@/registry/dotwork/components/sky';

export interface WeatherProps extends DrawingProps {
  /** The days, in order. Seven fit well. */
  days: WeatherDay[];
  width?: number;
  color?: DotColor;
  /** The sun, lightning and each day's high. */
  warm?: DotColor;
  /** Rain, snow and each day's low. */
  cold?: DotColor;
}

export interface WeatherDay {
  name: string;
  sky: SkyName;
  low: number;
  high: number;
}

const TOP = 44; // the highest high
const TALL = 56; // from there to the lowest low

export function Weather({
  days,
  width = 216,
  color = 'ink',
  warm = 'orange',
  cold = 'blue',
  ...props
}: WeatherProps) {
  const step = width / Math.max(1, days.length);
  const size = Math.min(21, step * 0.875);
  const top = Math.max(...days.map((day) => day.high));
  const span = top - Math.min(...days.map((day) => day.low)) || 1;
  const y = (degrees: number) => round(TOP + ((top - degrees) / span) * TALL);
  return (
    <Drawing width={width} height={TOP + TALL + 40} {...props}>
      {days.map(({ name, sky, low, high }, i) => {
        const x = round((i + 0.5) * step);
        return (
          <g key={i}>
            <SkyDots
              name={sky}
              x={x - size / 2}
              size={size}
              color={color}
              warm={warm}
              cold={cold}
            />
            <Line d={`M${x} ${y(high)}V${y(low)}`} color={color} weight={1} />
            <Dot x={x} y={y(high)} r={2} color={warm} />
            <Dot x={x} y={y(low)} r={2} color={cold} />
            <Label x={x} y={y(high) - 6} size={9} anchor="middle">
              {high}
            </Label>
            <Label x={x} y={y(low) + 12} size={9} anchor="middle">
              {low}
            </Label>
            <Label x={x} y={TOP + TALL + 36} size={10} anchor="middle">
              {name}
            </Label>
          </g>
        );
      })}
    </Drawing>
  );
}
