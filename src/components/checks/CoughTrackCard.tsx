import Image from "next/image";
import type { CSSProperties } from "react";
import type { Dictionary } from "@/i18n/get-dictionary";
import coughIcon from "@/assets/icons/circle-cough.png";

type Labels = Dictionary["checkPages"]["cough"]["track"]["chart"];

// Illustrative week (bar heights in %): rises to a peak around days 3–5, then eases.
const MORNING = [26, 44, 70, 82, 66, 40, 22];
const NIGHT = [34, 58, 86, 96, 78, 48, 26];
const PEAK = { from: 3, to: 5 };

/**
 * Cough Check tracking card: morning and night cough over a week, with the days 3–5 peak
 * the copy mentions. Decorative summary of the text beside it, so it is one image with a label.
 */
export default function CoughTrackCard({ labels }: { labels: Labels }) {
  return (
    <div className="track-card cough-track" role="img" aria-label={labels.label}>
      <div className="track-card__head">
        <Image src={coughIcon} alt="" width={40} height={40} />
        <strong>{labels.title}</strong>
      </div>

      <div className="cough-track__legend">
        <span className="cough-track__key cough-track__key--morning">{labels.morning}</span>
        <span className="cough-track__key cough-track__key--night">{labels.night}</span>
      </div>

      <div className="cough-track__chart">
        <span className="cough-track__peak" style={{ gridColumn: `${PEAK.from} / ${PEAK.to + 1}` }}>
          <em>{labels.peak}</em>
        </span>
        {labels.days.map((day, i) => (
          <div key={day} className="cough-track__day" style={{ gridColumn: i + 1, "--i": i } as CSSProperties}>
            <span className="cough-track__bars">
              <span className="cough-track__bar cough-track__bar--morning" style={{ "--h": MORNING[i] } as CSSProperties} />
              <span className="cough-track__bar cough-track__bar--night" style={{ "--h": NIGHT[i] } as CSSProperties} />
            </span>
            <span className="cough-track__label">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
