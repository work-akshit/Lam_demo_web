import { Fragment, type CSSProperties } from "react";

/**
 * Splits a heading into word spans (`.w`, each with its index in `--i`) so CSS can
 * stagger them in (blur + rise, à la React Bits "BlurText"). Pure markup: no JS ships.
 *
 * - Only plain spaces split words, so a French non-breaking space ("normal ?") keeps
 *   its punctuation glued to the word.
 * - The optional highlighted tail is wrapped in `.hl`, with `--n` = its first word index,
 *   so the marker sweep can start once the words before it have landed.
 */
function words(text: string, from: number) {
  let i = from;
  const nodes = text.split(/([ \t\n]+)/).map((part, k) => {
    if (!part) return null;
    if (/^[ \t\n]+$/.test(part)) return <Fragment key={k}>{part}</Fragment>;
    return (
      <span key={k} className="w" style={{ "--i": i++ } as CSSProperties}>
        {part}
      </span>
    );
  });
  return { nodes, next: i };
}

export default function SplitTitle({ text, hl }: { text: string; hl?: string }) {
  const head = words(text, 0);
  const tail = hl ? words(hl, head.next) : null;
  return (
    <>
      {head.nodes}
      {tail && (
        <span className="hl" style={{ "--n": head.next } as CSSProperties}>
          {tail.nodes}
        </span>
      )}
    </>
  );
}
