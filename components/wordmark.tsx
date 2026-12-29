import {
  Dot,
  Drawing,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

const LETTERS = {
  D: '11110 10001 10001 10001 10001 10001 11110',
  O: '01110 10001 10001 10001 10001 10001 01110',
  T: '11111 00100 00100 00100 00100 00100 00100',
  W: '10001 10001 10001 10101 10101 11011 10001',
  R: '11110 10001 10001 11110 10100 10010 10001',
  K: '10001 10010 10100 11000 10100 10010 10001',
};
const NAME = ['D', 'O', 'T', 'W', 'O', 'R', 'K'] as const;
const COLS = NAME.length * 6 - 1;

/** The name on a dot matrix, with its first O picked out. */
export function Wordmark({
  gap = 16,
  color = 'ink',
  accent = 'orange',
  ...props
}: DrawingProps & { gap?: number; color?: DotColor; accent?: DotColor }) {
  return (
    <Drawing width={COLS * gap} height={7 * gap} {...props}>
      {NAME.flatMap((letter, l) =>
        LETTERS[letter]
          .split(' ')
          .flatMap((row, y) =>
            [...row].map((on, x) => (
              <Dot
                key={`${l}-${x}-${y}`}
                x={(l * 6 + x + 0.5) * gap}
                y={(y + 0.5) * gap}
                r={gap * (on === '1' ? 0.375 : 0.075)}
                color={on === '1' && l === 1 ? accent : color}
              />
            ))
          )
      )}
    </Drawing>
  );
}
