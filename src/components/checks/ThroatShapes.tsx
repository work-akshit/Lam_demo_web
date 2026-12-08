import type { ReactNode, SVGProps } from "react";

/**
 * Simple open-mouth views for the Throat Check condition cards: lips, uvula and tonsils,
 * with one marker per condition. Illustrative only: not to scale, not diagnostic.
 * Decorative (the card text names the condition). Strokes marked `.draw` (pathLength 1)
 * are drawn in by CSS when their card appears.
 */
type ShapeProps = SVGProps<SVGSVGElement>;

const ink = "var(--lam-navy)";
const soft = "var(--lam-pink-soft)";
const accent = "var(--lam-pink)";

/** The shared mouth: opening, back of the throat, uvula, tonsils. `tonsil` = tonsil size. */
function Mouth({
  children,
  throatFill = soft,
  tonsil = 4,
  tonsilFill = soft,
  ...props
}: ShapeProps & { children?: ReactNode; throatFill?: string; tonsil?: number; tonsilFill?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 26c6-11 46-11 52 0-2 19-13 30-26 30S8 45 6 26z"
        fill={throatFill}
        stroke={ink}
        strokeWidth="1.5"
        strokeLinejoin="round"
        pathLength={1}
        className="draw"
      />
      <ellipse cx="19" cy="34" rx={tonsil} ry={tonsil * 1.5} fill={tonsilFill} stroke={ink} strokeWidth="1.5" pathLength={1} className="draw" />
      <ellipse cx="45" cy="34" rx={tonsil} ry={tonsil * 1.5} fill={tonsilFill} stroke={ink} strokeWidth="1.5" pathLength={1} className="draw" />
      <path d="M29 21c0 7 1 11 3 11s3-4 3-11" stroke={ink} strokeWidth="1.5" strokeLinecap="round" pathLength={1} className="draw" />
      <path d="M14 47c9-6 27-6 36 0" stroke={ink} strokeWidth="1.5" strokeLinecap="round" pathLength={1} className="draw" />
      {children}
    </svg>
  );
}

/** Generalized redness and mild swelling. */
export const ViralPharyngitis = (p: ShapeProps) => <Mouth throatFill="#ffd6dc" {...p} />;

/** Very red, swollen tonsils with white patches. */
export const StrepPharyngitis = (p: ShapeProps) => (
  <Mouth tonsil={6} tonsilFill={accent} {...p}>
    <circle cx="17.5" cy="32" r="1.4" fill="#fff" />
    <circle cx="20.5" cy="37" r="1.2" fill="#fff" />
    <circle cx="46.5" cy="31.5" r="1.3" fill="#fff" />
    <circle cx="43.5" cy="36.5" r="1.4" fill="#fff" />
  </Mouth>
);

/** Small bumps on the back wall, mucus dripping down. */
export const PostNasalDrip = (p: ShapeProps) => (
  <Mouth {...p}>
    <path d="M24 18v7M40 18v6" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 2" />
    <circle cx="26" cy="38" r="1.6" fill={accent} />
    <circle cx="32" cy="41" r="1.6" fill={accent} />
    <circle cx="38" cy="38" r="1.6" fill={accent} />
  </Mouth>
);

/** Blisters / shallow ulcers at the back of the throat and roof of the mouth. */
export const Herpangina = (p: ShapeProps) => (
  <Mouth {...p}>
    <circle cx="24" cy="24" r="2" fill="#fff" stroke={accent} strokeWidth="1.3" />
    <circle cx="40" cy="24" r="2" fill="#fff" stroke={accent} strokeWidth="1.3" />
    <circle cx="27" cy="40" r="1.8" fill="#fff" stroke={accent} strokeWidth="1.3" />
    <circle cx="37" cy="40" r="1.8" fill="#fff" stroke={accent} strokeWidth="1.3" />
  </Mouth>
);

/** In the same order as the dictionary's `conditions.items`. */
export const throatShapes = [ViralPharyngitis, StrepPharyngitis, PostNasalDrip, Herpangina];
