import {
  Dot,
  Drawing,
  isPicked,
  list,
  type DotColor,
  type DrawingProps,
  type Pick,
} from '@/registry/dotwork/lib/dotwork';

export interface StacksProps extends DrawingProps {
  values: number[];
  /** What one dot stands for. A smaller top dot is what's left over. */
  per?: number;
  /** The column to pick out: its index, or a test. */
  pick?: Pick;
  gap?: number;
  width?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Stacks({
  values,
  per = 1,
  pick,
  gap = 5,
  width = 216,
  color = 'blue',
  accent = 'pink',
  ...props
}: StacksProps) {
  const height = Math.max(1, Math.ceil(Math.max(0, ...values) / per)) * gap;
  const step = width / values.length;
  const r = Math.min(gap, step) * 0.36;
  return (
    <Drawing width={width} height={height} {...props}>
      {values.map((value, i) => {
        const full = Math.floor(value / per);
        const rest = (value % per) / per;
        return list(full + (rest ? 1 : 0), (k) => (
          <Dot
            key={`${i}-${k}`}
            x={(i + 0.5) * step}
            y={height - (k + 0.5) * gap}
            r={k < full ? r : Math.max(0.75, r * Math.sqrt(rest))}
            color={isPicked(pick, value, i) ? accent : color}
          />
        ));
      })}
    </Drawing>
  );
}
