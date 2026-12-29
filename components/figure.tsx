import type { ReactNode } from 'react';

/** A drawing at its real size, with its caption and a link under it. */
export function Figure({
  children,
  note,
  action,
}: {
  children: ReactNode;
  note: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="pt-10">
      <div className="w-54 max-w-full text-xs *:min-w-0">{children}</div>
      <div className="flex items-baseline justify-between gap-6 pt-10">
        <p>{note}</p>
        {action}
      </div>
    </div>
  );
}
