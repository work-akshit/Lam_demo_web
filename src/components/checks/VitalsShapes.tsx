import type { SVGProps } from "react";

/**
 * Simple sketches for the Vitals Check cards: a heart with its beat, lungs with a breath.
 * Illustrative only. Decorative (the card text names the measurement). Strokes marked
 * `.draw` (pathLength 1) are drawn in by CSS when their card appears.
 */
type ShapeProps = SVGProps<SVGSVGElement>;

const ink = "var(--lam-navy)";
const soft = "var(--lam-pink-soft)";
const accent = "var(--lam-pink)";
const sky = "var(--lam-blue)";

const line = {
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  pathLength: 1,
  className: "draw",
} as const;

/** A heart with a heartbeat line across it. */
export const HeartRate = (p: ShapeProps) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...p}>
    <path
      d="M32 52S10 39 10 24a11 11 0 0120-6.4A11 11 0 0154 24c0 15-22 28-22 28z"
      fill={soft}
      stroke={ink}
      {...line}
    />
    <path
      d="M4 32h14l3-6 4 12 5-20 5 24 3-10h22"
      stroke={accent}
      {...line}
      strokeWidth={2}
    />
  </svg>
);

/** Lungs, with a breath going in and out. */
export const BreathingRate = (p: ShapeProps) => (
  <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...p}>
    <path d="M32 8v20M32 24l-6 6M32 24l6 6" stroke={ink} {...line} />
    <path
      d="M25 20c-7 0-15 10-15 23 0 5 3 9 8 9s8-4 8-9V24c0-2-.4-4-1-4z"
      fill={soft}
      stroke={ink}
      {...line}
    />
    <path
      d="M39 20c7 0 15 10 15 23 0 5-3 9-8 9s-8-4-8-9V24c0-2 .4-4 1-4z"
      fill={soft}
      stroke={ink}
      {...line}
    />
    <path
      d="M4 58q7-5 14 0t14 0 14 0 14 0"
      stroke={sky}
      {...line}
      strokeWidth={2}
    />
  </svg>
);

/** In the same order as the dictionary's `conditions.items`. */
export const vitalsShapes = [HeartRate, BreathingRate];
