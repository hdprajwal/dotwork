import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface FrameProps {
  title: ReactNode;
  value?: ReactNode;
  /** The drawing. */
  children: ReactNode;
  /** Short captions, each with a small drawing as its key. */
  notes?: { text: ReactNode; mark?: ReactNode }[];
  className?: string;
}

export function Frame({
  title,
  value,
  children,
  notes = [],
  className,
}: FrameProps) {
  return (
    <figure className={cn('w-54 max-w-full', className)}>
      <div className="flex items-center gap-2 whitespace-nowrap">
        <span>{title}</span>
        <span className="h-px flex-1 bg-current" />
        {value !== undefined && <span>{value}</span>}
      </div>
      <div className="py-5">{children}</div>
      {notes.length > 0 && (
        <figcaption>
          {notes.map(({ text, mark }, i) => (
            <div key={i} className="flex items-center gap-2">
              {text}
              {mark}
            </div>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
