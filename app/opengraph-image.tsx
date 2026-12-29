import { ImageResponse } from 'next/og';
import type { ReactElement } from 'react';
import { Wordmark } from '@/components/wordmark';
import { PALETTE } from '@/lib/palette';
import { DESCRIPTION, NAME } from '@/lib/site';
import { Bars } from '@/registry/dotwork/components/bars';
import { Cycle } from '@/registry/dotwork/components/cycle';
import { Globe } from '@/registry/dotwork/components/globe';
import { Seeds } from '@/registry/dotwork/components/seeds';

export const alt = `${NAME}. ${DESCRIPTION}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The image has no stylesheet, so its colours are spelled out
const INK = '#e6e9e7';
const GROUND = '#131517';
const { dark } = PALETTE;

const daylight = Array.from(
  { length: 36 },
  (_, i) => 12.2 - 4.4 * Math.cos(((i + 1) / 36) * 2 * Math.PI)
);

// The renderer can't run components inside an <svg>, so hand it finished ones
async function toImage(drawing: ReactElement, width: number, height: number) {
  const { renderToStaticMarkup } = await import('react-dom/server');
  const svg = renderToStaticMarkup(drawing).replace(
    '<svg',
    '<svg xmlns="http://www.w3.org/2000/svg"'
  );
  const src = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
  return <img alt="" src={src} width={width} height={height} />;
}

export default async function Image() {
  const accent = dark['dot-orange'];
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        padding: '110px 108px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: GROUND,
      }}
    >
      {await toImage(
        <Wordmark gap={24} color={INK} accent={accent} />,
        984,
        168
      )}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        {await toImage(
          <Bars
            values={daylight}
            pick={17}
            color={dark['dot-blue']}
            accent={accent}
          />,
          270,
          100
        )}
        {await toImage(
          <Globe lat={35.7} lon={139.7} color={INK} accent={accent} />,
          150,
          150
        )}
        {await toImage(
          <Cycle at={0.4} color={dark['dot-teal']} accent={accent} />,
          150,
          150
        )}
        {await toImage(<Seeds color={INK} />, 150, 150)}
      </div>
    </div>,
    size
  );
}
