import {
  Dot,
  Drawing,
  isPicked,
  type DotColor,
  type DrawingProps,
  type Pick,
} from '@/registry/dotwork/lib/dotwork';

export interface CalendarProps extends DrawingProps {
  /** One value for each day. */
  values: number[];
  /** The first day, as YYYY-MM-DD. */
  from: string;
  /** The day to pick out: its index, or a test. */
  pick?: Pick;
  width?: number;
  color?: DotColor;
  accent?: DotColor;
}

const ROW = 10;

export function Calendar({
  values,
  from,
  pick,
  width = 216,
  color = 'teal',
  accent = 'orange',
  ...props
}: CalendarProps) {
  const start = Date.parse(from);
  const top = Math.max(...values) || 1;
  const gap = width / 31;
  const months = (date: Date) =>
    date.getUTCFullYear() * 12 + date.getUTCMonth();
  const first = months(new Date(start));
  const days = values.map((value, i) => {
    const date = new Date(start + i * 864e5);
    return { value, day: date.getUTCDate(), row: months(date) - first };
  });
  return (
    <Drawing
      width={width}
      height={((days.at(-1)?.row ?? 0) + 1) * ROW}
      {...props}
    >
      {days.map(({ value, day, row }, i) => (
        <Dot
          key={i}
          x={(day - 0.5) * gap}
          y={(row + 0.5) * ROW}
          r={value > 0 ? 0.6 + 2.6 * Math.sqrt(value / top) : 0.4}
          color={isPicked(pick, value, i) ? accent : color}
        />
      ))}
    </Drawing>
  );
}
