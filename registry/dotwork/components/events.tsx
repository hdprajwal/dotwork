import {
  Dot,
  Drawing,
  Line,
  list,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface EventsProps extends DrawingProps {
  /** When each one happened, and how much of it there was. */
  items: { at: number; size: number }[];
  /** The full length of the line, in the same unit as `at`. */
  span: number;
  /** What one dot stands for. */
  per?: number;
  width?: number;
  color?: DotColor;
}

const GAP = 6;

export function Events({
  items,
  span,
  per = 1,
  width = 216,
  color = 'blue',
  ...props
}: EventsProps) {
  const height =
    Math.round(Math.max(0, ...items.map((item) => item.size)) / per) * GAP + 4;
  return (
    <Drawing width={width} height={height} {...props}>
      <Line d={`M0 ${height - 1}H${width}`} weight={1} />
      {items.map(({ at, size }, i) =>
        list(Math.round(size / per), (k) => (
          <Dot
            key={`${i}-${k}`}
            x={(at / span) * width}
            y={height - GAP - k * GAP}
            r={1.75}
            color={color}
          />
        ))
      )}
    </Drawing>
  );
}
