import {
  Dot,
  Drawing,
  toMatrix,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface DigitsProps extends DrawingProps {
  /** 0 to 9, colon, dot, dash and space. */
  text: string;
  width?: number;
  color?: DotColor;
  /** The colour of unlit dots. */
  off?: DotColor;
}

export function Digits({
  text,
  width = 216,
  color = 'orange',
  off = 'ink',
  ...props
}: DigitsProps) {
  const { cols, cells } = toMatrix(text);
  const gap = width / cols;
  return (
    <Drawing width={width} height={gap * 7} {...props}>
      {cells.map(({ x, y, on }) => (
        <Dot
          key={`${x}-${y}`}
          x={(x + 0.5) * gap}
          y={(y + 0.5) * gap}
          r={gap * (on ? 0.4 : 0.07)}
          color={on ? color : off}
        />
      ))}
    </Drawing>
  );
}
