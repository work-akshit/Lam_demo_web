/** A legal document, block by block (headings, paragraphs, lists), kept word for word. */
export type LegalBlock =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "ul" | "ol"; items: string[] };

export type LegalDoc = { title: string; effective: string; blocks: LegalBlock[] };
