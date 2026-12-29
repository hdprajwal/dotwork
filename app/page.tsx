import type { Metadata } from 'next';
import { Code } from '@/components/code';
import { Gallery } from '@/components/gallery';
import { Rule } from '@/components/rule';
import { Wordmark } from '@/components/wordmark';
import { DEMOS } from '@/demos';
import { GROUPS, ITEMS } from '@/lib/catalog';
import { PROMPT, install } from '@/lib/site';
import { Cycle } from '@/registry/dotwork/components/cycle';
import { Globe } from '@/registry/dotwork/components/globe';
import { Relief } from '@/registry/dotwork/components/relief';
import { Scatter } from '@/registry/dotwork/components/scatter';
import { Spec } from '@/registry/dotwork/components/spec';

export const metadata: Metadata = { alternates: { canonical: '/' } };

const moving = GROUPS.find((group) => group.name === 'Motion')!.items.length;

export default function Home() {
  const groups = GROUPS.map((group) => ({
    ...group,
    items: group.items.map((item) => {
      const Demo = DEMOS[item.name];
      return { ...item, art: <Demo /> };
    }),
  }));
  return (
    <Gallery
      groups={groups}
      intro={
        <div className="pb-28">
          <Rule value={<span>for React</span>}>
            <h1>Micrographics</h1>
          </Rule>
          <div className="flex items-center justify-between gap-10 pt-10">
            <Wordmark className="w-full lg:w-auto" />
            <Scatter
              text={String(ITEMS.length)}
              width={176}
              className="hidden overflow-visible lg:block"
            />
          </div>
          {/* On phones, three drawings in a row over a full-width label */}
          <div className="grid grid-cols-3 items-center gap-x-6 gap-y-10 pt-10 sm:flex sm:justify-between sm:pt-14">
            <Spec
              className="order-last col-span-3 w-full sm:order-none sm:w-54"
              title="Components"
              value={ITEMS.length}
              items={[
                { name: 'Animated', value: moving },
                { name: 'Needs', value: 'Tailwind 4' },
                { name: 'Adds', value: '0 packages' },
                { name: 'Licence', value: 'MIT' },
              ]}
            />
            <Globe lat={35.7} lon={139.7} size={128} />
            <Cycle at={0.4} />
            <Relief className="sm:hidden lg:block" />
          </div>
          <p className="pt-10">
            Small charts, clocks, icons and labels, made of dots and lines. Once
            installed, the code is yours to change.
          </p>
          <div className="grid gap-16 pt-16 lg:gap-20 lg:pt-20">
            <Code title="Install all" lang="bash" code={install(['all'])} />
            <Code title="Agent prompt" lang="text" code={PROMPT} />
          </div>
        </div>
      }
    />
  );
}
