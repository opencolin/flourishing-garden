import type { Metadata } from "next";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { RefCode } from "../components/RefCode";

export const metadata: Metadata = {
  title: "Field Notes — Hermes Garden",
  description: "How this homage was built: the thesis, palette, type, motion, and the build.",
};

const TOC: [string, string][] = [
  ["thesis", "The thesis"],
  ["palette", "Palette"],
  ["type", "Type"],
  ["motion", "Motion"],
  ["build", "The build"],
];

export default function DocsPage() {
  return (
    <>
      <Nav />
      <main id="top" className="flex-1">
        <div className="wrap grid gap-10 py-12 md:grid-cols-[190px_1fr] md:py-16">
          <aside className="hidden md:block">
            <nav className="sticky top-24 flex flex-col gap-2">
              <span className="eyebrow">On this page</span>
              {TOC.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="font-mono text-[13px] text-muted transition-colors hover:text-[#7a5800]">
                  {label}
                </a>
              ))}
            </nav>
          </aside>

          <article className="max-w-2xl font-sans">
            <div className="flex items-baseline justify-between gap-4">
              <span className="eyebrow">Field notes · /docs</span>
              <RefCode slug="docs" />
            </div>
            <h1 className="mt-6 font-display text-4xl font-extrabold uppercase tracking-tight">How this was built</h1>
            <p className="mt-5 text-[15px] leading-7 text-content">
              A reader page in the Nous docs register: Inter for prose, JetBrains Mono for code, a gold
              accent. The marketing page is the instrument; this is the manual.
            </p>

            <h2 id="thesis" className="mt-12 scroll-mt-24 border-l-2 border-[#7a5800] pl-3 font-display text-xl font-extrabold uppercase tracking-tight">
              The thesis
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-content">
              Nous dresses frontier AI like a 1970s scientific institute that learned to code:
              retro-computing, fine-art catalog, and terminal. The rule held throughout the build was a
              single sentence — make it look like an instrument, not an ad.
            </p>

            <h2 id="palette" className="mt-12 scroll-mt-24 border-l-2 border-[#7a5800] pl-3 font-display text-xl font-extrabold uppercase tracking-tight">
              Palette
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-content">
              Two poles. Amber phosphor is the machine; deep blue is the brand and the science. Gold
              tags the catalog. Color is a signal, not a wash.
            </p>
            <div className="mt-4 border-l-2 border-[#7a5800] bg-[rgba(255,215,0,0.08)] p-4 text-[14px] leading-6">
              Guardrail: amber on near-black reads at ~10:1 (AAA). Amber on white fails — never do it.
            </div>
            <pre className="mt-4 overflow-x-auto border-2 border-line bg-[var(--surface)] p-4 font-mono text-[13px] leading-6 text-content">
              <code>{`--amber:          #FFAC02;  /* the machine */
--phosphor-black: #170D02;  /* terminal ground */
--blue:           #0171A9;  /* brand / science */
--gold-ink:       #7A5800;  /* catalog accent */`}</code>
            </pre>

            <h2 id="type" className="mt-12 scroll-mt-24 border-l-2 border-[#7a5800] pl-3 font-display text-xl font-extrabold uppercase tracking-tight">
              Type
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-content">
              A deliberate clash of four registers: a pixel display face for personality, an antique
              serif for prose, monospace as the connective tissue, and a clean grotesk for labels. All
              substitutes are free and OFL, self-hosted, behind a swap seam for the licensed Nous faces.
            </p>

            <h2 id="motion" className="mt-12 scroll-mt-24 border-l-2 border-[#7a5800] pl-3 font-display text-xl font-extrabold uppercase tracking-tight">
              Motion
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-content">
              Mechanical, not playful. A blinking block caret, a marching-ants border, an animated
              gradient stroke, draw-in-then-hold charts, and counters that land on their targets. Loops
              are slow; reveals are quick; everything yields to reduced-motion.
            </p>

            <h2 id="build" className="mt-12 scroll-mt-24 border-l-2 border-[#7a5800] pl-3 font-display text-xl font-extrabold uppercase tracking-tight">
              The build
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-content">
              Shipped as seven versioned releases (v0.1 to v2), each built in its own git worktree,
              reviewed against a brand checklist, then merged and tagged. A council of PM personas
              ratified the roadmap first. Next.js, Tailwind v4, hand-rolled SVG — no charting library,
              no UI kit.
            </p>
            <p className="mt-6 text-[13px] text-muted">
              Full field guide: <code className="font-mono">docs/brand/BRAND-AND-DESIGN-GUIDE.md</code>.
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
