import type { SVGProps } from "react";

/**
 * Simple schematic head shapes for the Head Check condition cards. Top-down view
 * (nose at the top) except torticollis, which is seen from the front. Illustrative
 * only: not to scale, not diagnostic. Decorative (the card text names the condition).
 * Strokes marked `.draw` (pathLength 1) are drawn in by CSS when their card appears.
 */
type ShapeProps = SVGProps<SVGSVGElement>;

function Frame({ children, ...props }: ShapeProps) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

const fill = "var(--lam-pink-soft)";
const ink = "var(--lam-navy)";
const accent = "var(--lam-pink)";

/** Head tilted to one side, chin turned the other way (front view). */
export const Torticollis = (p: ShapeProps) => (
  <Frame {...p}>
    <path
      d="M12 60c3-7 11-11 20-11s17 4 20 11"
      stroke={ink}
      strokeWidth="1.5"
      strokeLinecap="round"
      pathLength={1}
      className="draw"
    />
    <g transform="rotate(-16 32 46)">
      <path d="M27 40v8M37 40v8" stroke={ink} strokeWidth="1.5" strokeLinecap="round" pathLength={1} className="draw" />
      <ellipse
        cx="32"
        cy="25"
        rx="13"
        ry="15"
        fill={fill}
        stroke={ink}
        strokeWidth="1.5"
        pathLength={1}
        className="draw"
      />
      <path d="M32 6v38" stroke={accent} strokeWidth="1.5" strokeDasharray="2.5 2.5" />
    </g>
  </Frame>
);

/** Flat spot on one side of the back of the head. */
export const Plagiocephaly = (p: ShapeProps) => (
  <Frame {...p}>
    <path
      d="M32 8c13 0 20 10 20 24 0 14-8 24-20 24l-10-4-9-11c-1-3-1-6-1-9C12 18 20 8 32 8z"
      fill={fill}
      stroke={ink}
      strokeWidth="1.5"
      strokeLinejoin="round"
      pathLength={1}
      className="draw"
    />
    <path d="M22 52l-9-11" stroke={accent} strokeWidth="2.5" strokeLinecap="round" pathLength={1} className="draw" />
    <path d="M29 8l3-4 3 4" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" pathLength={1} className="draw" />
  </Frame>
);

/** Wide, short head with a flattened back. */
export const Brachycephaly = (p: ShapeProps) => (
  <Frame {...p}>
    <path
      d="M32 11c14 0 22 9 22 21 0 9-3 16-7 18H17c-4-2-7-9-7-18 0-12 8-21 22-21z"
      fill={fill}
      stroke={ink}
      strokeWidth="1.5"
      strokeLinejoin="round"
      pathLength={1}
      className="draw"
    />
    <path d="M17 50h30" stroke={accent} strokeWidth="2.5" strokeLinecap="round" pathLength={1} className="draw" />
    <path d="M29 11l3-4 3 4" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" pathLength={1} className="draw" />
  </Frame>
);

/** Long, narrow head. */
export const Scaphocephaly = (p: ShapeProps) => (
  <Frame {...p}>
    <ellipse
      cx="32"
      cy="33"
      rx="14"
      ry="24"
      fill={fill}
      stroke={ink}
      strokeWidth="1.5"
      pathLength={1}
      className="draw"
    />
    <path d="M32 11v44" stroke={accent} strokeWidth="1.5" strokeDasharray="2.5 2.5" />
    <path d="M29 9l3-4 3 4" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" pathLength={1} className="draw" />
  </Frame>
);

/** In the same order as the dictionary's `conditions.items`. */
export const headShapes = [Torticollis, Plagiocephaly, Brachycephaly, Scaphocephaly];
