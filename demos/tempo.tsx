import { Rows } from '@/registry/dotwork/components/rows';
import { Tempo } from '@/registry/dotwork/components/tempo';

export default function TempoDemo() {
  return (
    <Rows
      items={[
        { name: 'walk', value: 110, art: <Tempo perMinute={110} /> },
        { name: 'run', value: 170, art: <Tempo perMinute={170} /> },
        { name: 'sprint', value: 260, art: <Tempo perMinute={260} /> },
      ]}
    />
  );
}
