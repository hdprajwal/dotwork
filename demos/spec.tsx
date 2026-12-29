import { Glyph } from '@/registry/dotwork/components/glyph';
import { Spec } from '@/registry/dotwork/components/spec';
import { Tracks } from '@/registry/dotwork/components/tracks';

export default function SpecDemo() {
  return (
    <Spec
      title="Tomato"
      icon={<Glyph name="sun" size={20} />}
      value="40 seeds"
      items={[
        { name: 'Sow', value: 'March' },
        { name: 'Depth', value: '1 cm' },
        { name: 'Apart', value: '50 cm' },
        { name: 'Sun', value: '8 h a day' },
        { name: 'Pick', value: 'August', strong: true },
      ]}
      footer={
        <>
          <span>Jan</span>
          <Tracks
            width={144}
            span={12}
            rows={[{ start: 2, end: 8, color: 'green' }]}
          />
          <span>Dec</span>
        </>
      }
    />
  );
}
