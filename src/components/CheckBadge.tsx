import Image, { type StaticImageData } from "next/image";
import type { LinkKey } from "@/data/site";
import throat from "@/assets/icons/circle-throat.png";
import head from "@/assets/icons/circle-head.png";
import cough from "@/assets/icons/circle-cough.png";
import skin from "@/assets/icons/circle-skin.png";
import vitals from "@/assets/icons/circle-vitals.png";

// Round teal check icons from the LAM app design (Figma "Demo_Lam" exports).
const icons: Partial<Record<LinkKey, StaticImageData>> = {
  throatCheck: throat,
  headCheck: head,
  coughCheck: cough,
  skinCheck: skin,
  vitalsCheck: vitals,
};

/**
 * White icon tile that sits over the bottom-left corner of a check card's photo.
 * Place it inside `.card__visual`, next to `.card__media`. Decorative: the card's
 * heading already names the check. `inline`: a static tile (e.g. beside a page title).
 */
export default function CheckBadge({ check, inline = false }: { check: LinkKey; inline?: boolean }) {
  const icon = icons[check];
  if (!icon) return null;
  return (
    <span className={inline ? "card__badge card__badge--inline" : "card__badge"} aria-hidden="true">
      <Image src={icon} alt="" width={48} height={48} />
    </span>
  );
}
