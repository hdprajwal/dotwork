import { Dots } from '@/registry/dotwork/components/dots';
import { Frame } from '@/registry/dotwork/components/frame';

export default function FrameDemo() {
  return (
    <Frame
      title="Water"
      value="6 of 8"
      notes={[
        {
          text: 'Drunk.',
          mark: <Dots count={1} gap={8} r={2.5} color="teal" />,
        },
        {
          text: 'To go.',
          mark: <Dots count={0} of={1} gap={8} r={3} color="teal" />,
        },
      ]}
    >
      <Dots count={6} of={8} gap={20} r={6} color="teal" />
    </Frame>
  );
}
