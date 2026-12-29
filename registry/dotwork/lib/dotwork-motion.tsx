'use client';

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  type ReactNode,
} from 'react';
import { Drawing, type DrawingProps } from '@/registry/dotwork/lib/dotwork';

const Paused = createContext(false);

/** Pauses every moving drawing inside it. */
export function DotworkMotion({
  paused,
  children,
}: {
  paused: boolean;
  children: ReactNode;
}) {
  return <Paused.Provider value={paused}>{children}</Paused.Provider>;
}

export interface MotionProps extends DrawingProps {
  /** Holds the drawing still. */
  paused?: boolean;
}

/** One dot (cx, cy, r) or line (d). */
export interface Mark {
  cx?: number;
  cy?: number;
  r?: number;
  d?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

/** Each 0 to 1. Follows the pointer, or drifts when there isn't one. */
export type Point = readonly [x: number, y: number];

/** Every mark at t seconds. Must return the same number each time. */
export type Frame = (t: number, at: Point) => Mark[];

const START = 3;
const CENTER: Point = [0.5, 0.5];
const NAMES = {
  cx: 'cx',
  cy: 'cy',
  r: 'r',
  d: 'd',
  fill: 'fill',
  stroke: 'stroke',
  strokeWidth: 'stroke-width',
} as const;

const useBrowserLayoutEffect =
  typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Draws a frame on the server, then moves it by updating the SVG directly, so
 * React doesn't render every frame. Rests off screen and for reduced motion.
 */
export function Moving({
  width,
  height,
  frame,
  paused = false,
  ...props
}: MotionProps & { width: number; height: number; frame: Frame }) {
  const group = useRef<SVGGElement>(null);
  const latest = useRef(frame);
  const clock = useRef({ t: START, at: CENTER });
  const still = useContext(Paused) || paused;

  const draw = () => {
    const { t, at } = clock.current;
    const marks = group.current?.children;
    if (!marks) return;
    latest.current(t, at).forEach((mark, i) => {
      for (const key of Object.keys(mark) as (keyof Mark)[]) {
        const value = String(mark[key]);
        if (marks[i]?.getAttribute(NAMES[key]) !== value)
          marks[i]?.setAttribute(NAMES[key], value);
      }
    });
  };

  // A render puts the first frame's props back, so redraw the current one
  useBrowserLayoutEffect(() => {
    latest.current = frame;
    draw();
  });

  useEffect(() => {
    const svg = group.current?.ownerSVGElement;
    if (!svg || still) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    let request = 0;
    let last = 0;
    let seen = false;
    let pointer: Point | null = null;

    const tick = (ms: number) => {
      const now = clock.current;
      const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0;
      const t = now.t + dt;
      const to: Point = pointer ?? [
        0.5 + 0.45 * Math.sin(t * 0.6),
        0.5 + 0.3 * Math.sin(t * 1.1),
      ];
      const ease = 1 - Math.exp(-dt * 8);
      last = ms;
      clock.current = {
        t,
        at: [
          now.at[0] + (to[0] - now.at[0]) * ease,
          now.at[1] + (to[1] - now.at[1]) * ease,
        ],
      };
      draw();
      request = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(request);
      last = 0;
      if (seen && !calm.matches) request = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      const box = svg.getBoundingClientRect();
      pointer = [
        (event.clientX - box.left) / box.width,
        (event.clientY - box.top) / box.height,
      ];
    };
    const leave = () => {
      pointer = null;
    };
    const watch = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      update();
    });

    watch.observe(svg);
    calm.addEventListener('change', update);
    svg.addEventListener('pointermove', move);
    svg.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(request);
      watch.disconnect();
      calm.removeEventListener('change', update);
      svg.removeEventListener('pointermove', move);
      svg.removeEventListener('pointerleave', leave);
    };
  }, [still]);

  return (
    <Drawing width={width} height={height} {...props}>
      <g ref={group}>
        {frame(START, CENTER).map((mark, i) =>
          mark.d === undefined ? (
            <circle key={i} {...mark} />
          ) : (
            <path key={i} strokeLinecap="butt" {...mark} />
          )
        )}
      </g>
    </Drawing>
  );
}
