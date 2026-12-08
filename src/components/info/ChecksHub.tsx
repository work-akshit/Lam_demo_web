import type { ComponentType, CSSProperties, SVGProps } from "react";
import CheckBadge from "@/components/CheckBadge";
import { checkLinks } from "@/data/site";

type Stop = { label: string; Icon: ComponentType<SVGProps<SVGSVGElement>> };

/**
 * The five LAM checks at the top, branching out to each place that uses them.
 * The branches sit side by side and draw at the same time: they are not a sequence.
 */
export default function ChecksHub({ label, stops }: { label: string; stops: Stop[] }) {
  return (
    <div
      className={`mission-hub mission-hub--${stops.length} rv`}
      role="group"
      aria-label={label}
      style={{ "--cols": stops.length } as CSSProperties}
    >
      <span className="mission-hub__checks" aria-hidden="true">
        {checkLinks.map((key) => (
          <CheckBadge key={key} check={key} inline />
        ))}
      </span>
      <span className="mission-hub__trunk" aria-hidden="true" />
      <ul className="mission-hub__stops" role="list">
        {stops.map(({ label: stopLabel, Icon }, i) => (
          <li key={stopLabel} className="mission-hub__stop" style={{ "--i": i } as CSSProperties}>
            <span className="mission-hub__icon" aria-hidden="true">
              <Icon />
            </span>
            <span className="mission-hub__label">{stopLabel}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
