import { Dots } from '@/registry/dotwork/components/dots';
import { Rows } from '@/registry/dotwork/components/rows';

export default function RowsDemo() {
  return (
    <Rows
      items={[
        {
          name: 'light',
          value: '4 h 20',
          art: <Dots count={260} per={10} color="teal" />,
        },
        {
          name: 'deep',
          value: '1 h 40',
          art: <Dots count={100} per={10} color="blue" />,
        },
        {
          name: 'dream',
          value: '2 h',
          art: <Dots count={120} per={10} color="orange" />,
        },
      ]}
    />
  );
}
