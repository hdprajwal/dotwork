# Dotwork

Micrographics for React: small charts, clocks, icons and labels, made of dots and
lines. 44 components, installed with
[shadcn](https://ui.shadcn.com), with no dependencies beyond Tailwind and the
`cn` utility.

See them all at [dotwork.hdprajwal.dev](https://dotwork.hdprajwal.dev).

![The word Dotwork in dots, above a bar chart, a globe, a cycle and a sunflower spiral](.github/preview.png)

## Install

You need Tailwind CSS 4 and a project set up with `npx shadcn@latest init`.

```bash
# One
npx shadcn@latest add https://dotwork.hdprajwal.dev/r/bars.json

# All of them
npx shadcn@latest add https://dotwork.hdprajwal.dev/r/all.json
```

Or add the registry once and use short names:

```bash
npx shadcn@latest registry add @dotwork=https://dotwork.hdprajwal.dev/r/{name}.json
npx shadcn@latest add @dotwork/bars
```

Components go in `components/dotwork`, and the code they share goes in `lib`.
The accent colours are added to your CSS for light and dark themes. The code is
yours to change after that.

## Use

```tsx
import { Bars } from '@/components/dotwork/bars';

<Bars values={[3, 5, 4, 8]} pick={3} aria-label="Sales, best in April" />;
```

- **Colour:** `color` and `accent` take `ink`, `teal`, `blue`, `orange`,
  `green`, `pink`, or any CSS colour. `ink` is the text colour.
- **Size:** they're meant to stay small. Most are 216px wide, and they shrink to
  fit a narrower space.
- **Screen readers:** components are hidden from them unless you pass an
  `aria-label`. Do that when the text nearby doesn't already say it.
- **Motion:** animated ones rest off screen and stay still for reduced motion.
  Pass `paused`, or wrap several in `DotworkMotion` from `lib/dotwork-motion`,
  to give people a pause button.
- **Server components:** everything but the animated ones renders with no
  client JavaScript.
- **Coding agents:** [llms.txt](https://dotwork.hdprajwal.dev/llms.txt) lists
  every component with its install address, and
  [the site](https://dotwork.hdprajwal.dev) has a prompt to paste.

## Work on it

You need Node 22.18 or later, and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:3100
pnpm test
pnpm typecheck
pnpm lint
pnpm build      # builds the registry, then the site
```

To add a component: write `registry/dotwork/components/<name>.tsx`, add a demo in
`demos/`, and list it in `demos/index.ts` and `lib/catalog.ts`. The props table
is read from the component's own source. Commit the `registry.json` that the
build writes.

Install commands use `https://dotwork.hdprajwal.dev`, or localhost in
development. To host your own copy, set `NEXT_PUBLIC_SITE_URL` to its address.

## Licence and credits

[MIT](LICENSE).

The demo site's interface sounds are from [beUI](https://beui.dev/sounds), also
MIT, with [their licence](lib/sounds/LICENSE). They live in `lib/sounds` and
aren't part of what the registry installs. The site's typeface is
[DM Mono](https://fonts.google.com/specimen/DM+Mono), under the Open Font
License.
