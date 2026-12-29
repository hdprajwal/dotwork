import { Pulse } from '@/registry/dotwork/components/pulse';
import { Rows } from '@/registry/dotwork/components/rows';

export default function PulseDemo() {
  return (
    <Rows
      items={[
        { name: 'whale', value: 10, art: <Pulse perMinute={10} count={1} /> },
        { name: 'human', value: 70, art: <Pulse perMinute={70} count={7} /> },
        { name: 'cat', value: 150, art: <Pulse perMinute={150} count={15} /> },
      ]}
    />
  );
}
