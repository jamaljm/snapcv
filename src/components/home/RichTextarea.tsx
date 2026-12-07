"use client";

import React, { useRef } from "react";
import { Textarea } from "@nextui-org/react";

const BULLET = /^\s*[-*•]\s+/;

/**
 * A NextUI Textarea with two small helpers:
 *  - "B" wraps the selected text in **double asterisks** (bold).
 *  - "• List" puts "- " in front of the selected lines (bullet points).
 * Templates render these; text without markers renders exactly as before.
 */
export function RichTextarea({
  value,
  onValueChange,
  placeholder = "Enter your description",
  className = "max-w-xs text-gray-600",
}: {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  const toggleBold = () => {
    const el = ref.current;
    const text = value ?? "";
    const start = el?.selectionStart ?? text.length;
    const end = el?.selectionEnd ?? text.length;

    let next: string;
    let selStart: number;
    let selEnd: number;

    const wrapped =
      text.slice(start - 2, start) === "**" && text.slice(end, end + 2) === "**";

    if (wrapped) {
      // Already bold: remove the markers around the selection.
      next = text.slice(0, start - 2) + text.slice(start, end) + text.slice(end + 2);
      selStart = start - 2;
      selEnd = end - 2;
    } else if (start === end) {
      // Nothing selected: insert a placeholder the user can type over.
      const word = "bold text";
      next = text.slice(0, start) + `**${word}**` + text.slice(end);
      selStart = start + 2;
      selEnd = selStart + word.length;
    } else {
      // Keep surrounding spaces outside the markers so "** word**" can't happen.
      const raw = text.slice(start, end);
      const lead = raw.length - raw.trimStart().length;
      const trail = raw.length - raw.trimEnd().length;
      const inner = raw.trim();
      next =
        text.slice(0, start + lead) +
        `**${inner}**` +
        text.slice(end - trail);
      selStart = start + lead + 2;
      selEnd = selStart + inner.length;
    }

    onValueChange(next);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      el.setSelectionRange(selStart, selEnd);
    });
  };

  // Turn the selected lines (or the current line) into bullet points.
  // If they are all bullets already, remove the bullets instead.
  const toggleList = () => {
    const el = ref.current;
    const text = value ?? "";
    const start = el?.selectionStart ?? text.length;
    const end = el?.selectionEnd ?? text.length;

    const lineStart = text.lastIndexOf("\n", start - 1) + 1;
    const nl = text.indexOf("\n", Math.max(end - (end > start ? 1 : 0), start));
    const lineEnd = nl === -1 ? text.length : nl;

    const lines = text.slice(lineStart, lineEnd).split("\n");
    const allBullets = lines.every((l) => BULLET.test(l) || !l.trim());
    const changed = lines
      .map((l) => {
        if (!l.trim()) return l;
        return allBullets ? l.replace(BULLET, "") : `- ${l.replace(BULLET, "")}`;
      })
      .join("\n");

    const next = text.slice(0, lineStart) + changed + text.slice(lineEnd);
    onValueChange(next);
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      el.setSelectionRange(lineStart, lineStart + changed.length);
    });
  };

  return (
    <div className={`w-full flex flex-col gap-1 ${className}`}>
      <Textarea
        ref={ref}
        variant="bordered"
        labelPlacement="outside"
        placeholder={placeholder}
        value={value}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onValueChange(e.target.value)
        }
        onKeyDown={(e: React.KeyboardEvent) => {
          if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
            e.preventDefault();
            toggleBold();
          }
        }}
        classNames={{
          inputWrapper: "border-1 shadow-none",
        }}
      />
      <div className="flex items-center gap-2 text-[11px] text-gray-400">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()} // keep the selection
          onClick={toggleBold}
          title="Bold (Ctrl/⌘ + B)"
          aria-label="Bold selected text"
          className="h-6 w-6 rounded-md border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-50"
        >
          B
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={toggleList}
          title="Bullet points"
          aria-label="Turn lines into bullet points"
          className="h-6 rounded-md border border-gray-200 px-1.5 text-xs text-gray-700 hover:bg-gray-50"
        >
          • List
        </button>
        <span>Bold: **text** · Bullet: start a line with -</span>
      </div>
    </div>
  );
}
