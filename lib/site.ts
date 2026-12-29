export const NAME = 'Dotwork';
export const DESCRIPTION =
  'Micrographics for React. Small charts, icons and labels made of dots and lines, installed with shadcn.';
export const REPO = 'hdprajwal/dotwork';
export const HOME = 'https://dotwork.hdprajwal.dev';

/** Where the registry is served. Install commands are built from this. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NODE_ENV === 'production' ? HOME : 'http://localhost:3100');

export const itemUrl = (name: string) => `${SITE_URL}/r/${name}.json`;
export const install = (names: string[]) =>
  `npx shadcn@latest add ${names.map(itemUrl).join(' ')}`;
