"use client";

import { useEffect, useState } from "react";

type Theme = "paper" | "phosphor";

// Flips the whole site between the two poles. Persisted; no-flash via the inline
// script in layout.tsx that sets data-theme before paint.
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("paper");

  useEffect(() => {
    const cur = document.documentElement.getAttribute("data-theme");
    setTheme(cur === "phosphor" ? "phosphor" : "paper");
  }, []);

  function toggle() {
    const next: Theme = theme === "paper" ? "phosphor" : "paper";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("ff-theme", next);
    } catch {
      /* storage unavailable — toggle still works for the session */
    }
    setTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${theme === "paper" ? "phosphor" : "paper"} theme`}
      className="inline-flex items-center gap-1.5 border border-line px-2 py-1 text-muted transition-colors duration-150 hover:border-frame hover:text-content"
    >
      <span aria-hidden>{theme === "paper" ? "◐" : "◑"}</span>
      {theme === "paper" ? "Phosphor" : "Paper"}
    </button>
  );
}
