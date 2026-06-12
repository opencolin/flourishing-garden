"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./Terminal.module.css";

type Kind = "prompt" | "tool" | "out" | "sys";
interface Line {
  kind: Kind;
  text: string;
  time?: string;
}

const BOOT: Line = { kind: "sys", text: "hermes agent v0.16.0 · host: garden-01 · uptime 38d · MIT" };

// Authored session (voice-reviewed): memory recall -> apply -> persist as a skill.
const SCRIPT: Line[] = [
  { kind: "prompt", text: "how did we fix that docker networking issue last month?" },
  { kind: "tool", text: 'session_search "docker networking"', time: "1.4s" },
  {
    kind: "out",
    text:
      "Found it — Feb 12 session. The containers couldn't reach each other on the default bridge. We switched to a custom overlay network, added explicit aliases, and set dns: 8.8.8.8 as a fallback.",
  },
  { kind: "prompt", text: "ship it here too — and remember it as a skill" },
  { kind: "tool", text: 'skill_write "docker-overlay-fix"', time: "0.3s" },
  { kind: "out", text: "Done. I'll reach for it next time without asking." },
];

function LineView({ line, caret }: { line: Line; caret?: boolean }) {
  if (line.kind === "sys") {
    return <div className="mb-3 text-base text-muted">{line.text}</div>;
  }
  if (line.kind === "tool") {
    return (
      <div className="mb-1 flex items-baseline justify-between gap-4 text-muted">
        <span>{line.text}</span>
        {line.time && <span className="shrink-0 tabular-nums">{line.time}</span>}
      </div>
    );
  }
  if (line.kind === "prompt") {
    return (
      <div className="mb-1">
        <span className="text-accent">❯</span> {line.text}
        {caret && (
          <span className="blink" aria-hidden>
            █
          </span>
        )}
      </div>
    );
  }
  return (
    <div className="mb-3">
      {line.text}
      {caret && (
        <span className="blink" aria-hidden>
          █
        </span>
      )}
    </div>
  );
}

function respond(cmd: string): Line[] | "clear" {
  const c = cmd.toLowerCase();
  if (c === "clear") return "clear";
  if (c === "") return [];
  if (c === "help")
    return [{ kind: "out", text: "commands — help · skills · setup · whoami · clear. (or just talk to it.)" }];
  if (c === "skills")
    return [
      { kind: "tool", text: "skill_list", time: "0.1s" },
      {
        kind: "out",
        text:
          "claude-code · codex · imessage · findmy · macos-computer-use · ascii-art · architecture-diagram · … (auto-generated, growing)",
      },
    ];
  if (c === "setup" || c === "hermes setup")
    return [
      { kind: "tool", text: "hermes setup", time: "0.6s" },
      {
        kind: "out",
        text: "✓ gateway linked · ✓ memory mounted · ✓ sandbox: docker — now pick a channel: telegram / discord / slack / cli",
      },
    ];
  if (c === "whoami")
    return [{ kind: "out", text: "hermes — your agent. i live on this server now, and i remember." }];
  return [{ kind: "out", text: `command not found: ${cmd} — try 'help'` }];
}

export function Terminal() {
  const [rendered, setRendered] = useState<Line[]>([]);
  const [partial, setPartial] = useState<{ line: Line; n: number } | null>(null);
  const [history, setHistory] = useState<Line[]>([]);
  const [interactive, setInteractive] = useState(false);
  const [input, setInput] = useState("");
  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // autoplay typewriter (full transcript instantly under reduced-motion)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRendered([BOOT, ...SCRIPT]);
      setInteractive(true);
      return;
    }
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const done: Line[] = [BOOT];
    setRendered([BOOT]);
    let li = 0;
    const after = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));

    function typeLine() {
      if (cancelled) return;
      if (li >= SCRIPT.length) {
        setInteractive(true);
        return;
      }
      const line = SCRIPT[li];
      if (line.kind === "tool") {
        after(380, () => {
          if (cancelled) return;
          done.push(line);
          setRendered([...done]);
          li += 1;
          after(360, typeLine);
        });
        return;
      }
      let n = 0;
      const step = () => {
        if (cancelled) return;
        n += 1;
        setPartial({ line, n });
        if (n >= line.text.length) {
          setPartial(null);
          done.push(line);
          setRendered([...done]);
          li += 1;
          after(line.kind === "prompt" ? 520 : 320, typeLine);
          return;
        }
        let d = 16 + Math.random() * 46; // variable speed
        if (Math.random() < 0.05) d += 240; // occasional human pause
        after(d, step);
      };
      after(line.kind === "prompt" ? 340 : 160, step);
    }
    after(550, typeLine);
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  // keep the latest line in view
  useEffect(() => {
    const el = screenRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [rendered, partial, history, interactive]);

  const focusInput = useCallback(() => inputRef.current?.focus(), []);

  const run = useCallback(
    (e: FormEvent) => {
      e.preventDefault();
      const cmd = input.trim();
      const res = respond(cmd);
      if (res === "clear") {
        setHistory([]);
        setInput("");
        return;
      }
      if (cmd === "") return;
      setHistory((h) => [...h, { kind: "prompt", text: cmd }, ...res]);
      setInput("");
    },
    [input],
  );

  return (
    <div data-theme="phosphor" className={`${styles.frame} font-terminal text-xl leading-snug`}>
      <div className={styles.bar}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className="ml-2 eyebrow">hermes@garden-01</span>
        <span className="ml-auto inline-flex items-center gap-1.5 eyebrow">
          <span className="pulse inline-block h-1.5 w-1.5 rounded-full bg-accent" /> live
        </span>
      </div>

      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <div
        ref={screenRef}
        className={styles.screen}
        onClick={focusInput}
        role="log"
        aria-label="Hermes agent session"
      >
        {rendered.map((l, i) => (
          <LineView key={`r${i}`} line={l} />
        ))}
        {partial && <LineView line={{ ...partial.line, text: partial.line.text.slice(0, partial.n) }} caret />}
        {history.map((l, i) => (
          <LineView key={`h${i}`} line={l} />
        ))}
        {interactive && (
          <form onSubmit={run} className="mt-1 flex items-center gap-2">
            <span className="text-accent">❯</span>
            <input
              ref={inputRef}
              className={styles.input}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              aria-label="Type a command"
              autoComplete="off"
              spellCheck={false}
            />
          </form>
        )}
      </div>
    </div>
  );
}
