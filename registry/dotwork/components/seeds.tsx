import {
  Dot,
  Drawing,
  list,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface SeedsProps extends DrawingProps {
  count?: number;
  size?: number;
  color?: DotColor;
}

// Each seed is turned 137.508 degrees from the last, as in a sunflower
const TURN = (137.508 * Math.PI) / 180;

export function Seeds({
  count = 320,
  size = 128,
  color = 'ink',
  ...props
}: SeedsProps) {
  const c = size / 2;
  return (
    <Drawing width={size} height={size} {...props}>
      {list(count, (i) => {
        const far = Math.sqrt((i + 0.5) / count);
        return (
          <Dot
            key={i}
            x={c + Math.cos(i * TURN) * far * (c - 2)}
            y={c + Math.sin(i * TURN) * far * (c - 2)}
            r={0.5 + 1.8 * far}
            color={color}
          />
        );
      })}
    </Drawing>
  );
}
