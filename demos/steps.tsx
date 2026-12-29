import { Glyph } from '@/registry/dotwork/components/glyph';
import { Steps } from '@/registry/dotwork/components/steps';

export default function StepsDemo() {
  return (
    <Steps
      items={[
        { icon: <Glyph name="drop" color="pink" />, text: 'Mix' },
        { icon: <Glyph name="up" color="pink" />, text: 'Rise' },
        { icon: <Glyph name="turn" color="pink" />, text: 'Shape' },
        { icon: <Glyph name="heat" color="pink" />, text: 'Bake' },
      ]}
    />
  );
}
