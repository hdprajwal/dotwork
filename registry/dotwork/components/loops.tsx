import {
  Drawing,
  Ring,
  TAU,
  list,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface LoopsProps extends DrawingProps {
  count?: number;
  size?: number;
  color?: DotColor;
}

export function Loops({
  count = 30,
  size = 128,
  color = 'ink',
  ...props
}: LoopsProps) {
  const c = size / 2;
  const r = c / 2 - 1;
  return (
    <Drawing width={size} height={size} {...props}>
      {list(count, (i) => (
        <Ring
          key={i}
          x={c + Math.cos((i / count) * TAU) * r}
          y={c + Math.sin((i / count) * TAU) * r}
          r={r}
          color={color}
          weight={0.75}
        />
      ))}
    </Drawing>
  );
}
