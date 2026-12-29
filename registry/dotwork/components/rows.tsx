import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface RowsProps {
  /** A name, a value, and the drawing under them. */
  items: { name: ReactNode; value?: ReactNode; art: ReactNode }[];
  className?: string;
}

export function Rows({ items, className }: RowsProps) {
  return (
    <div className={cn('grid w-full gap-3.5', className)}>
      {items.map(({ name, value, art }, i) => (
        <div key={i}>
          <div className="mb-1 flex justify-between">
            <span>{name}</span>
            <span>{value}</span>
          </div>
          {art}
        </div>
      ))}
    </div>
  );
}
