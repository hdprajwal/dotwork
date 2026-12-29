import Link from 'next/link';
import { REPO } from '@/lib/site';
import { Dot, Drawing, clamp, list } from '@/registry/dotwork/lib/dotwork';
import { Rule } from './rule';

const COLS = 57;
const ROWS = 8;
const GAP = 912 / COLS;

// How high the ground is at a column, from 0 to 1
const ground = (col: number) => {
  const x = col / (COLS - 1);
  return 0.42 + 0.26 * Math.sin(x * 7.4 + 0.6) + 0.12 * Math.sin(x * 17);
};

/** Hills of dots, larger the deeper they are, and a sun going down. */
function Sunset() {
  return (
    <Drawing width={912} height={ROWS * GAP}>
      {list(COLS * ROWS, (i) => {
        const col = i % COLS;
        const row = Math.floor(i / COLS);
        const deep = ground(col) - (ROWS - 1 - row) / ROWS;
        return deep > 0 ? (
          <Dot
            key={i}
            x={(col + 0.5) * GAP}
            y={(row + 0.5) * GAP}
            r={1 + 5 * clamp(deep / 0.75)}
          />
        ) : null;
      })}
      <Dot x={34.5 * GAP} y={3.5 * GAP} r={9} color="orange" />
    </Drawing>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-[960px] px-4 pb-12 sm:px-6">
      <Sunset />
      <Rule
        className="mt-6"
        value={
          <>
            <a href="/llms.txt" className="link leading-10">
              llms.txt
            </a>
            <a href="https://beui.dev/sounds" className="link ml-2 leading-10">
              beUI sounds
            </a>
            <a
              href={`https://github.com/${REPO}/blob/main/LICENSE`}
              aria-label="MIT licence"
              className="link ml-2 leading-10"
            >
              MIT
            </a>
          </>
        }
      >
        <Link href="#top" className="link leading-10">
          Top
        </Link>
      </Rule>
    </footer>
  );
}
