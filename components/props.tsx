import type { Prop } from '@/lib/props';
import { Dots } from '@/registry/dotwork/components/dots';
import { Rule } from './rule';

const Mark = ({ required }: { required: boolean }) => (
  <Dots
    count={required ? 1 : 0}
    of={1}
    gap={10}
    r={required ? 3.5 : 4}
    color={required ? 'orange' : 'ink'}
    aria-label={required ? 'Required' : 'Optional'}
    className="shrink-0"
  />
);

export function Props({ props }: { props: Prop[] }) {
  return (
    <section>
      <Rule value={<span>{props.length}</span>}>
        <h2>Props</h2>
      </Rule>
      <dl className="grid gap-6 py-6">
        {props.map((prop) => (
          <div
            key={prop.name}
            className="grid gap-x-6 sm:grid-cols-[9rem_minmax(0,1fr)]"
          >
            <dt className="flex items-center gap-2.5 self-start">
              <Mark required={prop.required} />
              {prop.name}
            </dt>
            <dd className="pl-5 sm:pl-0">
              <span className="text-muted-foreground wrap-anywhere">
                {prop.type}
                {prop.initial && ` = ${prop.initial}`}
              </span>
              {prop.about && <p>{prop.about}</p>}
            </dd>
          </div>
        ))}
      </dl>
      {props.some((prop) => prop.required) && (
        <p aria-hidden className="flex items-center gap-2.5">
          <Mark required /> <span className="mr-4">Required</span>
          <Mark required={false} /> <span>Optional</span>
        </p>
      )}
    </section>
  );
}
