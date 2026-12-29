import { GROUPS } from '@/lib/catalog';
import { DESCRIPTION, NAME, SITE_URL, install, itemUrl } from '@/lib/site';

export const dynamic = 'force-static';

const list = GROUPS.map(
  (group) =>
    `## ${group.name}\n\n${group.items
      .map(
        (item) =>
          `- [${item.title}](${itemUrl(item.name)}): ${item.description}`
      )
      .join('\n')}`
).join('\n\n');

export const GET = () =>
  new Response(`# ${NAME}

> ${DESCRIPTION}

- If the project has no \`components.json\`, run \`npx shadcn@latest init\` first.
- Install one: \`${install(['bars'])}\`
- Install all: \`${install(['all'])}\`
- Needs React, Tailwind CSS 4 and the \`cn\` utility that shadcn adds.
- Import from \`@/components/dotwork/<name>\`. The export is the name in PascalCase: \`print-marks\` is \`PrintMarks\`.
- \`color\` and \`accent\` take \`ink\` (the text colour), \`teal\`, \`blue\`, \`orange\`, \`green\`, \`pink\` or any CSS colour.
- Components are hidden from screen readers unless you pass \`aria-label\`.
- They are meant to stay small, about 216px wide.
- Each link below is a JSON file with the full source and its props. A page with an example is at \`${SITE_URL}/<name>\`.

${list}
`);
