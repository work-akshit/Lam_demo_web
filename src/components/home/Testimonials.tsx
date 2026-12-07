"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SplitTitle from "@/components/motion/SplitTitle";
import type { Dictionary } from "@/i18n/get-dictionary";

// Quote-mark colour per card, cycling. The reviews themselves live in the dictionaries.
const tones = ["pink", "blue"] as const;

const AUTO_MS = 4500; // time each review stays before sliding to the next
const PAUSE_AFTER_TOUCH_MS = 8000; // how long auto-scroll waits after the user interacts
const mobileQuery = "(max-width: 900px)";

const getCards = (row: HTMLElement | null) => Array.from(row?.children ?? []) as HTMLElement[];

export default function Testimonials({ t }: { t: Dictionary["testimonials"] }) {
  const testimonials = t.items;
  const rowRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const pausedUntil = useRef(0);

  const scrollToCard = useCallback((index: number) => {
    const row = rowRef.current;
    const list = getCards(row);
    if (!row || !list[index]) return;
    row.scrollTo({ left: list[index].offsetLeft - list[0].offsetLeft, behavior: "smooth" });
  }, []);

  // Keep the dots in sync with whatever card is in view (auto or manual swipe).
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const list = getCards(row);
        if (!list.length) return;
        const start = list[0].offsetLeft;
        let best = 0;
        list.forEach((card, i) => {
          if (Math.abs(card.offsetLeft - start - row.scrollLeft) < Math.abs(list[best].offsetLeft - start - row.scrollLeft)) best = i;
        });
        setCurrent(best);
      });
    };
    row.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      row.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Auto-advance on phones only, while visible, unless the user prefers reduced motion.
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const mq = window.matchMedia(mobileQuery);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;

    const io = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), { threshold: 0.5 });
    io.observe(row);

    const pause = () => (pausedUntil.current = performance.now() + PAUSE_AFTER_TOUCH_MS);
    row.addEventListener("pointerdown", pause, { passive: true });
    row.addEventListener("touchstart", pause, { passive: true });
    row.addEventListener("wheel", pause, { passive: true });

    const tick = () => {
      if (!mq.matches || reduce.matches || !inView || document.hidden) return;
      if (performance.now() < pausedUntil.current) return;
      const list = getCards(row);
      const start = list[0]?.offsetLeft ?? 0;
      const now = list.findIndex((c) => Math.abs(c.offsetLeft - start - row.scrollLeft) < c.offsetWidth / 2);
      scrollToCard(((now < 0 ? 0 : now) + 1) % list.length);
    };
    const timer = setInterval(tick, AUTO_MS);

    return () => {
      clearInterval(timer);
      io.disconnect();
      row.removeEventListener("pointerdown", pause);
      row.removeEventListener("touchstart", pause);
      row.removeEventListener("wheel", pause);
    };
  }, [scrollToCard]);

  return (
    <section className="wrap sec quotes">
      <h2 className="h2 rv split">
        <SplitTitle text={t.title} />
      </h2>
      <div className="three swipe" ref={rowRef} aria-label={t.listAria}>
        {testimonials.map((item, i) => (
          <figure key={i} className="card quote rv">
            <p className={`quote__mark quote__mark--${tones[i % tones.length]}`} aria-hidden="true">
              “
            </p>
            <blockquote>{item.quote}</blockquote>
            <figcaption className="small">{item.author}</figcaption>
          </figure>
        ))}
      </div>

      {/* Phone only: position dots (also tappable) */}
      <div className="quotes__dots" role="group" aria-label={t.dotsAria}>
        {testimonials.map((_, i) => (
          <button
            key={i}
            type="button"
            className="quotes__dot"
            aria-label={t.dotLabel.replace("{n}", String(i + 1)).replace("{total}", String(testimonials.length))}
            aria-current={i === current ? "true" : undefined}
            onClick={() => {
              pausedUntil.current = performance.now() + PAUSE_AFTER_TOUCH_MS;
              scrollToCard(i);
            }}
          />
        ))}
      </div>
    </section>
  );
}
