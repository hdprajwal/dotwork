import type { Metadata } from 'next';
import Link from 'next/link';
import { Rule } from '@/components/rule';
import { Scatter } from '@/registry/dotwork/components/scatter';

export const metadata: Metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <div className="pt-12 pb-24 md:pt-16">
      <Rule value={<span>not found</span>}>
        <h1>404</h1>
      </Rule>
      <div className="flex justify-center py-24">
        <Scatter text="404" accent="orange" />
      </div>
      <div className="flex items-baseline justify-between gap-6">
        <p>There&apos;s nothing at this address.</p>
        <Link href="/" className="link">
          Home
        </Link>
      </div>
    </div>
  );
}
