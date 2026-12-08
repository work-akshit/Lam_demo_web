import type { SVGProps } from "react";

/**
 * Simple sketches for the Skin Check condition cards, one per rash type. Illustrative
 * only: not to scale, not diagnostic. Decorative (the card text names the rash).
 * Strokes marked `.draw` (pathLength 1) are drawn in by CSS when their card appears.
 */
type ShapeProps = SVGProps<SVGSVGElement>;

const ink = "var(--lam-navy)";
const soft = "var(--lam-pink-soft)";
const spot = "var(--lam-pink)";

function Frame({ children, ...props }: ShapeProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

const line = {
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  pathLength: 1,
  className: "draw",
} as const;

/** Small spots; `pts` is a list of [x, y, r]. */
const Spots = ({ pts }: { pts: [number, number, number][] }) => (
  <g fill={spot}>
    {pts.map(([x, y, r]) => (
      <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />
    ))}
  </g>
);

/** A diaper, with redness where it sits against the skin. */
export const DiaperRash = (p: ShapeProps) => (
  <Frame {...p}>
    <path d="M9 18h46l-3 13c-3 12-11 18-20 18s-17-6-20-18z" fill={soft} stroke={ink} {...line} />
    <path d="M9 18l9 8M55 18l-9 8M24 30c2 5 5 7 8 7s6-2 8-7" stroke={ink} {...line} />
    <Spots
      pts={[
        [20, 36, 1.6],
        [23, 40, 1.3],
        [18, 31, 1.2],
        [44, 36, 1.6],
        [41, 40, 1.3],
        [46, 31, 1.2],
        [30, 43, 1.2],
        [35, 44, 1.4],
      ]}
    />
  </Frame>
);

/** A dry, rough patch with fine scaly lines. */
export const Eczema = (p: ShapeProps) => (
  <Frame {...p}>
    <path
      d="M15 30c-2-8 5-15 13-14 4-4 12-3 15 2 7 1 10 9 6 15 2 7-5 13-12 11-5 4-13 2-15-3-7-1-10-7-7-11z"
      fill={soft}
      stroke={ink}
      {...line}
    />
    <path
      d="M21 27l4-3M28 23l5-2M36 25l4-3M20 35l5-3M29 31l5-3M38 32l5-3M25 41l4-3M34 40l5-3"
      stroke={spot}
      strokeWidth={1.6}
      strokeLinecap="round"
    />
  </Frame>
);

/** A metal snap, with a ring of redness only where it touched the skin. */
export const ContactDermatitis = (p: ShapeProps) => (
  <Frame {...p}>
    <circle cx="32" cy="32" r="17" fill={soft} stroke={spot} strokeDasharray="2 3" strokeWidth={2} />
    <circle cx="32" cy="32" r="10" fill="#fff" stroke={ink} {...line} />
    <circle cx="32" cy="32" r="4" stroke={ink} {...line} />
  </Frame>
);

/** A child's body with spots spread all over it. */
export const ViralRash = (p: ShapeProps) => (
  <Frame {...p}>
    <circle cx="32" cy="12" r="7" fill={soft} stroke={ink} {...line} />
    <path
      d="M22 22h20c3 0 5 2 5 5v12h-5v17H22V39h-5V27c0-3 2-5 5-5z"
      fill={soft}
      stroke={ink}
      {...line}
    />
    <Spots
      pts={[
        [27, 27, 1.3],
        [36, 26, 1.2],
        [31, 32, 1.4],
        [25, 36, 1.2],
        [38, 34, 1.3],
        [33, 41, 1.2],
        [27, 46, 1.3],
        [37, 48, 1.2],
        [29, 11, 1],
        [35, 13, 1],
        [44, 31, 1],
        [20, 31, 1],
      ]}
    />
  </Frame>
);

/** In the same order as the dictionary's `conditions.items`. */
export const skinShapes = [DiaperRash, Eczema, ContactDermatitis, ViralRash];
