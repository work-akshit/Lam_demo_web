"use client";

import { useEffect, useState } from "react";
import AppStoreBadge from "@/components/AppStoreBadge";
import type { Dictionary } from "@/i18n/get-dictionary";

/**
 * Download bar pinned to the bottom of the screen on phones and tablets (where the header
 * has no App Store badge). It slides up once the hero's own download button has scrolled
 * away, and hides again while the closing download section or the footer is on screen,
 * so there is never a second download button in view.
 */
export default function StickyCta({ t }: { t: Dictionary }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".hero-ctas");
    const ends = [document.querySelector(".cta-bg"), document.querySelector(".site-footer")].filter(
      (el): el is Element => !!el,
    );
    if (!hero) return;

    let pastHero = false;
    const endsInView = new Set<Element>();
    const update = () => setShow(pastHero && endsInView.size === 0);

    const heroIo = new IntersectionObserver(([entry]) => {
      pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      update();
    });
    heroIo.observe(hero);

    const endIo = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) endsInView.add(entry.target);
        else endsInView.delete(entry.target);
      }
      update();
    });
    ends.forEach((el) => endIo.observe(el));

    return () => {
      heroIo.disconnect();
      endIo.disconnect();
    };
  }, []);

  // Lets the back-to-top button step up above the bar while it is showing.
  useEffect(() => {
    document.documentElement.toggleAttribute("data-sticky-cta", show);
    return () => document.documentElement.removeAttribute("data-sticky-cta");
  }, [show]);

  return (
    <div className="sticky-cta" data-visible={show} inert={!show}>
      <div className="wrap sticky-cta__inner">
        <p className="sticky-cta__text">
          <b>
            {t.cta.title.text}
            {t.cta.title.hl}
          </b>
          <span>{t.hero.note}</span>
        </p>
        <AppStoreBadge t={t.common} size="sm" />
      </div>
    </div>
  );
}
