"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import styles from "./Terminal.module.css";
import { CADENCE, SPACES, MEMBERSHIP, MODEL_DEFAULTS } from "../lib/garden";

type Kind = "prompt" | "tool" | "out" | "sys";
interface Line {
  kind: Kind;
  text: string;
  time?: string;
}

const BOOT: Line = {
  kind: "sys",
  text: "flourishing-garden concierge · soma, san francisco · quiet by day, community by night",
};

// Authored intro session (voice-reviewed): the concierge answers, then hands you the keys.
const SCRIPT: Line[] = [
  { kind: "prompt", text: "what's on tonight?" },
  { kind: "tool", text: "cadence --today", time: "0.2s" },
  { kind: "out", text: "Friday → Long-Table Dinner, 19:30. Everyone eats. Members host, guests pitch in." },
  { kind: "prompt", text: "and what is this place, exactly?" },
  {
    kind: "out",
    text:
      "A living lab for human flourishing. A room to practice, build, and care — quiet by day, full by night. Type 'help' and look around.",
  },
];

// —— the floor, queryable. Every answer reads from app/lib/garden.ts, so the
//    concierge and the Floor Model never disagree. ——
const NAV: Record<string, string> = { spaces: "garden", membership: "membership", host: "host" };

function respond(cmd: string): Line[] | "clear" {
  const c = cmd.toLowerCase().trim();
  if (c === "clear") return "clear";
  if (c === "") return [];

  if (c === "help")
    return [
      { kind: "out", text: "commands — help · events · spaces · model · membership · host · whoami · clear" },
      { kind: "out", text: "(spaces, membership and host will also walk you there.)" },
    ];

  if (c === "model") {
    const m = MODEL_DEFAULTS;
    const perMember = m.monthlyDues * (1 - m.scholarshipPct);
    const otherRev = m.eventsPerMonth * m.eventContribution + m.partnerHours * m.partnerRate;
    const breakEven = Math.max(0, Math.ceil((m.fixedMonthly - otherRev) / perMember));
    return [
      { kind: "tool", text: "model --break-even", time: "0.3s" },
      { kind: "out", text: `On the house assumptions, the garden sustains itself at ${breakEven} members. Turn the dials yourself → /model` },
    ];
  }

  if (c === "events" || c === "cadence")
    return [
      { kind: "tool", text: "cadence --week", time: "0.2s" },
      ...CADENCE.map((e) => ({
        kind: "out" as const,
        text: `${e.day}  ${e.name.padEnd(18)} ${e.when.padEnd(7)} ${e.note}`,
      })),
    ];

  if (c === "spaces" || c === "ls" || c === "garden")
    return [
      { kind: "tool", text: "ls /garden", time: "0.1s" },
      ...SPACES.map((s) => ({
        kind: "out" as const,
        text: `${s.code.padEnd(13)} ${s.name.padEnd(16)} ${s.spec}`,
      })),
      { kind: "out", text: "→ opening the catalog…" },
    ];

  if (c === "membership" || c === "apply" || c === "join")
    return [
      { kind: "tool", text: "membership --terms", time: "0.2s" },
      { kind: "out", text: MEMBERSHIP.terms },
      { kind: "out", text: `included — ${MEMBERSHIP.included.join(" · ")}` },
      { kind: "out", text: "→ the application is below." },
    ];

  if (c === "host" || c === "propose")
    return [
      { kind: "tool", text: "host --proposal", time: "0.2s" },
      { kind: "out", text: "Send a proposal: title & intent · format & size · preferred dates & setup · members-only or public." },
      { kind: "out", text: "→ the host form is below." },
    ];

  if (c === "whoami")
    return [
      { kind: "out", text: "a guest — for now. the garden doesn't know your name yet, but the kettle's on. apply and we'll fix that." },
    ];

  // —— easter eggs ——
  if (c === "kettle") return [{ kind: "out", text: "● the kettle's on. it's always on." }];
  if (c.startsWith("sudo")) return [{ kind: "out", text: "no root in the garden. it runs on consent, not privileges." }];
  if (c === "flourish") return [{ kind: "out", text: "↑ that's the whole idea." }];

  return [{ kind: "out", text: `command not found: ${cmd} — try 'help'` }];
}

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
    <div className="mb-2 whitespace-pre-wrap">
      {line.text}
      {caret && (
        <span className="blink" aria-hidden>
          █
        </span>
      )}
    </div>
  );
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
      // navigator: some commands also walk you to the live section
      const target = NAV[cmd.toLowerCase()];
      if (target) {
        const el = document.getElementById(target);
        if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 450);
      }
    },
    [input],
  );

  return (
    <div data-theme="phosphor" className={`${styles.frame} font-terminal text-xl leading-snug`}>
      <div className={styles.bar}>
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className={styles.dot} />
        <span className="ml-2 eyebrow">concierge@flourishing-garden</span>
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
        aria-label="Garden concierge session"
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
