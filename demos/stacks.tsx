import { Stacks } from '@/registry/dotwork/components/stacks';

// Scrabble tiles, A to Z
const TILES = [
  9, 2, 2, 4, 12, 2, 3, 2, 9, 1, 1, 4, 2, 6, 8, 2, 1, 6, 4, 6, 4, 2, 2, 1, 2, 1,
];

export default function StacksDemo() {
  return <Stacks values={TILES} pick={4} gap={8} />;
}
