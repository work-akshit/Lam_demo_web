"use client";

import { useEffect, useState } from "react";

type Item = { id: string; text: string; sub: boolean };

/**
 * Table of contents for the legal pages: a sticky list beside the text on desktop,
 * a collapsible "On this page" box on phones. Highlights the section being read.
 */
export default function LegalToc({ items, label }: { items: Item[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      raf = 0;
      // The section being read = the last heading above a line 30% down the window.
      const line = window.innerHeight * 0.3;
      let current = items[0]?.id ?? "";
      for (const it of items) {
        const el = document.getElementById(it.id);
        if (el && el.getBoundingClientRect().top <= line) current = it.id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [items]);

  // Desktop: keep the highlighted entry in view inside the (scrollable) list.
  useEffect(() => {
    const box = document.querySelector<HTMLElement>(".legal-toc__desk");
    const link = box?.querySelector<HTMLElement>('a[aria-current="true"]');
    if (!box || !link || box.offsetParent === null) return;
    const top = link.offsetTop - box.offsetTop;
    if (top < box.scrollTop + 40 || top > box.scrollTop + box.clientHeight - 60) {
      box.scrollTo({ top: Math.max(0, top - box.clientHeight / 3), behavior: "smooth" });
    }
  }, [active]);

  const list = (
    <ol className="legal-toc__list" lang="en">
      {items.map((it) => (
        <li key={it.id} className={it.sub ? "is-sub" : undefined}>
          <a href={`#${it.id}`} aria-current={it.id === active ? "true" : undefined}>
            {it.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <nav className="legal-toc" aria-label={label}>
      {/* Desktop: always open */}
      <div className="legal-toc__desk">
        <p className="eyebrow legal-toc__title">{label}</p>
        {list}
      </div>
      {/* Phones: collapsible */}
      <details className="legal-toc__mob">
        <summary>{label}</summary>
        {list}
      </details>
    </nav>
  );
}
