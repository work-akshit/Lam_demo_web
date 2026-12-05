import type { SVGProps } from "react";

// Stroke icons from the V11 design (24px grid, 1.5 stroke, navy).
function Stroke({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export const MoonIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
  </Stroke>
);

export const PhoneCheckIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <rect x="7" y="2.5" width="10" height="19" rx="2" />
    <circle cx="12" cy="9" r="2.5" />
    <path d="M10.5 18h3" />
  </Stroke>
);

export const RecordIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M7 3h7l4 4v14H7z" />
    <path d="M14 3v4h4M10 12h5M10 16h5" />
  </Stroke>
);

export const HeartIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" />
  </Stroke>
);

export const LockIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <rect x="5" y="10.5" width="14" height="10" rx="1.5" />
    <path d="M8 10.5V7.5a4 4 0 018 0v3" />
  </Stroke>
);

export const ChevronDownIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M6 9l6 6 6-6" />
  </Stroke>
);

export const PlayIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path d="M8 5l12 7-12 7z" fill="currentColor" />
  </svg>
);

export const ArrowUpIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />
  </Stroke>
);
