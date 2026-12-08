/**
 * An endless, scrolling trace like a monitor's: a heartbeat (ECG) or a slow breathing wave.
 * Decorative. The path repeats a 60-unit tile and the group slides one tile left in a loop.
 */
const TILES = {
  heart: "h16l3-5 3 5h5l3-13 4 24 3-11h5q4-6 8 0h10",
  breath: "q15-12 30 0t30 0",
} as const;

export default function VitalTrace({
  kind,
  className = "",
}: {
  kind: keyof typeof TILES;
  className?: string;
}) {
  return (
    <svg
      className={`vital-trace vital-trace--${kind} ${className}`}
      viewBox="0 0 120 32"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <g className="vital-trace__move">
        <path d={`M0 16${TILES[kind].repeat(4)}`} />
      </g>
    </svg>
  );
}
