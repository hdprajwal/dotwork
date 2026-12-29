import {
  Dot,
  Drawing,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

// Seven dots square. o is cloud, w is warm, c is cold
const SKIES = {
  dawn: '....... ...w... .w...w. ..www.. w.www.w ooooooo .......',
  sun: '...w... .w...w. ..www.. w.www.w ..www.. .w...w. ...w...',
  part: '.....w. ..w.www ...wwww ..ooww. .oooow. oooooo. .......',
  cloud: '....... ..ooo.. .ooooo. ooooooo ooooooo ....... .......',
  moon: '..www.. .www... www.... www.... www...w .wwwww. ..www..',
  night: '....ww. ...ww.. ...ww.w ..oowww .oooow. oooooo. .......',
  wind: '....oo. ......o oooooo. ....... ooooo.. .....o. ...oo..',
  fog: '....... ooooooo ....... .ooooo. ....... ooooooo .......',
  drizzle: '..ooo.. .ooooo. ooooooo ....... .c.c.c. ....... .......',
  rain: '..ooo.. .ooooo. ooooooo ....... .c.c.c. c.c.c.. .......',
  storm: '..ooo.. .ooooo. ooooooo ...w... ..ww... ...w... ..w....',
  snow: '..ooo.. .ooooo. ooooooo ....... .c...c. ...c... .c...c.',
};

export type SkyName = keyof typeof SKIES;
export const skies = Object.keys(SKIES) as SkyName[];

export interface SkyProps extends DrawingProps {
  name: SkyName;
  size?: number;
  /** Clouds, wind and fog. */
  color?: DotColor;
  /** The sun, the moon and lightning. */
  warm?: DotColor;
  /** Rain and snow. */
  cold?: DotColor;
}

/** Just the dots, to place inside another drawing. */
export function SkyDots({
  name,
  x = 0,
  y = 0,
  size,
  color = 'ink',
  warm = 'orange',
  cold = 'blue',
}: Pick<SkyProps, 'name' | 'color' | 'warm' | 'cold'> & {
  x?: number;
  y?: number;
  size: number;
}) {
  const gap = size / 7;
  const inks: Record<string, DotColor> = { o: color, w: warm, c: cold };
  return SKIES[name]
    .split(' ')
    .flatMap((row, r) =>
      [...row].map(
        (ink, i) =>
          ink !== '.' && (
            <Dot
              key={`${r}-${i}`}
              x={x + (i + 0.5) * gap}
              y={y + (r + 0.5) * gap}
              r={gap * 0.4}
              color={inks[ink]}
            />
          )
      )
    );
}

export function Sky({
  name,
  size = 21,
  color,
  warm,
  cold,
  ...props
}: SkyProps) {
  return (
    <Drawing width={size} height={size} {...props}>
      <SkyDots name={name} size={size} color={color} warm={warm} cold={cold} />
    </Drawing>
  );
}
