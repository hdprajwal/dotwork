import { Calendar } from '@/registry/dotwork/components/calendar';

// How full the moon is each day of 2026
const MOON = Array.from(
  { length: 365 },
  (_, day) => (1 - Math.cos(((day + 12.2) / 29.53) * 2 * Math.PI)) ** 2
);

export default function CalendarDemo() {
  return <Calendar from="2026-01-01" values={MOON} color="blue" />;
}
