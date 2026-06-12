"use client";

import { useEffect, useState } from "react";

// One genuinely-live number (council cross-cutting must-have): real star count of a
// real Nous repo, fetched client-side with a graceful fallback. Never breaks the page.
export function LiveStat() {
  const [stars, setStars] = useState<number | null>(null);
  const [ok, setOk] = useState(true);

  useEffect(() => {
    let alive = true;
    fetch("https://api.github.com/repos/PsycheFoundation/psyche")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("rate"))))
      .then((d: { stargazers_count?: number }) => {
        if (alive && typeof d.stargazers_count === "number") setStars(d.stargazers_count);
        else if (alive) setOk(false);
      })
      .catch(() => {
        if (alive) setOk(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 eyebrow" title="Live from the GitHub API">
      <span className={`inline-block h-1.5 w-1.5 rounded-full bg-accent ${ok ? "pulse" : ""}`} />
      PsycheFoundation/psyche ★{" "}
      <span className="tabular-nums">{stars !== null ? stars.toLocaleString("en-US") : ok ? "…" : "—"}</span>
    </span>
  );
}
