"use client";

import { useEffect, useRef, useState } from "react";

type Props = { prefix: string; words: string[]; suffix?: string; interval?: number };

/**
 * "LAM checks your child's [throat → head shape → cough …]" (React Bits "RotatingText").
 * The current word flips in from below while the previous one leaves upward, and the
 * pill eases to the new word's width. Screen readers get the whole sentence once
 * (visually hidden); the moving part is aria-hidden. Rotation pauses off-screen, in a
 * background tab, and never starts with prefers-reduced-motion.
 */
export default function RotatingWords({ prefix, words, suffix = "", interval = 2200 }: Props) {
  // `tick` counts every change so each word mounts fresh (restarting its animation).
  const [{ tick, index, prev }, setState] = useState({ tick: 0, index: 0, prev: -1 });
  const boxRef = useRef<HTMLSpanElement>(null);
  const measureRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || words.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let inView = true;
    const io = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting));
    io.observe(box);
    const timer = setInterval(() => {
      if (!inView || document.hidden) return;
      setState((s) => ({ tick: s.tick + 1, index: (s.index + 1) % words.length, prev: s.index }));
    }, interval);
    return () => {
      clearInterval(timer);
      io.disconnect();
    };
  }, [words.length, interval]);

  // Size the pill to the current word (measured from hidden copies, so it can transition).
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const fit = () => {
      const w = measureRefs.current[index]?.offsetWidth;
      if (w) box.style.width = `${w}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [index]);

  const sentence = `${prefix}${words.join(", ")}${suffix}`;

  return (
    <p className="rotator">
      <span className="sr-only">{sentence}</span>
      <span aria-hidden="true">
        {prefix}
        {/* Phones: the pill starts its own line, so the line count never changes (see .rotator__br) */}
        <br className="rotator__br" />
        <span className="rotator__box" ref={boxRef}>
          {prev >= 0 && (
            <span key={`out-${tick}`} className="rotator__word rotator__word--out">
              {words[prev]}
            </span>
          )}
          <span key={`in-${tick}`} className={tick ? "rotator__word rotator__word--in" : "rotator__word"}>
            {words[index]}
          </span>
          <span className="rotator__measure">
            {words.map((w, i) => (
              <span
                key={w}
                ref={(el) => {
                  measureRefs.current[i] = el;
                }}
              >
                {w}
              </span>
            ))}
          </span>
        </span>
        {suffix}
      </span>
    </p>
  );
}
