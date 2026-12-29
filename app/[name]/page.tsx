import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Code } from '@/components/code';
import { Props } from '@/components/props';
import { Rule } from '@/components/rule';
import { Figure } from '@/components/figure';
import { PauseButton } from '@/components/motion-switch';
import { DEMOS } from '@/demos';
import { GROUPS, ITEMS } from '@/lib/catalog';
import { readProps } from '@/lib/props';
import { install } from '@/lib/site';
import { componentSource, componentsIn, demoSource } from '@/lib/source';
import { Dots } from '@/registry/dotwork/components/dots';

type PageProps = { params: Promise<{ name: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ITEMS.map(({ name }) => ({ name }));

const find = (name: string) => ITEMS.find((item) => item.name === name);

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const item = find((await params).name);
  if (!item) return {};
  return {
    title: item.title,
    description: `${item.description} A React micrographic, installed with shadcn.`,
    alternates: { canonical: `/${item.name}` },
  };
}

export default async function ComponentPage({ params }: PageProps) {
  const item = find((await params).name);
  if (!item) notFound();
  const Demo = DEMOS[item.name];
  const [demo, source] = await Promise.all([
    demoSource(item.name),
    componentSource(item.name),
  ]);
  const props = readProps(source);
  const moves = source.startsWith("'use client'");
  const index = ITEMS.indexOf(item);
  const group = GROUPS.find((group) => group.items.includes(item));
  const previous = ITEMS[index - 1];
  const next = ITEMS[index + 1];
  return (
    <div className="pt-12 pb-24 md:pt-16">
      <Rule value={moves ? <PauseButton /> : <span>{group?.name}</span>}>
        <h1>{item.title}</h1>
      </Rule>
      <Figure note={item.description}>
        <Demo />
      </Figure>
      <div className="grid min-w-0 gap-32 pt-32">
        <Code
          title="Install"
          lang="bash"
          code={install([...new Set([item.name, ...componentsIn(demo)])])}
        />
        <Code title="Use" code={demo} />
        <Props props={props} />
        <Code title="Source" code={source} />
        <nav aria-label="More components">
          <Dots
            count={index + 1}
            of={ITEMS.length}
            gap={912 / ITEMS.length}
            r={2.5}
            width={912.5}
            className="mb-4"
          />
          <Rule
            value={
              next && (
                <Link href={`/${next.name}`} className="link leading-10">
                  {next.title}
                </Link>
              )
            }
          >
            {previous && (
              <Link href={`/${previous.name}`} className="link leading-10">
                {previous.title}
              </Link>
            )}
          </Rule>
        </nav>
      </div>
    </div>
  );
}
