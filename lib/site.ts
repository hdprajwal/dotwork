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

/** For pasting into a coding agent. */
export const PROMPT = `Add Dotwork to this project. It's a set of small charts, clocks, icons and labels for React, made of dots and lines.

1. Read ${SITE_URL}/llms.txt for the components and how to install them.
2. Look through this project, suggest two or three places where one would help, and ask me which to add.
3. Install only those, and use this project's real data.`;
