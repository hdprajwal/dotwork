import { Glyph } from '@/registry/dotwork/components/glyph';
import { Stamp } from '@/registry/dotwork/components/stamp';

export default function StampDemo() {
  return (
    <Stamp text="BAKED BY HAND • EVERY MORNING • ">
      <Glyph name="star" size={36} color="pink" />
    </Stamp>
  );
}
