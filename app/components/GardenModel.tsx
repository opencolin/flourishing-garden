"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Chart } from "./Chart";
import { MODEL_DEFAULTS } from "../lib/garden";

// The Floor Model — a live operating-model instrument. Drag a dial, the break-even
// recomputes and the chart repaints. Reads MODEL_DEFAULTS (the same numbers the
// concierge `model` command prints), so the REPL and the instrument never disagree.
// Scenario state is URL-encoded (a permalink) and persisted to localStorage.

type Inputs = {
  members: number;
  dues: number;
  scholarship: number; // 0..1
  events: number;
  partnerHours: number;
  fixed: number;
};

const DEFAULTS: Inputs = {
  members: MODEL_DEFAULTS.members,
  dues: MODEL_DEFAULTS.monthlyDues,
  scholarship: MODEL_DEFAULTS.scholarshipPct,
  events: MODEL_DEFAULTS.eventsPerMonth,
  partnerHours: MODEL_DEFAULTS.partnerHours,
  fixed: MODEL_DEFAULTS.fixedMonthly,
};
const EVENT_CONTRIB = MODEL_DEFAULTS.eventContribution;
const PARTNER_RATE = MODEL_DEFAULTS.partnerRate;
const STORAGE_KEY = "fg-model-v1";

const usd = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function surplusAt(members: number, i: Inputs) {
  const duesRev = members * (1 - i.scholarship) * i.dues;
  const otherRev = i.events * EVENT_CONTRIB + i.partnerHours * PARTNER_RATE;
  return duesRev + otherRev - i.fixed;
}

function compute(i: Inputs) {
  const paying = Math.round(i.members * (1 - i.scholarship));
  const duesRev = paying * i.dues;
  const eventsRev = i.events * EVENT_CONTRIB;
  const partnerRev = i.partnerHours * PARTNER_RATE;
  const revenue = duesRev + eventsRev + partnerRev;
  const surplus = revenue - i.fixed;
  const perMember = i.dues * (1 - i.scholarship);
  const breakEven = perMember > 0 ? Math.max(0, Math.ceil((i.fixed - eventsRev - partnerRev) / perMember)) : Infinity;
  return { paying, duesRev, eventsRev, partnerRev, revenue, surplus, breakEven };
}

// —— URL <-> state (compact, only what differs travels) ——
const KEYS: [keyof Inputs, string][] = [
  ["members", "m"], ["dues", "d"], ["scholarship", "s"],
  ["events", "e"], ["partnerHours", "h"], ["fixed", "f"],
];

function readURL(): Partial<Inputs> | null {
  try {
    const p = new URLSearchParams(window.location.search);
    const out: Partial<Inputs> = {};
    let any = false;
    for (const [k, q] of KEYS) {
      const raw = p.get(q);
      if (raw == null) continue;
      const n = Number(raw);
      if (!Number.isFinite(n)) continue;
      out[k] = k === "scholarship" ? n / 100 : n;
      any = true;
    }
    return any ? out : null;
  } catch {
    return null;
  }
}

function writeURL(i: Inputs) {
  try {
    const p = new URLSearchParams();
    for (const [k, q] of KEYS) p.set(q, String(k === "scholarship" ? Math.round(i[k] * 100) : i[k]));
    window.history.replaceState(null, "", `${window.location.pathname}?${p.toString()}`);
  } catch {
    /* ignore */
  }
}

function Dial({
  label, value, min, max, step, onChange, display,
}: {
  label: string; value: number; min: number; max: number; step: number;
  onChange: (v: number) => void; display: string;
}) {
  return (
    <label className="block">
      <div className="flex items-baseline justify-between gap-3">
        <span className="eyebrow">{label}</span>
        <span className="font-mono text-sm tabular-nums text-content">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full"
        style={{ accentColor: "var(--color-accent)" }}
        aria-label={label}
      />
    </label>
  );
}

