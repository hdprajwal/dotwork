import { Bars } from '@/registry/dotwork/components/bars';

// Hours of daylight each week, 51 degrees north
const HOURS = Array.from({ length: 52 }, (_, week) => {
  const tilt = 0.409 * Math.sin(((week * 7 - 80) / 365) * 2 * Math.PI);
  return (24 / Math.PI) * Math.acos(-1.235 * Math.tan(tilt));
});

export default function BarsDemo() {
  return <Bars values={HOURS} pick={24} color="orange" accent="blue" />;
}
