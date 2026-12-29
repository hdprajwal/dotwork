import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import {
  Drawing,
  Line,
  clamp,
  list,
  paint,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface TripProps extends DrawingProps {
  /** Where it starts. Short codes fit best. */
  from: string;
  to: string;
  /** How far along, from 0 to 1. */
  at?: number;
  /** Goes below the line. Made for a small barcode. */
  children?: ReactNode;
  color?: DotColor;
  accent?: DotColor;
}

const START = 6;
const END = 210;

export function Trip({
  from,
  to,
  at = 0,
  children,
  color = 'ink',
  accent = 'blue',
  className,
  style,
  'aria-label': label,
}: TripProps) {
  const done = clamp(at);
  const here = round(START + done * (END - START));
  const ahead = list(Math.ceil((END - 12 - here) / 5), (i) =>
    round(here + 8 + i * 5)
  );
  return (
    <div
      className={cn(
        'flex w-54 max-w-full flex-col items-center gap-3',
        className
      )}
      style={style}
    >
      <div
        aria-hidden
        className="flex w-full justify-between gap-3 text-3xl leading-none tracking-tighter"
      >
        <span>{from}</span>
        <span>{to}</span>
      </div>
      <Drawing
        width={216}
        height={16}
        className="w-full"
        aria-label={
          label ?? `${from} to ${to}, ${Math.round(done * 100)}% of the way`
        }
      >
        <Line
          d={ahead.map((p) => `M${p} 8h0`).join('')}
          color={color}
          weight={1.5}
        />
        <Line d={`M${START} 8H${here}`} color={accent} weight={1.5} />
        {[START, END].map((x) => (
          <circle
            key={x}
            cx={x}
            cy={8}
            r={4}
            fill={x <= here ? paint(accent) : 'var(--background)'}
            stroke={paint(x <= here ? accent : color)}
            strokeWidth={1.25}
          />
        ))}
        {done > 0 && done < 1 && (
          <Line d={`M${here} 1V15`} color={accent} weight={2} />
        )}
      </Drawing>
      {children}
    </div>
  );
}
