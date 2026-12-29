import {
  Dot,
  Drawing,
  Line,
  TAU,
  list,
  toPath,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface CycleProps extends DrawingProps {
  /** Where it is now, from 0 to 1. */
  at: number;
  count?: number;
  size?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Cycle({
  at,
  count = 30,
  size = 128,
  color = 'blue',
  accent = 'orange',
  ...props
}: CycleProps) {
  const c = size / 2;
  const now = Math.floor((((at % 1) + 1) % 1) * count);
  const spot = (i: number, r: number) => {
    const turn = (i / count) * TAU;
    return [c + r * Math.sin(turn), c - r * Math.cos(turn)];
  };
  return (
    <Drawing width={size} height={size} {...props}>
      {list(count, (i) => {
        const [x, y] = spot(i, c - 6);
        return (
          <Dot
            key={i}
            x={x}
            y={y}
            r={0.8 + 1.8 * (1 - Math.cos((i / count) * TAU))}
            color={i === now ? accent : color}
          />
        );
      })}
      <Line
        d={toPath([spot(now, c - 18), spot(now, c - 32)])}
        color={accent}
        weight={1.5}
      />
    </Drawing>
  );
}
