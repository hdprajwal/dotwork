export interface Prop {
  name: string;
  type: string;
  required: boolean;
  initial?: string;
  about?: string;
}

/**
 * Reads the props from a component's own source, so the docs can't go stale.
 * Expects `export interface XProps { ... }` and defaults in the signature.
 */
export function readProps(source: string): Prop[] {
  const body = source.match(
    /export interface \w+Props[^{]*\{\n([\s\S]*?)\n\}/
  )?.[1];
  if (!body) return [];
  const signature = source.match(
    /export function \w+\(\{([\s\S]*?)\n?\}: \w+Props\)/
  )?.[1];
  const members =
    /(?:^ {2}\/\*\*([\s\S]*?)\*\/\n)?^ {2}(\w+)(\?)?: ([\s\S]*?);$/gm;
  return [...body.matchAll(members)].map(([, about, name, optional, type]) => ({
    name,
    type: type.replace(/\s+/g, ' '),
    required: !optional,
    initial: signature?.match(
      new RegExp(`\\b${name}(?:: \\w+)? = (.+?),?(?:\\n|$)`)
    )?.[1],
    about: about?.replace(/\s*\n?\s*\*\s+/g, ' ').trim(),
  }));
}
