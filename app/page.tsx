import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Divider } from "./components/Divider";
import { Section } from "./components/Section";
import { RefCode } from "./components/RefCode";
import { DuotonePlate, DuotoneImage } from "./components/Duotone";
import { FloorStatus } from "./components/FloorStatus";
import { Terminal } from "./components/Terminal";
import { site } from "./lib/site";
import { RHYTHMS, SPACES, type Rhythm } from "./lib/floor";

const MODE: Record<Rhythm, string> = {
  quiet: "Day",
  community: "Night",
  stewardship: "Care",
  open: "Open",
};

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="flex-1">
        {/* —— hero —— */}
        <section className="wrap pt-16 pb-10 md:pt-24 animate-rise">
          <div className="flex items-baseline justify-between gap-4">
            <span className="eyebrow">{site.kicker}</span>
            <RefCode slug="hero" label="FF-14F-SF" />
          </div>
          <h1 className="mt-8 font-pixel uppercase leading-[0.95] text-[clamp(2.25rem,7vw,5rem)]">
            <span className="block">A living lab for</span>
            <span className="block text-accent">human flourishing.</span>
          </h1>
          <p className="mt-7 max-w-2xl font-serif text-xl md:text-2xl">{site.thesis}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4 font-mono text-sm uppercase tracking-[0.14em]">
            <a
              href="/#membership"
              className="border-2 border-frame bg-accent px-5 py-2.5 text-canvas shadow-[4px_4px_0_var(--color-frame)] transition-transform duration-150 hover:-translate-y-0.5"
            >
              Apply to the floor
            </a>
            <a
              href="/#host"
              className="border-2 border-frame px-5 py-2.5 text-content transition-colors duration-150 hover:bg-content hover:text-canvas"
            >
              Host an event
            </a>
          </div>
        </section>

        {/* —— live readout: the floor, right now —— */}
        <div className="wrap pb-6">
          <FloorStatus />
        </div>

        <Divider slug="rhythm" />

        {/* —— the four rhythms —— */}
        <Section id="rhythm" eyebrow="The cadence" title="Four rhythms" slug="rhythm">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            The floor runs on four rhythms. Two quiet, two loud — all of them on purpose. The
            day is for the work; the night is for the people who do it.
          </p>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RHYTHMS.map((r) => (
              <div key={r.code} className="card-hard flex flex-col p-5">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">{r.code}</span>
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.2em] text-accent">
                    {MODE[r.key]}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-extrabold uppercase leading-tight tracking-tight">
                  {r.title}
                </h3>
                <p className="mt-2 font-serif text-[15px] leading-snug text-muted">{r.caption}</p>
              </div>
            ))}
          </div>
        </Section>

        <Divider slug="concierge" />

        {/* —— the concierge terminal —— */}
        <Section id="concierge" eyebrow="The front desk" title="Ask the floor" slug="concierge">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            The floor answers. Type into the concierge — it reads the same ledger the rest of the
            site does, so it never makes anything up.{" "}
            <span className="font-mono text-[13px]">events · spaces · membership · host · whoami</span>.
          </p>
          <div className="mt-8">
            <Terminal />
          </div>
        </Section>

        <Divider slug="floor" />

        {/* —— the floor: spaces catalog —— */}
        <Section id="floor" eyebrow="The space" title="The Floor" slug="floor">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            Nine rooms, one front door. A catalog of the floor — what each room is for, and the
            rhythm it keeps. Photographs run under the duotone; they change register when you do.
          </p>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SPACES.map((s) => (
              <figure key={s.code} className="card-hard overflow-hidden">
                <DuotoneImage src={s.photo} alt={s.name} className="aspect-[4/3]" />
                <figcaption className="border-t-2 border-frame p-4">
                  <div className="flex items-center justify-between eyebrow">
                    <span>{s.code}</span>
                    <span className="text-accent">{MODE[s.rhythm]}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-extrabold uppercase leading-tight tracking-tight">
                    {s.name}
                  </h3>
                  <p className="mt-2 font-serif text-[14px] leading-snug text-muted">{s.caption}</p>
                  <p className="mt-3 eyebrow">{s.spec}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Divider slug="frame" />

        {/* —— institute frame (the one abstract duotone plate) —— */}
        <section className="wrap grid items-center gap-8 py-12 md:grid-cols-2">
          <DuotonePlate />
          <div>
            <span className="eyebrow">The 14th floor</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight">
              An institute, not an office
            </h2>
            <p className="mt-4 max-w-md font-serif text-[15px] text-muted">
              On the 14th floor of Frontier Tower, the floor keeps the manners of a scientific
              institute and the hours of a good bar. Quiet rooms for the work, a long table for
              the night, and a heated pool for the in-between. The kettle&apos;s always on.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
