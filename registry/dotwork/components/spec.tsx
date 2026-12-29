import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface SpecProps {
  title: ReactNode;
  /** Goes before the title. */
  icon?: ReactNode;
  /** Goes at the end of the title line. */
  value?: ReactNode;
  /** A name and a value on each line. `strong` picks one out. */
  items: { name: ReactNode; value: ReactNode; strong?: boolean }[];
  /** The strip along the bottom. Its children are spread to the edges. */
  footer?: ReactNode;
  className?: string;
}

export function Spec({
  title,
  icon,
  value,
  items,
  footer,
  className,
}: SpecProps) {
  return (
    <div
      className={cn(
        'w-54 max-w-full text-[10px] leading-none tracking-wider uppercase',
        className
      )}
    >
      <div className="flex items-center gap-2 border-b border-current pb-2.5">
        {icon}
        <span className="text-lg leading-none tracking-tight">{title}</span>
        {value !== undefined && <span className="ml-auto">{value}</span>}
      </div>
      <dl className="grid gap-2 py-3">
        {items.map(({ name, value, strong }, i) => (
          <div key={i} className="flex gap-1.5">
            <dt>{name}</dt>
            <dd
              className={cn(
                'flex flex-1 gap-1.5 before:flex-1 before:border-b before:border-dotted before:border-current',
                strong && 'font-bold'
              )}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {footer && (
        <div className="flex items-center justify-between border-t border-current pt-2.5">
          {footer}
        </div>
      )}
    </div>
  );
}
