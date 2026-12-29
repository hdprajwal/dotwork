import { Rows } from '@/registry/dotwork/components/rows';
import { Wave } from '@/registry/dotwork/components/wave';

export default function WaveDemo() {
  return (
    <Rows
      items={[
        { name: 'low', art: <Wave length={72} /> },
        { name: 'high', art: <Wave length={9} color="orange" /> },
      ]}
    />
  );
}
