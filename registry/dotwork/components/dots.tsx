import {
  Dot,
  Drawing,
  Ring,
  list,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface DotsProps extends DrawingProps {
  /** How many to fill. */
  count: number;
  /** The goal. Dots up to here are hollow. */
  of?: number;
  /** What one dot stands for. */
  per?: number;
  gap?: number;
  r?: number;
  /** Rows wrap at this width. */
  width?: number;
  color?: DotColor;
}

export function Dots({
  count,
  of = 0,
  per = 1,
  gap = 5,
  r = 1.6,
  width = 216,
  color = 'ink',
  ...props
}: DotsProps) {
  const filled = Math.round(count / per);
  const total = Math.max(filled, Math.round(of / per));
  const cols = Math.max(1, Math.floor(width / gap));
  return (
    <Drawing
      width={Math.max(1, Math.min(total, cols)) * gap}
      height={Math.max(1, Math.ceil(total / cols)) * gap}
      {...props}
    >
      {list(total, (i) => {
        const x = ((i % cols) + 0.5) * gap;
        const y = (Math.floor(i / cols) + 0.5) * gap;
        return i < filled ? (
          <Dot key={i} x={x} y={y} r={r} color={color} />
        ) : (
          <Ring key={i} x={x} y={y} r={r - 0.5} color={color} weight={1} />
        );
      })}
    </Drawing>
  );
}
