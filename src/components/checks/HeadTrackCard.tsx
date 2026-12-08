import Image from "next/image";
import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import headIcon from "@/assets/icons/circle-head.png";

type Labels = Dictionary["checkPages"]["head"]["track"]["visual"];

/**
 * Top-down outline of a baby's head (nose up), with the back-right side flattened
 * by `flat` (0 = round). Illustrative only: not to scale, not a measurement.
 */
function headOutline(flat: number) {
  const cx = 32;
  const cy = 34;
  const rx = 17;
  const ry = 21;
  // direction of the flat spot: back right
  const dx = Math.SQRT1_2;
  const dy = Math.SQRT1_2;
  const reach = Math.hypot(rx * dx, ry * dy);
  const limit = reach * (1 - flat);
  let pts: [number, number][] = [];
  for (let i = 0; i < 64; i++) {
    const a = (i / 64) * Math.PI * 2;
    let x = rx * Math.cos(a);
    let y = ry * Math.sin(a);
    const along = x * dx + y * dy;
    if (along > limit) {
      x -= (along - limit) * dx;
      y -= (along - limit) * dy;
    }
    pts.push([cx + x, cy + y]);
  }
  // round off the corners where the flat side meets the curve (Chaikin smoothing)
  for (let pass = 0; pass < 3; pass++) {
    pts = pts.flatMap(([x0, y0], i): [number, number][] => {
      const [x1, y1] = pts[(i + 1) % pts.length];
      return [
        [0.75 * x0 + 0.25 * x1, 0.75 * y0 + 0.25 * y1],
        [0.25 * x0 + 0.75 * x1, 0.25 * y0 + 0.75 * y1],
      ];
    });
  }
  return `M${pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
}

// Four checks, a little rounder each time.
const FLATS = [0.26, 0.17, 0.09, 0.02];

/**
 * Head Check tracking card: head shape checked over time, plus the three included
 * trackers (tummy time, milestones, growth). Decorative summary of the text beside it,
 * so it is one image with a label.
 */
export default function HeadTrackCard({ labels }: { labels: Labels }) {
  const last = FLATS.length - 1;
  return (
    <div className="track-card head-track" role="img" aria-label={labels.label}>
      <div className="track-card__head">
        <Image src={headIcon} alt="" width={40} height={40} />
        <strong>{labels.title}</strong>
      </div>

      <ol className="head-track__shapes">
        {FLATS.map((flat, i) => (
          <li
            key={labels.points[i]}
            className={i === last ? "head-track__shape is-latest" : "head-track__shape"}
            style={{ "--i": i } as CSSProperties}
          >
            <svg viewBox="0 0 64 64" fill="none">
              {/* nose and ears, so the outline reads as a head seen from above */}
              <path
                d="M28.6 14.2q3.4-7 6.8 0M15.5 28.5q-7 5.5 0 11M48.5 28.5q7 5.5 0 11"
                stroke="var(--lam-navy)"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <path
                d={headOutline(flat)}
                className="draw"
                pathLength={1}
                stroke="var(--lam-navy)"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span>{labels.points[i]}</span>
            {i === last && <em>{labels.latest}</em>}
          </li>
        ))}
      </ol>

      <div className="head-track__tiles">
        <div className="head-track__tile">
          <svg className="head-track__ring" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="15" />
            <circle className="head-track__ring-fill" cx="20" cy="20" r="15" pathLength={100} />
          </svg>
          <strong>{labels.tummy}</strong>
          <span>{labels.today}</span>
        </div>
        <div className="head-track__tile">
          <span className="head-track__ticks">
            {[0, 1, 2].map((t) => (
              <span key={t} className="head-track__tick" style={{ "--t": t } as CSSProperties} />
            ))}
          </span>
          <strong>{labels.milestones}</strong>
        </div>
        <div className="head-track__tile">
          <svg className="head-track__spark" viewBox="0 0 64 32" fill="none">
            <path className="draw" pathLength={1} d="M3 27C16 24 26 17 36 13S54 6 61 4" stroke="var(--lam-navy)" />
            <path className="draw" pathLength={1} d="M3 29C18 27 28 23 38 20S54 15 61 12" stroke="var(--lam-pink)" />
          </svg>
          <strong>{labels.growth}</strong>
        </div>
      </div>
    </div>
  );
}
