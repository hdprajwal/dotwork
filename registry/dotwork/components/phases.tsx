import {
  Drawing,
  Ring,
  TAU,
  list,
  paint,
  round,
  type DotColor,
  type DrawingProps,
} from '@/registry/dotwork/lib/dotwork';

export interface PhasesProps extends DrawingProps {
  count?: number;
  cols?: number;
  size?: number;
  color?: DotColor;
  /** The colour of the lit part. */
  lit?: DotColor;
}

// phase runs from 0 (new) through .5 (full) to 1
function litPath(r: number, phase: number) {
  const bend = round(Math.cos(phase * TAU) * r);
  return `M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${Math.abs(bend)} ${r} 0 0 ${bend > 0 ? 0 : 1} 0 ${-r}Z`;
}

export function Phases({
  count = 15,
  cols = 5,
  size = 216,
  color = 'ink',
  lit = 'blue',
  ...props
}: PhasesProps) {
  const step = size / cols;
  const r = round(step * 0.36);
  return (
    <Drawing width={size} height={Math.ceil(count / cols) * step} {...props}>
      {list(count, (i) => {
        const phase = i / Math.max(1, count - 1);
        const x = round(((i % cols) + 0.5) * step);
        const y = round((Math.floor(i / cols) + 0.5) * step);
        const half = phase > 0.5 ? 1 - phase : phase;
        return (
          <g key={i}>
            <Ring x={x} y={y} r={r} color={color} weight={1} />
            {half > 0.01 && (
              <path
                transform={`translate(${x} ${y})${phase > 0.5 ? ' scale(-1 1)' : ''}`}
                d={litPath(r, half)}
                fill={paint(lit)}
              />
            )}
          </g>
        );
      })}
    </Drawing>
  );
}
