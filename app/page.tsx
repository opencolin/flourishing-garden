import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Divider } from "./components/Divider";
import { Section } from "./components/Section";
import { Card } from "./components/Card";
import { CommandLine } from "./components/CommandLine";
import { RefCode } from "./components/RefCode";
import { DuotonePlate } from "./components/Duotone";
import { Terminal } from "./components/Terminal";
import { Dashboard } from "./components/Dashboard";
import { roman } from "./lib/refcode";
import { site } from "./lib/site";

const FEATURES: [string, string][] = [
  ["Reads The Taste", "Seven Nous properties studied; their tokens, motion, and voice extracted into a field guide — not screenshotted, decoded."],
  ["Compiles The Signatures", "Amber terminal, dashed rules, ref-codes, hard offset shadows, marching ants — each rebuilt as a real, reusable component."],
  ["Ships As An Instrument", "Live counters, hand-rolled charts, and a typing agent. Nothing glossy. Everything labeled, measured, and honest."],
];

const RELEASES: [string, string][] = [
  ["v0.1", "Foundation + atoms + voice spine"],
  ["v0.2", "The paper pole — hero, install, features"],
  ["v0.3", "The machine — amber terminal, front-loaded"],
  ["v0.4", "Instruments — SVG counters & charts"],
  ["v1.0", "The site — composed, deployed, accessible"],
  ["v1.5", "Depth — /skills catalog + /docs reader"],
  ["v2.0", "Showpiece — globe, theme toggle, perf"],
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="flex-1">
        {/* —— hero —— */}
        <section className="wrap pt-16 pb-12 md:pt-24 animate-rise">
          <div className="flex items-baseline justify-between gap-4">
            <span className="eyebrow">{site.kicker}</span>
            <RefCode slug="hero" label={`EST · ${roman(2026)}`} />
          </div>
          <h1 className="mt-8 font-pixel uppercase leading-[0.95] text-[clamp(2.25rem,7vw,5rem)]">
            <span className="block text-muted">Not a landing page.</span>
            <span className="block text-muted">Not a template.</span>
            <span className="block">An instrument.</span>
          </h1>
          <p className="mt-7 max-w-2xl font-serif text-xl md:text-2xl">
            An independent homage to Nous Research, reverse-engineered from seven live properties
            and rebuilt from scratch as real components.
          </p>
          <div className="mt-8 grid max-w-xl gap-3">
            <CommandLine command="git clone https://github.com/NousResearch/hermes-garden" />
            <CommandLine command="cd hermes-garden/site && pnpm i && pnpm dev" />
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 eyebrow">
            <span>Open Source • MIT</span>
            <span>v2.0 — Showpiece</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="pulse inline-block h-1.5 w-1.5 rounded-full bg-accent" /> Building in public
            </span>
          </div>
        </section>

        <Divider slug="machine" />

        {/* —— the machine —— */}
        <Section id="machine" eyebrow="See it in action" title="The machine" slug="machine">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            An autonomous agent that lives on your server, remembers what it learns, and gets more
            capable the longer it runs. This one is live — type into it:{" "}
            <span className="font-mono text-[13px]">help · skills · setup · whoami</span>.
          </p>
          <div className="mt-8">
            <Terminal />
          </div>
        </Section>

        <Divider slug="instruments" />

        {/* —— instruments / mission control —— */}
        <Section id="instruments" eyebrow="Mission control" title="Instruments" slug="instruments">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            Credibility is data density and motion discipline, not chrome. Counters land on their
            targets; the loss curve draws once and holds; the globe maps live nodes. Built from DOM,
            CSS, and SVG — no charting library.
          </p>
          <div className="mt-8">
            <Dashboard />
          </div>
        </Section>

        <Divider slug="features" />

        {/* —— features —— */}
        <Section id="features" eyebrow="What this is" title="Read · Compile · Ship" slug="features">
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {FEATURES.map(([title, body]) => (
              <Card key={title}>
                <h3 className="font-display text-lg font-extrabold uppercase leading-tight">{title}</h3>
                <p className="mt-3 font-serif text-[15px] text-muted">{body}</p>
              </Card>
            ))}
          </div>
        </Section>

        <Divider slug="plate" />

        {/* —— the other pole —— */}
        <section className="wrap grid items-center gap-8 py-12 md:grid-cols-2">
          <DuotonePlate />
          <div>
            <span className="eyebrow">The paper pole</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight">Blue frames it</h2>
            <p className="mt-4 max-w-md font-serif text-[15px] text-muted">
              The brand opens on deep-blue duotone — the 1970s-institute frame — then turns to the
              amber machine. A real SVG <code className="font-mono text-[13px]">feComponentTransfer</code>{" "}
              duotone, not a stock photo.
            </p>
          </div>
        </section>

        <Divider slug="roadmap" />

        {/* —— roadmap —— */}
        <Section id="roadmap" eyebrow="Release train" title="The road to v2" slug="roadmap">
          <ul className="mt-8 divide-y divide-line border-y-2 border-line">
            {RELEASES.map(([v, t]) => (
              <li key={v} className="flex items-baseline gap-4 py-3 font-mono text-sm">
                <span className="w-12 shrink-0 tabular-nums text-accent">{v}</span>
                <span className="text-content">{t}</span>
                {v === "v2.0" && <span className="ml-auto eyebrow text-accent">◂ you are here</span>}
              </li>
            ))}
          </ul>
        </Section>
      </main>
      <Footer />
    </>
  );
}
