'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface TocGroup {
  name: string;
  items: { name: string; title: string }[];
}

export const drawingId = (name: string) => `drawing-${name}`;
export const groupId = (name: string) => name.toLowerCase();

// How far down the screen a drawing has to be to count as the one you're on
const LINE = 260;

/** The drawing you're on. A clicked link stays current until you scroll. */
function useCurrent(names: string) {
  const [current, setCurrent] = useState<string>();
  const [clicked, setClicked] = useState<string>();
  // Until you do something, groups open at once, so coming back doesn't slide
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    let watch: IntersectionObserver;
    const start = () => {
      watch?.disconnect();
      const first = document.getElementById(drawingId(names.split(',')[0]));
      watch = new IntersectionObserver(
        (entries) => {
          const here = entries.find((entry) => entry.isIntersecting);
          if (here) setCurrent(here.target.id);
          // Above them all, as after a jump to the top, it's the first
          else if (first && first.getBoundingClientRect().top > LINE)
            setCurrent(first.id);
        },
        { rootMargin: `-${LINE}px 0px ${LINE + 1 - innerHeight}px 0px` }
      );
      for (const name of names.split(',')) {
        const element = document.getElementById(drawingId(name));
        if (element) watch.observe(element);
      }
    };
    const release = () => {
      setClicked(undefined);
      setMoved(true);
    };
    const events = ['wheel', 'touchmove', 'keydown', 'popstate'] as const;
    start();
    addEventListener('resize', start);
    for (const name of events)
      addEventListener(name, release, { passive: true });
    return () => {
      watch.disconnect();
      removeEventListener('resize', start);
      for (const name of events) removeEventListener(name, release);
    };
  }, [names]);

  return { current: clicked ?? current, setClicked, moved };
}

/** Each group has a row of dots. The group you're in opens to show names. */
export function Toc({
  groups,
  className,
}: {
  groups: TocGroup[];
  className?: string;
}) {
  const items = groups.flatMap((group) => group.items);
  const { current, setClicked, moved } = useCurrent(
    items.map((item) => item.name).join()
  );
  const at = Math.max(
    0,
    items.findIndex((item) => drawingId(item.name) === current)
  );

  return (
    <nav aria-label="Components" className={className}>
      <ul>
        {groups.map((group) => {
          const open = group.items.includes(items[at]);
          return (
            <li key={group.name}>
              <Link
                href={`#${groupId(group.name)}`}
                onClick={() => setClicked(drawingId(group.items[0].name))}
                className={cn(
                  'hover:text-foreground flex h-8 items-center justify-between transition-colors',
                  !open && 'text-muted-foreground'
                )}
              >
                {group.name}
                <span aria-hidden className="flex gap-1">
                  {group.items.map((item) => {
                    const index = items.indexOf(item);
                    return (
                      <span
                        key={item.name}
                        className={cn(
                          'size-1.5 rounded-full border border-current',
                          index < at && 'bg-current',
                          index === at &&
                            'border-(--dot-orange) bg-(--dot-orange)'
                        )}
                      />
                    );
                  })}
                </span>
              </Link>
              <div
                inert={!open}
                className={cn(
                  'grid',
                  moved &&
                    'transition-[grid-template-rows] duration-200 motion-reduce:transition-none',
                  open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                )}
              >
                <ul className="overflow-hidden">
                  {group.items.map((item) => {
                    const here = item === items[at];
                    return (
                      <li key={item.name} className="last:pb-4">
                        <Link
                          href={`#${drawingId(item.name)}`}
                          onClick={() => setClicked(drawingId(item.name))}
                          aria-current={here ? 'location' : undefined}
                          className={cn(
                            'hover:text-foreground flex h-7 items-center pl-4 transition-colors focus-visible:-outline-offset-2',
                            !here && 'text-muted-foreground'
                          )}
                        >
                          {item.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
