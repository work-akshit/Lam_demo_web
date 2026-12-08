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

// About pages: where the checks are going (nurse lines, virtual care), joining the team.
export const HeadsetIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M4.5 14v-2a7.5 7.5 0 0115 0v2" />
    <rect x="3.5" y="13" width="4" height="6" rx="1.5" />
    <rect x="16.5" y="13" width="4" height="6" rx="1.5" />
    <path d="M18.5 19a3 3 0 01-3 2.5H13" />
  </Stroke>
);

export const VideoIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <rect x="3" y="6" width="13" height="12" rx="2" />
    <path d="M16 10.5l5-3v9l-5-3" />
  </Stroke>
);

export const UsersIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <circle cx="9" cy="8.5" r="3.5" />
    <path d="M2.5 19.5a6.5 6.5 0 0113 0" />
    <path d="M15.5 5.2a3.5 3.5 0 010 6.6M18 13.6a6.5 6.5 0 013.5 5.9" />
  </Stroke>
);

export const ArrowRightIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </Stroke>
);

export const MapPinIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </Stroke>
);

// Contact + Investors: email, and triage engines (an API).
export const MailIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </Stroke>
);

export const CodeIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M8.5 7.5L4 12l4.5 4.5M15.5 7.5L20 12l-4.5 4.5M13.5 5l-3 14" />
  </Stroke>
);

// For Partners: hosted exam link, the summary document, cough capture, AI analysis, ticks.
export const LinkIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1" />
    <path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1" />
  </Stroke>
);

export const FileTextIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M6 3h8l4 4v14H6z" />
    <path d="M14 3v4h4M9 12h6M9 16h4" />
  </Stroke>
);

export const MicIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21" />
  </Stroke>
);

export const SparkleIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9-1.9 5.1-1.9-5.1-5.1-1.9 5.1-1.9z" />
    <path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
  </Stroke>
);

export const CheckIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </Stroke>
);

// Partner benefits: time saved per call, care that stays at home.
export const ClockIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Stroke>
);

export const HomeIcon = (p: SVGProps<SVGSVGElement>) => (
  <Stroke {...p}>
    <path d="M4 10.5L12 4l8 6.5V20H4z" />
    <path d="M10 20v-5.5h4V20" />
  </Stroke>
);
