import {
  Dot,
  Drawing,
  Label,
  Line,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface LinksProps extends DrawingProps {
  left: string[];
  right: string[];
  /** Names from each list that belong together. */
  pairs: [left: string, right: string][];
  width?: number;
  gap?: number;
  /** One for each item on the left, repeated if there are more. */
  colors?: DotColor[];
}

export function Links({
  left,
  right,
  pairs,
  width = 216,
  gap = 18,
  colors = ['teal', 'orange', 'blue', 'pink', 'green'],
  ...props
}: LinksProps) {
  const height = Math.max(left.length, right.length) * gap;
  const y = (list: string[], i: number) =>
    round(height / 2 + (i - (list.length - 1) / 2) * gap);
  const color = (i: number) => colors[i % colors.length];
  const x0 = round(width * 0.32);
  const x1 = round(width * 0.68);
  const mid = round(width / 2);
  return (
    <Drawing width={width} height={height} {...props}>
      {pairs.map(([from, to]) => {
        const a = left.indexOf(from);
        const b = right.indexOf(to);
        if (a < 0 || b < 0) return null;
        return (
          <Line
            key={`${a}-${b}`}
            d={`M${x0} ${y(left, a)}C${mid} ${y(left, a)} ${mid} ${y(right, b)} ${x1} ${y(right, b)}`}
            color={color(a)}
          />
        );
      })}
      {left.map((name, i) => (
        <g key={name}>
          <Dot x={x0} y={y(left, i)} r={2.5} color={color(i)} />
          <Label x={x0 - 9} y={y(left, i) + 4} anchor="end">
            {name}
          </Label>
        </g>
      ))}
      {right.map((name, i) => (
        <g key={name}>
          <Dot x={x1} y={y(right, i)} r={2.5} />
          <Label x={x1 + 9} y={y(right, i) + 4}>
            {name}
          </Label>
        </g>
      ))}
    </Drawing>
  );
}
