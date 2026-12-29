import { Tree } from '@/registry/dotwork/components/tree';

export default function TreeDemo() {
  return (
    <Tree
      root="strings"
      items={['violin', 'viola', 'cello', 'bass', 'harp']}
      open="guitar"
    />
  );
}
