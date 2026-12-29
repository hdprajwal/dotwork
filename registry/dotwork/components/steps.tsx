import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface StepsProps {
  items: { icon: ReactNode; text: ReactNode }[];
  className?: string;
}

export function Steps({ items, className }: StepsProps) {
  return (
    <ol className={cn('grid w-full gap-2.5', className)}>
      {items.map(({ icon, text }, i) => (
        <li key={i} className="flex items-center gap-3">
          <span aria-hidden className="w-5">
            {String(i + 1).padStart(2, '0')}
          </span>
          {icon}
          <span>{text}</span>
        </li>
      ))}
    </ol>
  );
}
