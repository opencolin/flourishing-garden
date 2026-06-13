"use client";

import { useEffect, useState } from "react";
import { CADENCE } from "../lib/garden";

// The "kettle's-on" readout. Genuinely computed from the visitor's local clock —
// never a faked gauge. Quiet hours by day, community by night, resting overnight.
// Updates every 30s so the floor is telling you the time, not showing a render.

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MODE_LABEL = {
  quiet: "Quiet hours",
  community: "Community night",
  rest: "Garden resting",
} as const;

type Mode = keyof typeof MODE_LABEL;

function compute(d: Date) {
  const day = DAYS[d.getDay()];
  const h = d.getHours();
  const clock = `${String(h).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  const mode: Mode = h >= 9 && h < 17 ? "quiet" : h >= 17 && h < 23 ? "community" : "rest";
  const today = CADENCE.find((c) => c.day === day);
  return { day, clock, mode, today };
}

export function GardenStatus() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(t);
  }, []);

  const s = now ? compute(now) : null;

  return (
    <div className="ants bg-surface px-4 py-3 font-mono text-xs">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.18em] text-accent">
          <span className="pulse inline-block h-2 w-2 rounded-full bg-accent" aria-hidden />
          In the garden now
        </span>
        <span className="tabular-nums text-muted">
          {s ? `${s.day.toUpperCase()} · ${s.clock}` : "— · --:--"}
        </span>
        <span className="uppercase tracking-[0.18em]">
          {s ? MODE_LABEL[s.mode] : " "}
        </span>
        {s?.today && (
          <span className="text-muted">
            <span className="text-content">{s.today.name}</span> · {s.today.when} — {s.today.note}
          </span>
        )}
      </div>
    </div>
  );
}
