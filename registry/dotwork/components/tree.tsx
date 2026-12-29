import {
  Dot,
  Drawing,
  Label,
  Line,
  Ring,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface TreeProps extends DrawingProps {
  root: string;
  items: string[];
  /** One more item that isn't connected. */
  open?: string;
  width?: number;
  gap?: number;
  color?: DotColor;
  accent?: DotColor;
}

export function Tree({
  root,
  items,
  open,
  width = 216,
  gap = 18,
  color = 'ink',
  accent = 'teal',
  ...props
}: TreeProps) {
  const all = items.map((name) => ({ name, loose: false }));
  if (open !== undefined) all.push({ name: open, loose: true });
  const height = Math.max(2, all.length) * gap;
  const mid = height / 2;
  const x = round(width * 0.55);
  return (
    <Drawing width={width} height={height} {...props}>
      {all.map(({ name, loose }, i) => {
        const y = mid + (i - (all.length - 1) / 2) * gap;
        return (
          <g key={i}>
            <Line
              d={`M6 ${mid}C${round(x * 0.6)} ${mid} ${round(x * 0.4)} ${round(y)} ${x - 6} ${round(y)}`}
              color={loose ? accent : color}
              weight={1}
              dash={loose ? '2 5' : undefined}
            />
            {loose ? (
              <Ring x={x} y={y} r={3} color={accent} />
            ) : (
              <Dot x={x} y={y} r={2.5} color={color} />
            )}
            <Label x={x + 10} y={y + 4}>
              {name}
            </Label>
          </g>
        );
      })}
      <Dot x={6} y={mid} r={4} color={color} />
      <Label x={0} y={mid + 17}>
        {root}
      </Label>
    </Drawing>
  );
}
