import { Links } from '@/registry/dotwork/components/links';

export default function LinksDemo() {
  return (
    <Links
      left={['pesto', 'salsa', 'pizza']}
      right={['basil', 'tomato', 'garlic', 'cheese']}
      pairs={[
        ['pesto', 'basil'],
        ['pesto', 'garlic'],
        ['pesto', 'cheese'],
        ['salsa', 'tomato'],
        ['salsa', 'garlic'],
        ['pizza', 'basil'],
        ['pizza', 'tomato'],
        ['pizza', 'cheese'],
      ]}
    />
  );
}
