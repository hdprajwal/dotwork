import { Range } from '@/registry/dotwork/components/range';
import { Rows } from '@/registry/dotwork/components/rows';

export default function RangeDemo() {
  return (
    <Rows
      items={[
        {
          name: 'newborn',
          value: '14 to 17',
          art: <Range min={14} max={17} />,
        },
        { name: 'child', value: '9 to 11', art: <Range min={9} max={11} /> },
        { name: 'adult', value: '7 to 9', art: <Range min={7} max={9} /> },
      ]}
    />
  );
}
