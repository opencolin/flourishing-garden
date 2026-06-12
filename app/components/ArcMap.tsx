"use client";

import { useEffect, useRef, useState } from "react";

// Great-circle arc-map on an orthographic globe wireframe. Arcs draw in then HOLD;
// nodes pulse. Reduced-motion -> static, drawn. v2 swaps the renderer to WebGL on
// the SAME node/arc data (council Q3).
const C = 150;
const R = 122;
const NODES: [number, number][] = [
  [110, 92], [172, 80], [96, 150], [200, 138],
  [140, 198], [210, 196], [82, 120], [182, 112],
];
const ARCS: [number, number][] = [
  [0, 3], [6, 1], [2, 5], [7, 4], [0, 5], [1, 4], [2, 7],
];

function arcPath(a: [number, number], b: [number, number]) {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const bow = len * 0.32;
  // bow away from the globe center for a natural over-the-surface curve
  const sign = (mx - C) * nx + (my - C) * ny >= 0 ? 1 : -1;
  const cx = mx + nx * bow * sign;
  const cy = my + ny * bow * sign;
  return `M${a[0]} ${a[1]} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b[0]} ${b[1]}`;
}

export function ArcMap({ className = "" }: { className?: string }) {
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

  const lat = [-2, -1, 0, 1, 2].map((k) => {
    const dy = (k * R) / 3;
    const rx = Math.sqrt(Math.max(0, R * R - dy * dy));
    return { cy: C + dy, rx, ry: rx * 0.2 };
  });
  const merid = [0.28, 0.62, 1].map((f) => ({ rx: R * f }));

  return (
    <svg ref={ref} viewBox="0 0 300 300" className={`w-full ${className}`} role="img" aria-label="Global training node map">
      <circle cx={C} cy={C} r={R} fill="none" stroke="var(--line)" strokeWidth="1" />
      {lat.map((l, i) => (
        <ellipse key={`la${i}`} cx={C} cy={l.cy} rx={l.rx} ry={l.ry} fill="none" stroke="var(--line)" strokeWidth="0.75" />
      ))}
      {merid.map((m, i) => (
        <ellipse key={`me${i}`} cx={C} cy={C} rx={m.rx} ry={R} fill="none" stroke="var(--line)" strokeWidth="0.75" />
      ))}

      {/* slow radar sweep — showpiece motion; stilled under reduced-motion */}
      <line
        x1={C}
        y1={C}
        x2={C}
        y2={C - R}
        stroke="var(--accent)"
        strokeWidth="1"
        opacity="0.4"
        style={{ transformOrigin: `${C}px ${C}px`, animation: "spin-slow 9s linear infinite" }}
      />

      {ARCS.map(([i, j], k) => (
        <path
          key={`arc${k}`}
          d={arcPath(NODES[i], NODES[j])}
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          pathLength={1}
          style={{
            strokeDasharray: 1,
            strokeDashoffset: shown ? 0 : 1,
            transition: `stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1) ${k * 0.12}s`,
          }}
        />
      ))}

      {NODES.map(([x, y], i) => (
        <g key={`n${i}`}>
          <circle cx={x} cy={y} r="6" fill="var(--accent)" opacity="0.18" className="pulse" />
          <circle cx={x} cy={y} r="2.5" fill="var(--accent)" />
        </g>
      ))}
    </svg>
  );
}
