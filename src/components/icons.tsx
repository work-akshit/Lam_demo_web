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

// "Also included" on The App page: LIA chat, trackers, health timeline.
export const ChatIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M4 5.5h16v11H9l-5 4v-15z" />
    <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" strokeWidth={2.2} />
  </Stroke>
);

export const ChartIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M4 4v16h16" />
    <path d="M7.5 15l3.5-4 3 2.5L19 8" />
  </Stroke>
);

export const TimelineIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 9.5h16M8.5 3v4M15.5 3v4M8 13.5h3M8 16.5h6" />
  </Stroke>
);

// Check pages: feature ticks and the emergency box.
export const CheckCircleIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8 12.5l2.7 2.7L16 9.8" />
  </Stroke>
);

export const AlertIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M12 3.5L21.5 20h-19z" />
    <path d="M12 10v4.5M12 17.5h.01" />
  </Stroke>
);

// Throat Check care path: see a doctor, then treatment.
export const StethoscopeIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M6 3.5H5v5a4 4 0 008 0v-5h-1" />
    <path d="M9 12.5v2a4.5 4.5 0 009 0V13" />
    <circle cx="18" cy="11" r="2" />
  </Stroke>
);

export const PillIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <rect x="3.2" y="8.5" width="17.6" height="7" rx="3.5" transform="rotate(-45 12 12)" />
    <path d="M9.5 9.5l5 5" />
  </Stroke>
);

// Vitals Check: breathing rate.
export const LungsIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M12 3.5v8M12 9.5l-2 2M12 9.5l2 2" />
    <path d="M9.5 8C7 8 4 11.5 4 16.5c0 2 1 3.5 3 3.5s3-1.5 3-3.5V9.5c0-.9-.2-1.5-.5-1.5z" />
    <path d="M14.5 8C17 8 20 11.5 20 16.5c0 2-1 3.5-3 3.5s-3-1.5-3-3.5V9.5c0-.9.2-1.5.5-1.5z" />
  </Stroke>
);

export const ChevronRightIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M9 6l6 6-6 6" />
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
