import {
  Drawing,
  Line,
  Ring,
  paint,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface PrintMarksProps extends DrawingProps {
  width?: number;
  height?: number;
  /** The inks in the colour bar. The first three make the overlap test. */
  colors?: DotColor[];
  color?: DotColor;
}

const CORNER = 10;

export function PrintMarks({
  width: w = 216,
  height: h = 120,
  colors = ['teal', 'pink', 'orange', 'green', 'blue'],
  color = 'ink',
  ...props
}: PrintMarksProps) {
  const target = (x: number, y: number) => (
    <>
      <Ring x={x} y={y} r={4} color={color} weight={1} />
      <Line d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`} color={color} weight={1} />
    </>
  );
  const m = CORNER;
  const crop = [
    `M${m} 0v${m - 4}M0 ${m}h${m - 4}`,
    `M${w - m} 0v${m - 4}M${w} ${m}h${4 - m}`,
    `M${m} ${h}v${4 - m}M0 ${h - m}h${m - 4}`,
    `M${w - m} ${h}v${4 - m}M${w} ${h - m}h${4 - m}`,
  ].join('');
  const rings = [
    [0, -8],
    [-9, 8],
    [9, 8],
  ];
  return (
    <Drawing width={w} height={h} {...props}>
      <Line d={crop} color={color} weight={1} />
      {target(w / 2, 8)}
      {target(8, h / 2)}
      {target(w - 8, h / 2)}
      {colors.map((ink, i) => (
        <rect
          key={i}
          x={w / 2 + (i - colors.length / 2) * m}
          y={h - m}
          width={m}
          height={m}
          fill={paint(ink)}
        />
      ))}
      {colors.slice(0, 3).map((ink, i) => (
        <Ring
          key={i}
          x={w / 2 + rings[i][0]}
          y={h / 2 + rings[i][1]}
          r={15}
          color={ink}
        />
      ))}
    </Drawing>
  );
}
