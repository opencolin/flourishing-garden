import { site } from "../lib/site";
import { version } from "../lib/version";

// Footer: wordmark + place line, → links (external open a new tab), version stamp.
export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-dashed border-line">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1fr_auto]">
        <div>
          <div className="font-display text-2xl font-extrabold uppercase leading-[0.82]">
            {site.wordmark.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </div>
          <p className="mt-4 eyebrow">A living lab for human flourishing · SoMa, San Francisco</p>
          <p className="mt-4 max-w-md font-serif italic text-muted">{site.tagline}</p>
        </div>

        <nav className="flex flex-col gap-1.5 font-mono text-sm">
          {site.links.map((l) => {
            const external = l.href.startsWith("http");
            return (
              <a
                key={l.href}
                href={l.href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="text-muted transition-colors duration-150 hover:text-content"
              >
                <span aria-hidden>→</span> {l.label}
              </a>
            );
          })}
        </nav>
      </div>

      <div className="wrap flex flex-wrap items-center justify-between gap-3 pb-10 eyebrow">
        <span>Quiet by day · Community by night</span>
        <span className="tabular-nums">
          {site.name} v{version.version} · {version.sha} · San Francisco · {version.year}
        </span>
      </div>
    </footer>
  );
}
