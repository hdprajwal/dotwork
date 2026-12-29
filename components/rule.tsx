import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** A name, a line, a value. Every heading on the site is one of these. */
export function Rule({
  children,
  value,
  className,
}: {
  children: ReactNode;
  value?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex min-h-10 items-center gap-2.5 whitespace-nowrap',
        className
      )}
    >
      {children}
      <span aria-hidden className="h-px min-w-4 flex-1 bg-current" />
      {value}
    </div>
  );
}
