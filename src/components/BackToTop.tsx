"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon } from "@/components/icons";

/** Floating "back to top" button: appears once the reader has scrolled past the first screen. */
export default function BackToTop({ label }: { label: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      setVisible(window.scrollY > window.innerHeight * 0.8);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const toTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    // Move keyboard focus back to the start of the page as well.
    document.querySelector<HTMLElement>(".site-header__logo")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      className="to-top"
      aria-label={label}
      title={label}
      data-visible={visible}
      inert={!visible}
      onClick={toTop}
    >
      <ArrowUpIcon width={22} height={22} />
    </button>
  );
}
