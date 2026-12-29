import { Glyph, glyphs } from '@/registry/dotwork/components/glyph';

export default function GlyphDemo() {
  return (
    <div className="grid grid-cols-6 gap-x-4 gap-y-3.5">
      {glyphs.map((name) => (
        <Glyph key={name} name={name} />
      ))}
    </div>
  );
}
