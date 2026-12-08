import type { SVGProps } from "react";

/**
 * Simple sound-wave sketches for the Cough Check condition cards, one per cough type.
 * Illustrative only: not real recordings, not diagnostic. Decorative (the card text
 * names the cough). Strokes marked `.draw` (pathLength 1) are drawn in by CSS when
 * their card appears.
 */
type ShapeProps = SVGProps<SVGSVGElement>;

const ink = "var(--lam-navy)";
const soft = "var(--lam-pink-soft)";
const accent = "var(--lam-pink)";

function Frame({ children, ...props }: ShapeProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

const line = {
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  pathLength: 1,
  className: "draw",
} as const;

/** Short, sharp, separate hacks. */
export const DryCough = (p: ShapeProps) => (
  <Frame {...p}>
    <path
      d="M4 32h7l2-9 2 16 2-12 2 5h8l2-11 2 19 2-14 2 6h8l2-8 2 13 2-5h11"
      stroke={ink}
      {...line}
    />
  </Frame>
);

/** Heavy, rounded waves with bubbles of mucus. */
export const WetCough = (p: ShapeProps) => (
  <Frame {...p}>
    <path d="M4 32c4 0 5-10 10-10s6 20 11 20 6-16 11-16 6 12 11 12 5-6 7-6h6" stroke={ink} {...line} />
    <circle cx="18" cy="15" r="3" fill={soft} stroke={ink} {...line} />
    <circle cx="31" cy="50" r="2.2" fill={soft} stroke={ink} {...line} />
    <circle cx="45" cy="16" r="2.6" fill={soft} stroke={ink} {...line} />
  </Frame>
);

/** One loud, harsh burst that drops off, then a smaller one. */
export const BarkingCough = (p: ShapeProps) => (
  <Frame {...p}>
    <path d="M4 32h5l2-20 2 38 2-30 2 24 2-18 2 12 2-8 2 4h4l2-14 2 26 2-20 2 12 2-6h17" stroke={ink} {...line} />
    <path d="M10 8l3 3M16 6v4M22 8l-3 3" stroke={accent} {...line} />
  </Frame>
);

/** A thin, high-pitched whistle while breathing out. */
export const WheezingCough = (p: ShapeProps) => (
  <Frame {...p}>
    <path d="M14 16h32m-5-4 5 4-5 4" stroke={ink} {...line} />
    <path
      d="M6 34q1.5-5 3 0t3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0 3 0"
      stroke={accent}
      {...line}
    />
    <path d="M6 46h52" stroke={ink} strokeWidth="1.2" strokeDasharray="2 3" opacity="0.35" />
  </Frame>
);

/** In the same order as the dictionary's `conditions.items`. */
export const coughShapes = [DryCough, WetCough, BarkingCough, WheezingCough];
