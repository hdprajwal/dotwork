import { readFile } from 'node:fs/promises';
import path from 'node:path';

const read = (...parts: string[]) =>
  readFile(path.join(process.cwd(), ...parts), 'utf8');

// Show the paths people will have after installing
const installed = (code: string) =>
  code
    .replaceAll('@/registry/dotwork/components/', '@/components/dotwork/')
    .replaceAll('@/registry/dotwork/lib/', '@/lib/');

export const demoSource = async (name: string) =>
  installed(await read('demos', `${name}.tsx`));

export const componentSource = async (name: string) =>
  installed(await read('registry/dotwork/components', `${name}.tsx`));

/** The components an example imports, so its install command covers them all. */
export const componentsIn = (code: string) =>
  [...code.matchAll(/@\/components\/dotwork\/([\w-]+)'/g)].map(
    ([, name]) => name
  );
