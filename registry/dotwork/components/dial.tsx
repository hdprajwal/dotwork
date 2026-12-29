import {
  Drawing,
  Line,
  Ring,
  clamp,
  list,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface DialProps extends DrawingProps {
  value: number;
  min?: number;
  max?: number;
  size?: number;
  color?: DotColor;
  accent?: DotColor;
}

const TICKS = 48;

export function Dial({
  value,
  min = 0,
  max = 100,
  size = 140,
  color = 'ink',
  accent = 'orange',
  ...props
}: DialProps) {
  const c = size / 2;
  const at = clamp((value - min) / (max - min));
  const spot = (part: number, r: number) => {
    const angle = ((part * 240 - 210) * Math.PI) / 180;
    return `${round(c + Math.cos(angle) * r)} ${round(c + Math.sin(angle) * r)}`;
  };
  return (
    <Drawing width={size} height={size * 0.77} {...props}>
      {list(TICKS + 1, (i) => (
        <Line
          key={i}
          d={`M${spot(i / TICKS, c - 2)}L${spot(i / TICKS, c - (i % 8 ? 8 : 13))}`}
          color={i / TICKS <= at ? accent : color}
          weight={1.25}
        />
      ))}
      <Line
        d={`M${spot(at, 6)}L${spot(at, c - 20)}`}
        color={color}
        weight={1.5}
      />
      <Ring x={c} y={c} r={4} color={color} weight={1.5} />
    </Drawing>
  );
}
