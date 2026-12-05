"use client";

import { useEffect } from "react";

/**
 * Fades + lifts every `.rv` element in as it scrolls into view.
 *
 * - Content stays fully visible if JS never runs: the hiding class
 *   (`reveal-ready` on <html>) is only added here.
 * - Elements already on screen at load are shown immediately (no flicker).
 * - Cards inside a horizontal swipe row (`.swipe`) reveal together
 *   with their row, so off-screen cards aren't left invisible mid-swipe.
 */
export default function RevealOnScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>(".rv"));

    // Cards in a row that is actually scrolling sideways (phone swipe rows)
    // are grouped under that row, so the row is what we observe.
    const groups = new Map<Element, HTMLElement[]>();
    for (const el of items) {
      const row = el.parentElement;
      const isSwipeRow =
        !!row && row.matches(".swipe") && row.scrollWidth > row.clientWidth + 1;
      const target = isSwipeRow ? row : el;
      groups.set(target, [...(groups.get(target) ?? []), el]);
    }

    const show = (target: Element) => {
      groups.get(target)?.forEach((el) => el.classList.add("is-visible"));
    };

    // Anything already in view at load is shown before hiding kicks in.
    for (const target of groups.keys()) {
      const rect = target.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) show(target);
    }
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    for (const target of groups.keys()) io.observe(target);

    return () => {
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);

  return null;
}
