'use client';

import Link from 'next/link';
import { useState, useSyncExternalStore, type ReactNode } from 'react';
import type { CatalogItem } from '@/lib/catalog';
import { Digits } from '@/registry/dotwork/components/digits';
import { Figure } from './figure';
import { PauseButton } from './motion-switch';
import { Rule } from './rule';
import { Search } from './search';
import { Toc, drawingId, groupId } from './toc';

interface GalleryGroup {
  name: string;
  items: (CatalogItem & { art: ReactNode })[];
}

const unwatched = () => () => {};

/** What's being searched for. Kept in the address, so going back restores it. */
function useQuery() {
  const saved = useSyncExternalStore(
    unwatched,
    () => new URLSearchParams(location.search).get('q') ?? '',
    () => ''
  );
  const [typed, setTyped] = useState<string>();
  const setQuery = (query: string) => {
    setTyped(query);
    history.replaceState(
      null,
      '',
      query ? `?q=${encodeURIComponent(query)}` : location.pathname
    );
  };
  return [typed ?? saved, setQuery] as const;
}

export function Gallery({
  groups,
  intro,
}: {
  groups: GalleryGroup[];
  intro: ReactNode;
}) {
  const [query, setQuery] = useQuery();
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (group: GalleryGroup, item: CatalogItem) => {
    const text =
      `${group.name} ${item.title} ${item.value} ${item.note} ${item.description}`.toLowerCase();
    return words.every((word) => text.includes(word));
  };
  const found = groups
    .map((group, i) => ({
      ...group,
      number: i + 1,
      items: group.items.filter((item) => matches(group, item)),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <div className="pt-12 pb-72 md:pt-16">
      {intro}
      <div className="grid grid-cols-[minmax(0,1fr)] pt-32 lg:grid-cols-[184px_576px] lg:justify-between">
        {found.length > 0 && (
          <Toc
            groups={found}
            className="sticky top-24 col-start-1 row-start-1 mt-1 hidden max-h-[calc(100dvh-7rem)] self-start overflow-y-auto lg:block"
          />
        )}
        <div className="min-w-0 lg:col-start-2">
          <Search
            query={query}
            onChange={setQuery}
            matches={groups.flatMap((group) =>
              group.items.map((item) => matches(group, item))
            )}
          />
          <nav
            aria-label="Groups"
            className="text-muted-foreground mt-6 flex flex-wrap gap-x-5 lg:hidden"
          >
            {found.map((group) => (
              <Link
                key={group.name}
                href={`#${groupId(group.name)}`}
                className="hover:text-foreground leading-9"
              >
                {group.name}
              </Link>
            ))}
          </nav>
          {found.length === 0 && <p className="py-16">Nothing found.</p>}
          {found.map((group) => (
            <section
              key={group.name}
              id={groupId(group.name)}
              className="-scroll-mt-64 pt-80 first-of-type:-scroll-mt-44 first-of-type:pt-60"
            >
              <Digits
                text={String(group.number).padStart(2, '0')}
                width={44}
                color="ink"
              />
              <Rule
                className="mt-4"
                value={
                  group.name === 'Motion' ? (
                    <PauseButton />
                  ) : (
                    <span>{group.items.length}</span>
                  )
                }
              >
                <h2>{group.name}</h2>
              </Rule>
              {group.items.map((item) => (
                <article
                  key={item.name}
                  id={drawingId(item.name)}
                  className="scroll-mt-0 pt-20 pb-28 last:pb-8"
                >
                  <Rule value={<span>{item.value}</span>}>
                    <h3>{item.title}</h3>
                  </Rule>
                  <Figure
                    note={item.note}
                    action={
                      <Link
                        href={`/${item.name}`}
                        aria-label={`${item.title} code`}
                        className="link"
                      >
                        Code
                      </Link>
                    }
                  >
                    {item.art}
                  </Figure>
                </article>
              ))}
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
