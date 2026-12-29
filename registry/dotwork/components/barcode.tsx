import {
  Drawing,
  paint,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface BarcodeProps extends DrawingProps {
  /** A to Z, 0 to 9, space, dash and dot. */
  text: string;
  height?: number;
  /** The width of a thin bar. */
  unit?: number;
  color?: DotColor;
  /**
   * Black bars on a white label, in every theme. Scanners need dark bars on
   * light, so use this if someone will scan it.
   */
  label?: boolean;
}

// Code 39: nine bars and gaps for each character, wide or narrow
const CODE39: Record<string, string> = Object.fromEntries(
  (
    '0nnnwwnwnn 1wnnwnnnnw 2nnwwnnnnw 3wnwwnnnnn 4nnnwwnnnw 5wnnwwnnnn ' +
    '6nnwwwnnnn 7nnnwnnwnw 8wnnwnnwnn 9nnwwnnwnn Awnnnnwnnw Bnnwnnwnnw ' +
    'Cwnwnnwnnn Dnnnnwwnnw Ewnnnwwnnn Fnnwnwwnnn Gnnnnnwwnw Hwnnnnwwnn ' +
    'Innwnnwwnn Jnnnnwwwnn Kwnnnnnnww Lnnwnnnnww Mwnwnnnnwn Nnnnnwnnww ' +
    'Ownnnwnnwn Pnnwnwnnwn Qnnnnnnwww Rwnnnnnwwn Snnwnnnwwn Tnnnnwnwwn ' +
    'Uwwnnnnnnw Vnwwnnnnnw Wwwwnnnnnn Xnwnnwnnnw Ywwnnwnnnn Znwwnwnnnn ' +
    '*nwnnwnwnn -nwnnnnwnw .wwnnnnwnn'
  )
    .split(' ')
    .map((code) => [code[0], code.slice(1)])
);
CODE39[' '] = 'nwwnnnwnn';

function toBars(text: string, unit: number, height: number) {
  let x = 0;
  let d = '';
  for (const char of `*${text.toUpperCase()}*`) {
    if (!CODE39[char] || (char === '*' && text.includes('*')))
      throw new Error(`Code 39 can't hold "${char}"`);
    [...CODE39[char]].forEach((size, i) => {
      const w = unit * (size === 'w' ? 2.5 : 1);
      if (i % 2 === 0) d += `M${round(x)} 0h${w}v${height}h${-w}z`;
      x += w;
    });
    x += unit;
  }
  return { d, width: x - unit };
}

export function Barcode({
  text,
  height = 40,
  unit = 1.5,
  color = 'ink',
  label = false,
  ...props
}: BarcodeProps) {
  const bars = toBars(text, unit, height);
  const quiet = label ? unit * 10 : 0;
  const width = bars.width + quiet * 2;
  const tall = height + quiet * 1.2;
  return (
    <Drawing width={width} height={tall} {...props}>
      {label && <rect width={width} height={tall} fill="#fff" />}
      <path
        transform={`translate(${quiet} ${round(quiet * 0.6)})`}
        d={bars.d}
        fill={label ? '#111' : paint(color)}
      />
    </Drawing>
  );
}
