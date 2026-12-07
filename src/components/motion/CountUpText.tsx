"use client";

import { useEffect, useRef } from "react";

// First number in the string, with its thousands separators ("10,000", "10 000").
const NUMBER = /\d[\d,.   ]*\d|\d/;

/**
 * Renders `text` and counts its first number up from 0 when it scrolls into view
 * (React Bits "CountUp"). The server HTML holds the final text, so it is correct
 * without JS, for crawlers, and for prefers-reduced-motion. The animation writes the
 * number span's text directly (no React re-render per frame) and restores it after.
 */
export default function CountUpText({ text, duration = 1800 }: { text: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = NUMBER.exec(text);

  useEffect(() => {
    const el = ref.current;
    const raw = NUMBER.exec(text)?.[0];
    if (!el || !raw) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = Number(raw.replace(/\D/g, ""));
    const sep = /\D/.exec(raw)?.[0] ?? "";
    const format = (n: number) => (sep ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(n));

    let raf = 0;
    const run = () => {
      const start = performance.now();
      const tick = () => {
        const p = Math.min(1, (performance.now() - start) / duration);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = p < 1 ? format(Math.round(target * eased)) : raw;
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      tick();
    };

    el.textContent = format(0);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = raw;
    };
  }, [text, duration]);

  if (!match) return <>{text}</>;
  const before = text.slice(0, match.index);
  const after = text.slice(match.index + match[0].length);
  return (
    <>
      {before}
      {/* `data-final` is drawn invisibly by CSS (::before) to hold the width while counting. */}
      <span className="count" data-final={match[0]}>
        <span ref={ref}>{match[0]}</span>
      </span>
      {after}
    </>
  );
}
