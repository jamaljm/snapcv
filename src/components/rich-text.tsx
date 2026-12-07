import React from "react";
import { cn } from "@/lib/utils";

/**
 * Light formatting for plain-text fields (summaries, descriptions):
 *
 *  - **double asterisks** make text bold.
 *  - A line that starts with "- ", "* " or "• " becomes a bullet point.
 *
 * Both are opt-in. Text that uses neither renders exactly as before, so
 * existing profiles look identical. No HTML is ever interpreted.
 */

// Matches **bold** spans. Non-greedy, must contain at least one non-space
// char right after the opening and right before the closing markers.
const BOLD_SOURCE = String.raw`\*\*(?=\S)([\s\S]*?\S)\*\*`;

// A bullet line: optional indent, then -, * or •, then a space.
export const BULLET_RE = /^\s*[-*•]\s+/;

/** True when the text has at least one bullet line. */
export function hasBullets(input?: string | null): boolean {
  return !!input && input.split(/\r?\n/).some((l) => BULLET_RE.test(l));
}

export type RichSegment = { text: string; bold: boolean };

export function parseRichText(input: string): RichSegment[] {
  if (!input) return [];
  const out: RichSegment[] = [];
  let last = 0;
  const re = new RegExp(BOLD_SOURCE, "g");
  let m: RegExpExecArray | null;
  while ((m = re.exec(input)) !== null) {
    const start = m.index;
    if (start > last) out.push({ text: input.slice(last, start), bold: false });
    out.push({ text: m[1], bold: true });
    last = start + m[0].length;
  }
  if (last < input.length) out.push({ text: input.slice(last), bold: false });
  return out;
}

/** Plain text with the ** markers removed (for alt text, meta tags, etc). */
export function stripRichText(input: string): string {
  return input ? input.replace(new RegExp(BOLD_SOURCE, "g"), "$1") : input;
}

export type RichBlock =
  | { type: "text"; text: string }
  | { type: "list"; items: string[] };

/**
 * Split text into paragraphs and bullet lists. Returns a single text block
 * (the untouched input) when there are no bullet lines.
 */
export function parseBlocks(input: string): RichBlock[] {
  if (!input) return [];
  const lines = input.split(/\r?\n/);
  if (!lines.some((l) => BULLET_RE.test(l))) return [{ type: "text", text: input }];

  const blocks: RichBlock[] = [];
  let textBuf: string[] = [];
  let listBuf: string[] = [];
  const flushText = () => {
    const t = textBuf.join("\n").trim();
    if (t) blocks.push({ type: "text", text: t });
    textBuf = [];
  };
  const flushList = () => {
    if (listBuf.length) blocks.push({ type: "list", items: listBuf });
    listBuf = [];
  };
  for (const line of lines) {
    if (BULLET_RE.test(line)) {
      flushText();
      listBuf.push(line.replace(BULLET_RE, ""));
    } else {
      flushList();
      textBuf.push(line);
    }
  }
  flushText();
  flushList();
  return blocks;
}

function Inline({ text, boldClassName }: { text: string; boldClassName?: string }) {
  return (
    <>
      {parseRichText(text).map((seg, i) =>
        seg.bold ? (
          <strong
            key={i}
            className={cn("font-semibold text-inherit", boldClassName)}
          >
            {seg.text}
          </strong>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
}

/**
 * Renders bold + bullets. Use `inline` where block elements aren't allowed
 * (inside <li>, <span>): then only bold is applied.
 *
 * When bullets are present the output contains <p>/<ul>, so the wrapper
 * must be a <div>, not a <p>.
 */
export function RichText({
  text,
  boldClassName,
  inline = false,
  listClassName,
}: {
  text?: string | null;
  boldClassName?: string;
  inline?: boolean;
  listClassName?: string;
}) {
  if (!text) return null;
  if (inline) return <Inline text={text} boldClassName={boldClassName} />;

  const blocks = parseBlocks(text);
  // No bullets: identical output to the old plain rendering (plus bold).
  if (blocks.length === 1 && blocks[0].type === "text")
    return <Inline text={blocks[0].text} boldClassName={boldClassName} />;

  return (
    <>
      {blocks.map((b, i) =>
        b.type === "text" ? (
          <p key={i} className={i > 0 ? "mt-1" : undefined}>
            <Inline text={b.text} boldClassName={boldClassName} />
          </p>
        ) : (
          <ul
            key={i}
            className={cn(
              "list-disc pl-[1.15em] space-y-0.5 marker:text-gray-400",
              i > 0 && "mt-1",
              listClassName
            )}
          >
            {b.items.map((item, j) => (
              <li key={j}>
                <Inline text={item} boldClassName={boldClassName} />
              </li>
            ))}
          </ul>
        )
      )}
    </>
  );
}
