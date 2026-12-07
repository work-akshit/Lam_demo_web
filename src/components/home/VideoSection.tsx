import Image from "next/image";
import { PlayIcon } from "@/components/icons";
import SplitTitle from "@/components/motion/SplitTitle";
import { transcriptHref } from "@/data/site";
import type { Dictionary } from "@/i18n/get-dictionary";
import poster from "@/assets/home/parents-holding-baby.jpg";

export default function VideoSection({ t }: { t: Dictionary }) {
  const v = t.video;
  return (
    <section className="wrap sec video">
      <h2 className="h2 rv split">
        <SplitTitle text={v.title} />
      </h2>
      <p className="video__intro rv">{v.intro}</p>
      <div className="video__frame">
        <Image
          className="img rv"
          src={poster}
          alt={v.posterAlt}
          sizes="(max-width: 1032px) 100vw, 1000px"
        />
        {/* TODO: wire up the explainer video once the file / embed is ready */}
        <button className="play" type="button" aria-label={v.playAria} data-magnet>
          <PlayIcon width={26} height={26} color="var(--lam-navy)" />
        </button>
        <span className="video__duration">[1:15]</span>
      </div>
      <p className="small rv">
        {v.captions}{" "}
        <a className="tlink tlink--plain" href={transcriptHref}>
          {v.transcript}
        </a>
      </p>
    </section>
  );
}
