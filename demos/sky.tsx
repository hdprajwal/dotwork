import { Sky, skies } from '@/registry/dotwork/components/sky';

export default function SkyDemo() {
  return (
    <div className="grid grid-cols-4 gap-x-8 gap-y-6">
      {skies.map((name) => (
        <Sky key={name} name={name} size={28} />
      ))}
    </div>
  );
}