export function GardenModel() {
  const [i, setI] = useState<Inputs>(DEFAULTS);
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);

  // load: URL wins, then localStorage, else defaults
  useEffect(() => {
    const fromUrl = readURL();
    if (fromUrl) {
      setI((s) => ({ ...s, ...fromUrl }));
    } else {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setI((s) => ({ ...s, ...(JSON.parse(raw) as Partial<Inputs>) }));
      } catch {
        /* ignore */
      }
    }
    setHydrated(true);
  }, []);

  // persist (debounced) once hydrated
  useEffect(() => {
    if (!hydrated) return;
    const t = setTimeout(() => {
      writeURL(i);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(i));
      } catch {
        /* ignore */
      }
    }, 250);
    return () => clearTimeout(t);
  }, [i, hydrated]);

  const o = useMemo(() => compute(i), [i]);
  const set = (k: keyof Inputs) => (v: number) => setI((s) => ({ ...s, [k]: v }));

  // surplus curve across a member sweep, for the chart (repaints as dials move)
  const curve = useMemo(() => {
    const top = Math.max(i.members * 1.6, o.breakEven * 1.4, 60);
    return Array.from({ length: 40 }, (_, k) => surplusAt((k / 39) * top, i));
  }, [i, o.breakEven]);

  const copyLink = useCallback(async () => {
    try {
      writeURL(i);
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  }, [i]);

  const sustains = o.surplus >= 0;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.05fr]">
      {/* —— dials —— */}
      <div className="card-hard p-6">
        <div className="flex items-baseline justify-between">
          <span className="eyebrow">Dials</span>
          <span className="eyebrow text-accent">Illustrative model</span>
        </div>
        <div className="mt-6 grid gap-6">
          <Dial label="Members" value={i.members} min={0} max={400} step={5} onChange={set("members")} display={String(i.members)} />
          <Dial label="Monthly dues" value={i.dues} min={0} max={600} step={10} onChange={set("dues")} display={usd(i.dues)} />
          <Dial label="Scholarship seats" value={Math.round(i.scholarship * 100)} min={0} max={50} step={5} onChange={(v) => set("scholarship")(v / 100)} display={`${Math.round(i.scholarship * 100)}%`} />
          <Dial label="Events / month" value={i.events} min={0} max={40} step={1} onChange={set("events")} display={String(i.events)} />
          <Dial label="Partner hours / month" value={i.partnerHours} min={0} max={160} step={5} onChange={set("partnerHours")} display={String(i.partnerHours)} />
          <Dial label="Fixed cost / month" value={i.fixed} min={5000} max={60000} step={1000} onChange={set("fixed")} display={usd(i.fixed)} />
        </div>
        <div className="mt-7 flex flex-wrap gap-3 font-mono text-xs uppercase tracking-[0.14em]">
          <button type="button" onClick={copyLink} className="border-2 border-frame px-3 py-2 transition-colors hover:bg-content hover:text-canvas">
            {copied ? "Link copied ✓" : "Copy scenario link"}
          </button>
          <button type="button" onClick={() => setI(DEFAULTS)} className="border-2 border-frame px-3 py-2 text-muted transition-colors hover:text-content">
            Reset
          </button>
        </div>
      </div>

      {/* —— readout —— */}
      <div className="flex flex-col gap-5">
        <div className={`ants bg-surface p-6 ${sustains ? "" : ""}`}>
          <span className="eyebrow">Verdict</span>
          <p className="mt-3 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight md:text-3xl">
            {sustains ? "The garden sustains itself." : "Not yet sustaining."}
          </p>
          <p className="mt-3 font-serif text-[15px] text-muted">
            {sustains
              ? `At ${i.members} members and ${usd(i.dues)} dues, the garden runs a surplus of ${usd(o.surplus)} a month. It breaks even at ${o.breakEven} members.`
              : `Short ${usd(-o.surplus)} a month. On these dials the garden breaks even at ${o.breakEven} members — ${Math.max(0, o.breakEven - i.members)} more than today.`}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card-hard p-5">
            <div className="eyebrow">Monthly surplus</div>
            <div className={`mt-2 font-display text-4xl font-extrabold tabular-nums ${sustains ? "text-accent" : "text-[var(--color-signal)]"}`}>
              {o.surplus >= 0 ? "+" : "−"}{usd(Math.abs(o.surplus))}
            </div>
          </div>
          <div className="card-hard p-5">
            <div className="eyebrow">Break-even</div>
            <div className="mt-2 font-display text-4xl font-extrabold tabular-nums">{o.breakEven}</div>
            <div className="mt-1 eyebrow">members</div>
          </div>
        </div>

        <div className="card-hard p-5">
          <table className="w-full font-mono text-sm tabular-nums">
            <tbody>
              <tr className="text-muted"><td className="py-1">Dues · {o.paying} paying</td><td className="py-1 text-right text-content">{usd(o.duesRev)}</td></tr>
              <tr className="text-muted"><td className="py-1">Events · {i.events}/mo</td><td className="py-1 text-right text-content">{usd(o.eventsRev)}</td></tr>
              <tr className="text-muted"><td className="py-1">Partner hours · {i.partnerHours}</td><td className="py-1 text-right text-content">{usd(o.partnerRev)}</td></tr>
              <tr className="border-t-2 border-line"><td className="py-1.5">Revenue</td><td className="py-1.5 text-right text-content">{usd(o.revenue)}</td></tr>
              <tr className="text-muted"><td className="py-1">Fixed cost</td><td className="py-1 text-right text-content">−{usd(i.fixed)}</td></tr>
              <tr className="border-t-2 border-frame font-semibold"><td className="py-1.5">Surplus / month</td><td className={`py-1.5 text-right ${sustains ? "text-accent" : "text-[var(--color-signal)]"}`}>{o.surplus >= 0 ? "+" : "−"}{usd(Math.abs(o.surplus))}</td></tr>
            </tbody>
          </table>
        </div>

        <div className="card-hard p-5">
          <Chart data={curve} label="Surplus vs members" stat={`break-even ${o.breakEven}`} />
          <p className="mt-2 eyebrow">Sweeps 0 → {Math.round(Math.max(i.members * 1.6, o.breakEven * 1.4, 60))} members · line crosses zero at break-even</p>
        </div>
      </div>
    </div>
  );
}
