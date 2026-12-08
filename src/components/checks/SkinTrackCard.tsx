import Image from "next/image";
import type { CSSProperties } from "react";
import { LockIcon, PillIcon } from "@/components/icons";
import type { Dictionary } from "@/i18n/get-dictionary";
import skinIcon from "@/assets/icons/circle-skin.png";

type Labels = Dictionary["checkPages"]["skin"]["track"]["rash"];

// Spots of an illustrative rash, [x, y, r]. Each day shows fewer, smaller and paler ones.
const SPOTS: [number, number, number][] = [
  [26, 26, 2.6],
  [36, 24, 2.2],
  [31, 33, 3],
  [41, 32, 2.4],
  [23, 36, 2.2],
  [34, 41, 2.4],
  [43, 40, 1.8],
  [27, 44, 1.8],
  [38, 18, 1.6],
];
const DAYS = [
  { count: 9, scale: 1, opacity: 1 },
  { count: 7, scale: 0.85, opacity: 0.85 },
  { count: 4, scale: 0.7, opacity: 0.65 },
  { count: 2, scale: 0.55, opacity: 0.45 },
];

/**
 * Skin Check tracking card: a rash photographed over four days as it fades, plus the
 * medication and milestone trackers and secure sharing. Decorative summary of the text
 * beside it, so it is one image with a label.
 */
export default function SkinTrackCard({ labels }: { labels: Labels }) {
  const last = DAYS.length - 1;
  return (
    <div className="track-card skin-track" role="img" aria-label={labels.label}>
      <div className="track-card__head">
        <Image src={skinIcon} alt="" width={40} height={40} />
        <strong>{labels.title}</strong>
      </div>

      <ol className="track-card__series">
        {DAYS.map((day, i) => (
          <li
            key={labels.points[i]}
            className={i === last ? "track-card__point is-latest" : "track-card__point"}
            style={{ "--i": i } as CSSProperties}
          >
            <svg viewBox="0 0 64 64" fill="none">
              {/* a patch of skin, like the photo in the app's frame */}
              <rect className="skin-track__patch" x="13" y="13" width="38" height="38" rx="9" />
              <g fill="var(--lam-pink)" opacity={day.opacity}>
                {SPOTS.slice(0, day.count).map(([x, y, r]) => (
                  <circle key={`${x}-${y}`} cx={x} cy={y} r={r * day.scale} />
                ))}
              </g>
            </svg>
            <span>{labels.points[i]}</span>
            {i === last && <em>{labels.latest}</em>}
          </li>
        ))}
      </ol>

      <div className="track-card__tiles">
        <div className="track-card__tile">
          <span className="track-card__icon">
            <PillIcon />
          </span>
          <strong>{labels.medication}</strong>
        </div>
        <div className="track-card__tile">
          <span className="track-card__ticks">
            {[0, 1, 2].map((t) => (
              <span key={t} className="track-card__tick" style={{ "--t": t } as CSSProperties} />
            ))}
          </span>
          <strong>{labels.milestones}</strong>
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
