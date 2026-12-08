import Image from "next/image";
import type { CSSProperties } from "react";
import { LockIcon, PillIcon, TimelineIcon } from "@/components/icons";
import type { Dictionary } from "@/i18n/get-dictionary";
import vitalsIcon from "@/assets/icons/circle-vitals.png";

type Labels = Dictionary["checkPages"]["vitals"]["track"]["trends"];

// Illustrative week (0–100, no units): both rise with a fever around days 2–3, then settle.
const HEART = [38, 70, 80, 60, 48, 42, 40];
const BREATH = [22, 46, 56, 42, 32, 26, 24];
const W = 280;
const H = 110;
const x = (i: number) => 20 + i * 40;
// values 15–85 fill the chart height (8–100)
const y = (v: number) => +(100 - ((v - 15) * 92) / 70).toFixed(1);

/** A smooth line through the points (Catmull-Rom as cubic Béziers). */
function smooth(values: number[]) {
  const p = values.map((v, i) => [x(i), y(v)] as const);
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [x0, y0] = p[Math.max(i - 1, 0)];
    const [x1, y1] = p[i];
    const [x2, y2] = p[i + 1];
    const [x3, y3] = p[Math.min(i + 2, p.length - 1)];
    const c1 = [x1 + (x2 - x0) / 6, y1 + (y2 - y0) / 6];
    const c2 = [x2 - (x3 - x1) / 6, y2 - (y3 - y1) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${x2} ${y2}`;
  }
  return d;
}

/**
 * Vitals Check tracking card: heart and breathing rate over a week (a fever that settles),
 * plus the readings log, the Medication Tracker and sharing. Decorative summary of the text
 * beside it, so it is one image with a label. No units or numbers: it is not real data.
 */
export default function VitalsTrackCard({ labels }: { labels: Labels }) {
  return (
    <div
      className="track-card vitals-track"
      role="img"
      aria-label={labels.label}
    >
      <div className="track-card__head">
        <Image src={vitalsIcon} alt="" width={40} height={40} />
        <strong>{labels.title}</strong>
      </div>

      <div className="track-card__legend">
        <span className="track-card__key track-card__key--heart">
          {labels.heart}
        </span>
        <span className="track-card__key track-card__key--breath">
          {labels.breathing}
        </span>
      </div>

      <div className="vitals-track__chart">
        <svg viewBox={`0 0 ${W} ${H}`} fill="none">
          {[20, 50, 80].map((v) => (
            <line
              key={v}
              className="vitals-track__grid"
              x1="8"
              x2={W - 8}
              y1={y(v)}
              y2={y(v)}
            />
          ))}
          <path
            className="draw vitals-track__line vitals-track__line--heart"
            pathLength={1}
            d={smooth(HEART)}
          />
          <path
            className="draw vitals-track__line vitals-track__line--breath"
            pathLength={1}
            d={smooth(BREATH)}
          />
          {HEART.map((v, i) => (
            <circle
              key={`h${i}`}
              className="vitals-track__dot vitals-track__dot--heart"
              style={{ "--i": i } as CSSProperties}
              cx={x(i)}
              cy={y(v)}
              r="3.5"
            />
          ))}
          {BREATH.map((v, i) => (
            <circle
              key={`b${i}`}
              className="vitals-track__dot vitals-track__dot--breath"
              style={{ "--i": i } as CSSProperties}
              cx={x(i)}
              cy={y(v)}
              r="3.5"
            />
          ))}
        </svg>
        <div className="vitals-track__days">
          {labels.days.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
      </div>

      <div className="track-card__tiles">
        <div className="track-card__tile">
          <span className="track-card__icon">
            <TimelineIcon />
          </span>
          <strong>{labels.log}</strong>
          <span>{labels.logSub}</span>
        </div>
        <div className="track-card__tile">
          <span className="track-card__icon">
            <PillIcon />
          </span>
          <strong>{labels.medication}</strong>
        </div>
        <div className="track-card__tile">
          <span className="track-card__icon track-card__icon--navy">
            <LockIcon />
          </span>
          <strong>{labels.share}</strong>
          <span>{labels.shareSub}</span>
        </div>
      </div>
    </div>
  );
}
