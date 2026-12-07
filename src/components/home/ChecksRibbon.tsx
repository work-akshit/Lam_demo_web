import Image, { type StaticImageData } from "next/image";
import { checkLinks, hrefFor, type LinkKey } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import throatPink from "@/assets/icons/check-throat-pink.png";
import throatBlue from "@/assets/icons/check-throat-blue.png";
import headPink from "@/assets/icons/check-head-pink.png";
import headBlue from "@/assets/icons/check-head-blue.png";
import coughPink from "@/assets/icons/check-cough-pink.png";
import coughBlue from "@/assets/icons/check-cough-blue.png";
import skinPink from "@/assets/icons/check-skin-pink.png";
import skinBlue from "@/assets/icons/check-skin-blue.png";
import vitalsPink from "@/assets/icons/check-vitals-pink.png";
import vitalsBlue from "@/assets/icons/check-vitals-blue.png";

// Check icons from the LAM app design (Figma "Demo_Lam" exports), in pink and blue.
const icons: Partial<Record<LinkKey, [pink: StaticImageData, blue: StaticImageData]>> = {
  throatCheck: [throatPink, throatBlue],
  headCheck: [headPink, headBlue],
  coughCheck: [coughPink, coughBlue],
  skinCheck: [skinPink, skinBlue],
  vitalsCheck: [vitalsPink, vitalsBlue],
};

// Copies of the list in the moving track. The track slides by half its width, so each
// half (2 copies) must be wider than the widest screen for the loop to look endless.
const COPIES = 4;

/**
 * Endless ribbon of the checks, each linking to its page (React Bits "LogoLoop").
 * Icons alternate pink/blue by position along the whole track (not per copy), so the
 * pattern stays unbroken where copies meet even though there are 5 checks.
 * Pauses on hover/focus. Only the first copy is exposed to screen readers and the
 * keyboard; with reduced motion it becomes a static, wrapped row of that copy.
 */
export default function ChecksRibbon({ locale, t }: { locale: Locale; t: Dictionary }) {
  const items = checkLinks.map((key) => ({ key, label: t.links[key], href: hrefFor(key, locale), icon: icons[key] }));

  return (
    <nav className="ribbon rv" aria-label={t.checks.ribbonAria}>
      <div className="ribbon__track">
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul key={copy} className="ribbon__row" aria-hidden={copy > 0 || undefined}>
            {items.map(({ key, label, href, icon }, i) => {
              const tone = (copy * items.length + i) % 2; // 0 = pink, 1 = blue
              return (
                <li key={key}>
                  <a className="ribbon__item" href={href} tabIndex={copy > 0 ? -1 : undefined}>
                    {icon && <Image className="ribbon__icon" src={icon[tone]} alt="" width={32} height={32} />}
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </nav>
  );
}
