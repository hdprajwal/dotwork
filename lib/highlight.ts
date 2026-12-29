import { codeToTokensBase, createCssVariablesTheme } from 'shiki';

const theme = createCssVariablesTheme({ variablePrefix: '--code-' });

export type Language = 'tsx' | 'bash' | 'text';

/** Splits code into coloured pieces, line by line. Runs when the site is built. */
export const highlight = (code: string, lang: Language) =>
  codeToTokensBase(code, { lang, theme });
