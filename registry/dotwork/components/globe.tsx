import {
  Dot,
  Drawing,
  Line,
  Ring,
  list,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface GlobeProps extends DrawingProps {
  /** Degrees north. South is negative. */
  lat: number;
  /** Degrees east. West is negative. */
  lon: number;
  size?: number;
  color?: DotColor;
  accent?: DotColor;
}

const RAD = Math.PI / 180;

export function Globe({
  lat,
  lon,
  size = 120,
  color = 'ink',
  accent = 'orange',
  ...props
}: GlobeProps) {
  const c = size / 2;
  const r = c - 2;
  // Turned so the place sits a little off centre
  const lat0 = (lat / 2) * RAD;
  const lon0 = (lon - 25) * RAD;
  const project = (la: number, lo: number) => {
    const a = la * RAD;
    const b = lo * RAD - lon0;
    return {
      x: c + r * Math.cos(a) * Math.sin(b),
      y:
        c -
        r *
          (Math.cos(lat0) * Math.sin(a) -
            Math.sin(lat0) * Math.cos(a) * Math.cos(b)),
      near:
        Math.sin(lat0) * Math.sin(a) +
          Math.cos(lat0) * Math.cos(a) * Math.cos(b) >=
        0,
    };
  };
  const visible = (points: ReturnType<typeof project>[]) =>
    points
      .map(({ x, y, near }, i) =>
        near ? `${points[i - 1]?.near ? 'L' : 'M'}${round(x)} ${round(y)}` : ''
      )
      .join('');
  const grid = [
    ...[-60, -30, 0, 30, 60].map((la) =>
      visible(list(121, (i) => project(la, i * 3)))
    ),
    ...list(12, (i) => visible(list(61, (k) => project(k * 3 - 90, i * 30)))),
  ].join('');
  const place = project(lat, lon);
  return (
    <Drawing width={size} height={size} {...props}>
      <Line d={grid} color={color} weight={1} />
      <Ring x={c} y={c} r={r} color={color} />
      <Dot x={place.x} y={place.y} r={size / 28} color={accent} />
    </Drawing>
  );
}
