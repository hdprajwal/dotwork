import { readFileSync, readdirSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { DEMOS } from '@/demos';
import { ITEMS } from '@/lib/catalog';
import { PALETTE } from '@/lib/palette';
import { readProps } from '@/lib/props';
import { componentsIn, demoSource } from '@/lib/source';
import { Barcode } from '@/registry/dotwork/components/barcode';
import { Bars } from '@/registry/dotwork/components/bars';
import { Dots } from '@/registry/dotwork/components/dots';
import { Links } from '@/registry/dotwork/components/links';
import { align } from '@/registry/dotwork/components/match';
import { Stacks } from '@/registry/dotwork/components/stacks';
import { Weather } from '@/registry/dotwork/components/weather';
import { toMatrix } from '@/registry/dotwork/lib/dotwork';

const names = ITEMS.map((item) => item.name);
const count = (html: string, tag: string) => html.split(`<${tag} `).length - 1;

describe('catalogue', () => {
  it('lists every component once', () => {
    const files = readdirSync('registry/dotwork/components').map((file) =>
      file.replace('.tsx', '')
    );
    expect([...names].sort()).toEqual(files.sort());
    expect(Object.keys(DEMOS).sort()).toEqual([...names].sort());
  });

  it('uses the same colours as the site', () => {
    const css = readFileSync('app/globals.css', 'utf8');
    for (const theme of Object.values(PALETTE))
      for (const [name, value] of Object.entries(theme))
        expect(css).toContain(`--${name}: ${value};`);
  });
});

describe.each(names)('%s', (name) => {
  const html = renderToStaticMarkup(createElement(DEMOS[name]));

  it('renders on the server with real numbers', () => {
    expect(html).toContain('<svg');
    expect(html).not.toMatch(/NaN|undefined|Infinity/);
  });

  it('documents its props', () => {
    const source = readFileSync(
      `registry/dotwork/components/${name}.tsx`,
      'utf8'
    );
    const declared = source
      .match(/export interface \w+Props[^{]*\{\n([\s\S]*?)\n\}/)![1]
      .match(/^ {2}\w+\??:/gm)!;
    expect(readProps(source)).toHaveLength(declared.length);
  });
});

describe('details', () => {
  it('finds every component an example needs', async () => {
    expect(componentsIn(await demoSource('spec'))).toEqual([
      'glyph',
      'spec',
      'tracks',
    ]);
  });

  it('counts dots exactly', () => {
    const html = renderToStaticMarkup(<Dots count={7} of={10} />);
    expect(count(html, 'circle')).toBe(10);
    expect(html.match(/stroke="currentColor"/g)).toHaveLength(3);
  });

  it('shrinks the top dot to show what is left over', () => {
    const html = renderToStaticMarkup(<Stacks values={[25]} per={10} />);
    expect(count(html, 'circle')).toBe(3);
  });

  it('survives empty and zero data', () => {
    for (const element of [
      <Bars key="a" values={[]} />,
      <Bars key="b" values={[0, 0]} />,
      <Stacks key="c" values={[]} />,
      <Stacks key="d" values={[0]} />,
      <Dots key="e" count={0} />,
      <Weather key="f" days={[]} />,
      <Weather key="g" days={[{ name: 'Mo', sky: 'sun', low: 5, high: 5 }]} />,
    ])
      expect(renderToStaticMarkup(element)).not.toMatch(/NaN|Infinity/);
  });

  it('skips links to names that are not listed', () => {
    const html = renderToStaticMarkup(
      <Links
        left={['a']}
        right={['b']}
        pairs={[
          ['a', 'b'],
          ['a', 'x'],
        ]}
      />
    );
    expect(count(html, 'path')).toBe(1);
  });

  it('lines up a missing letter', () => {
    expect(align('projcts', 'projects').filter(([a]) => a === '')).toEqual([
      ['', 'e'],
    ]);
  });

  it('says which character it cannot draw', () => {
    expect(() => toMatrix('4x')).toThrow('"x"');
    expect(() => renderToStaticMarkup(<Barcode text="A*B" />)).toThrow('"*"');
  });

  it('is named for screen readers only when given a label', () => {
    expect(renderToStaticMarkup(<Dots count={3} />)).toContain('aria-hidden');
    const html = renderToStaticMarkup(
      <Dots count={3} aria-label="3 of 5 done" />
    );
    expect(html).toContain('role="img"');
    expect(html).not.toContain('aria-hidden');
  });
});
