import { site } from "../lib/site";
import { ThemeToggle } from "./ThemeToggle";

// Sticky, mono, two-line wordmark + uppercase links + external ↗ + theme toggle.
export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-sm">
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="group leading-[0.82]" aria-label={`${site.name} — home`}>
          {site.wordmark.map((line) => (
            <span
              key={line}
              className="block font-display text-[15px] font-extrabold uppercase tracking-tight"
            >
              {line}
            </span>
          ))}
        </a>

        <nav className="flex items-center gap-5 font-mono text-[0.6875rem] uppercase tracking-[0.18em]">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-muted transition-colors duration-150 hover:text-content"
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://github.com/NousResearch"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted transition-colors duration-150 hover:text-content"
          >
            Source <span aria-hidden>↗</span>
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
