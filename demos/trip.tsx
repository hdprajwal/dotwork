import { Barcode } from '@/registry/dotwork/components/barcode';
import { Trip } from '@/registry/dotwork/components/trip';

export default function TripDemo() {
  return (
    <Trip from="HND" to="CDG" at={0.6}>
      <Barcode text="HND-CDG" height={24} unit={1.125} />
    </Trip>
  );
}
