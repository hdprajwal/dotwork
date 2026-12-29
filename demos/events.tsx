import { Events } from '@/registry/dotwork/components/events';

// Minutes after falling asleep, and how long each dream lasts
const DREAMS = [
  { at: 88, size: 8 },
  { at: 182, size: 20 },
  { at: 276, size: 24 },
  { at: 370, size: 28 },
  { at: 460, size: 40 },
];

export default function EventsDemo() {
  return <Events items={DREAMS} span={480} per={4} />;
}
