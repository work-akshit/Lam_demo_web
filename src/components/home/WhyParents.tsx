import Image from "next/image";
import type { ComponentType, SVGProps } from "react";
import { HeartIcon, MoonIcon, PhoneCheckIcon, RecordIcon } from "@/components/icons";
import SplitTitle from "@/components/motion/SplitTitle";
import type { Dictionary } from "@/i18n/get-dictionary";
import photo from "@/assets/home/parents-holding-baby.jpg";

// One icon per reason, in the same order as the dictionary's `why.reasons`.
const icons: ComponentType<SVGProps<SVGSVGElement>>[] = [MoonIcon, PhoneCheckIcon, RecordIcon, HeartIcon];

export default function WhyParents({ t }: { t: Dictionary["why"] }) {
  return (
    <section className="why-bg">
      <div className="wrap sec why">
        <div className="why-media rv">
          <div className="blob blob--why" aria-hidden="true" />
          {/* Same photo as the video poster in the design; swap for a different one when available. */}
          <Image
            className="img"
            src={photo}
            alt={t.photoAlt}
            sizes="(max-width: 900px) 100vw, 540px"
          />
        </div>
        <div className="why-copy">
          <h2 className="h2 rv split">
            <SplitTitle text={t.title} />
          </h2>
          <div className="two">
            {t.reasons.map(({ title, body }, i) => {
              const Icon = icons[i];
              return (
                <div key={i} className="card rv" data-spot>
                  <span className="why__icon">
                    <Icon className="ico" color="var(--lam-navy)" />
                  </span>
                  <h3 className="h3">{title}</h3>
                  <p>{body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
