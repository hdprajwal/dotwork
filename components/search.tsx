import { Dot, Drawing } from '@/registry/dotwork/lib/dotwork';

/** The line under the box is one dot for each drawing. Matches are large. */
export function Search({
  query,
  onChange,
  matches,
}: {
  query: string;
  onChange: (query: string) => void;
  matches: boolean[];
}) {
  const count = matches.filter(Boolean).length;
  return (
    // The dots show focus, in place of a ring around the box
    <div className="[&:has(input:focus)>svg]:text-(--dot-orange)">
      <div className="flex items-center gap-2.5">
        <input
          type="search"
          value={query}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Find a component"
          aria-label="Find a component"
          className="placeholder:text-muted-foreground h-10 min-w-0 flex-1 caret-(--dot-orange) outline-none [&::-webkit-search-cancel-button]:appearance-none"
        />
        <span role="status">
          {count} <span className="sr-only">found</span>
        </span>
      </div>
      <Drawing width={576} height={8} className="w-full">
        {matches.map((match, i) => (
          <Dot
            key={i}
            x={(i + 0.5) * (576 / matches.length)}
            y={4}
            r={match ? 2 : 0.6}
            color={match && query ? 'orange' : 'ink'}
          />
        ))}
      </Drawing>
    </div>
  );
}
