import { Fill, fills } from '@/registry/dotwork/components/fill';

export default function FillDemo() {
  return (
    <div className="grid grid-cols-3 gap-2">
      {fills.map((kind) => (
        <Fill key={kind} kind={kind} color="blue" />
      ))}
    </div>
  );
}
