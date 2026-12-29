import {
  Dot,
  Drawing,
  Label,
  Line,
  Ring,
  list,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface MatchProps extends DrawingProps {
  from: string;
  to: string;
  width?: number;
  color?: DotColor;
  accent?: DotColor;
}

/** Lines two words up with the fewest edits. A gap is an empty string. */
export function align(from: string, to: string): [string, string][] {
  const a = [...from];
  const b = [...to];
  const cost = list(a.length + 1, (i) =>
    list(b.length + 1, (j) => (i && j ? 0 : i + j))
  );
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      cost[i][j] = Math.min(
        cost[i - 1][j] + 1,
        cost[i][j - 1] + 1,
        cost[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
      );
  const pairs: [string, string][] = [];
  let i = a.length;
  let j = b.length;
  while (i || j) {
    const swap = i && j ? (a[i - 1] === b[j - 1] ? 0 : 1) : Infinity;
    if (i && j && cost[i][j] === cost[i - 1][j - 1] + swap)
      pairs.unshift([a[--i], b[--j]]);
    else if (i && cost[i][j] === cost[i - 1][j] + 1)
      pairs.unshift([a[--i], '']);
    else pairs.unshift(['', b[--j]]);
  }
  return pairs;
}

export function Match({
  from,
  to,
  width = 216,
  color = 'ink',
  accent = 'orange',
  ...props
}: MatchProps) {
  const pairs = align(from, to);
  const gap = Math.min(22, width / Math.max(1, pairs.length));
  const left = (width - gap * pairs.length) / 2;
  const r = Math.min(3, gap * 0.3);
  const end = (char: string, same: boolean, x: number, y: number, ty: number) =>
    char && (
      <>
        <Label x={x} y={ty} size={Math.min(13, gap * 0.8)} anchor="middle">
          {char}
        </Label>
        {same ? (
          <Dot x={x} y={y} r={r} color={color} />
        ) : (
          <Ring x={x} y={y} r={r + 1} color={accent} />
        )}
      </>
    );
  return (
    <Drawing width={width} height={96} {...props}>
      {pairs.map(([top, bottom], i) => {
        const x = round(left + (i + 0.5) * gap);
        const same = top === bottom;
        return (
          <g key={i}>
            {same && <Line d={`M${x} 25V71`} color={color} weight={1} />}
            {end(top, same, x, 25, 12)}
            {end(bottom, same, x, 71, 92)}
          </g>
        );
      })}
    </Drawing>
  );
}
