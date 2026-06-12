"use client";

import { useState } from "react";

// Mono command row with a prompt glyph and click-to-copy + "copied" state.
export function CommandLine({ command, glyph = "❯" }: { command: string; glyph?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex items-center justify-between gap-4 border-2 border-frame bg-surface px-4 py-3 font-mono text-sm">
      <code className="truncate">
        <span className="text-accent">{glyph}</span> {command}
      </code>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy command to clipboard"
        className="shrink-0 cursor-pointer border border-line px-2 py-1 text-[0.625rem] uppercase tracking-[0.18em] text-muted transition-colors duration-150 hover:text-content hover:border-frame"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
