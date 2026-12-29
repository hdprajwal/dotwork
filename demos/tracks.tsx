import { Rows } from '@/registry/dotwork/components/rows';
import { Tracks } from '@/registry/dotwork/components/tracks';

export default function TracksDemo() {
  return (
    <Rows
      items={[
        {
          name: 'roast',
          value: 90,
          art: (
            <Tracks span={90} rows={[{ start: 0, end: 90, color: 'orange' }]} />
          ),
        },
        {
          name: 'potatoes',
          value: 60,
          art: (
            <Tracks span={90} rows={[{ start: 30, end: 90, color: 'teal' }]} />
          ),
        },
        {
          name: 'gravy',
          value: 15,
          art: (
            <Tracks span={90} rows={[{ start: 75, end: 90, color: 'pink' }]} />
          ),
        },
      ]}
    />
  );
}
