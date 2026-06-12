"use client";

import { useEffect, useRef, useState } from "react";

// Hand-rolled SVG line chart. Draws in left-to-right on enter, then HOLDS (no loop).
// Reduced-motion -> drawn immediately. pathLength=1 makes the dash math resolution-free.
export function Chart({
  data,
  label,
  stat,
  className = "",
}: {
  data: number[];
  label: string;
  stat: string;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const W = 300;
  const H = 96;
  const pad = 5;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data.map((d, i) => {
    const x = pad + (i / (data.length - 1)) * (W - 2 * pad);
    const y = pad + (1 - (d - min) / range) * (H - 2 * pad);
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  });

  return (
    <div className={className}>
      <div className="flex items-baseline justify-between">
        <span className="eyebrow">{label}</span>
        <span className="font-mono text-sm tabular-nums text-accent">{stat}</span>
      </div>
      <svg ref={ref} viewBox={`0 0 ${W} ${H}`} className="mt-2 w-full" preserveAspectRatio="none" aria-hidden>
        <line x1={pad} y1={H - pad} x2={W - pad} y2={H - pad} stroke="var(--line)" strokeWidth="1" />
        <path
          d={pts.join(" ")}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.75"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: shown ? 0 : 1,
            transition: "stroke-dashoffset 1.6s cubic-bezier(0.4,0,0.2,1)",
          }}
        />
      </svg>
    </div>
  );
}
