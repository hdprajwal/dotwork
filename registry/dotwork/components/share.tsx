import {
  Dot,
  Drawing,
  list,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface ShareProps extends DrawingProps {
  /** How many of the total to pick out. */
  part: number;
  total?: number;
  cols?: number;
  width?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Share({
  part,
  total = 100,
  cols = 20,
  width = 216,
  color = 'ink',
  accent = 'teal',
  ...props
}: ShareProps) {
  const gap = width / cols;
  return (
    <Drawing width={width} height={Math.ceil(total / cols) * gap} {...props}>
      {list(total, (i) => (
        <Dot
          key={i}
          x={((i % cols) + 0.5) * gap}
          y={(Math.floor(i / cols) + 0.5) * gap}
          r={gap * (i < part ? 0.3 : 0.09)}
          color={i < part ? accent : color}
        />
      ))}
    </Drawing>
  );
}
