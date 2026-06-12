"use client";

import { useEffect, useRef, useState } from "react";

// Count-up to a fixed target on enter; deceleration ease; monotonic; tabular-nums.
// Reduced-motion (or no IntersectionObserver) -> lands on the final value instantly.
export function Counter({
  to,
  decimals = 0,
  prefix = "",
  suffix = "",
  label,
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setV(to);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const dur = 1300;
            const t0 = performance.now();
            const tick = (now: number) => {
              const p = Math.min(1, (now - t0) / dur);
              const eased = 1 - Math.pow(1 - p, 3); // decelerate
              setV(to * eased);
              if (p < 1) requestAnimationFrame(tick);
              else setV(to);
            };
            requestAnimationFrame(tick);
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  const shown = v.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <div ref={ref}>
      <div className="font-display text-4xl font-extrabold leading-none tabular-nums md:text-5xl">
        {prefix}
        {shown}
        {suffix}
      </div>
      <div className="mt-2 eyebrow">{label}</div>
    </div>
  );
}
