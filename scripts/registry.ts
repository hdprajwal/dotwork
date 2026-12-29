// Writes registry.json from the catalogue. `shadcn build` then writes public/r.
import { readFileSync, writeFileSync } from 'node:fs';
import { ITEMS } from '../lib/catalog.ts';
import { PALETTE } from '../lib/palette.ts';
import { HOME } from '../lib/site.ts';

const ROOT = 'registry/dotwork';
const MOTION = 'dotwork-motion';

const lib = (name: string) => ({
  path: `${ROOT}/lib/${name}.tsx`,
  type: 'registry:lib',
  target: `@lib/${name}.tsx`,
});
const component = (name: string) => ({
  path: `${ROOT}/components/${name}.tsx`,
  type: 'registry:component',
  target: `@components/dotwork/${name}.tsx`,
});

// Every item carries the shared files, so it installs from any address
const read = (name: string) =>
  readFileSync(`${ROOT}/components/${name}.tsx`, 'utf8');
const uses = (name: string, file: string) =>
  read(name).includes(`lib/${file}'`);
// Along with any other components it's built from
const parts = (name: string) => [
  name,
  ...[...read(name).matchAll(/dotwork\/components\/([\w-]+)'/g)].map(
    ([, part]) => part
  ),
];
const shared = (names: string[]) =>
  names.some((name) => uses(name, MOTION))
    ? [lib('dotwork'), lib(MOTION)]
    : names.some((name) => uses(name, 'dotwork'))
      ? [lib('dotwork')]
      : [];

const cssVars = {
  theme: Object.fromEntries(
    Object.keys(PALETTE.light).map((name) => [
      `color-${name}`,
      `var(--${name})`,
    ])
  ),
  ...PALETTE,
};

const entry = (
  name: string,
  title: string,
  description: string,
  names: string[]
) => {
  const libs = shared(names);
  return {
    name,
    type: 'registry:component',
    title,
    description,
    ...(libs.length > 0 && { cssVars }),
    files: [...names.map(component), ...libs],
  };
};

const registry = {
  $schema: 'https://ui.shadcn.com/schema/registry.json',
  name: 'dotwork',
  homepage: HOME,
  items: [
    entry(
      'all',
      'Everything',
      `All ${ITEMS.length} components.`,
      ITEMS.map((item) => item.name)
    ),
    ...ITEMS.map((item) =>
      entry(item.name, item.title, item.description, parts(item.name))
    ),
  ],
};

writeFileSync('registry.json', `${JSON.stringify(registry, null, 2)}\n`);
console.log(`registry.json: ${registry.items.length} items`);
