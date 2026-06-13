import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { Divider } from "./components/Divider";
import { Section } from "./components/Section";
import { RefCode } from "./components/RefCode";
import { DuotoneImage } from "./components/Duotone";
import { FloorStatus } from "./components/FloorStatus";
import { Terminal } from "./components/Terminal";
import { FloorForm } from "./components/FloorForm";
import { site } from "./lib/site";
import { RHYTHMS, SPACES, MEMBERSHIP, ABOUT, POLICIES, LEADS, type Rhythm } from "./lib/floor";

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

        {/* —— institute frame (real photo from the-swim-up/public, under duotone) —— */}
        <section className="wrap grid items-center gap-8 py-12 md:grid-cols-2">
          <figure className="card-hard overflow-hidden">
            <DuotoneImage src="/photos/photo-hero.jpg" alt="The floor on the 14th of Frontier Tower" className="aspect-[8/5]" />
            <figcaption className="flex items-center justify-between border-t-2 border-frame px-4 py-2 eyebrow">
              <span>Plate 01 · The Floor</span>
              <span>Frontier Tower · 14F</span>
            </figcaption>
          </figure>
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

        <Divider slug="model" />

        {/* —— the floor model teaser —— */}
        <section className="wrap py-12">
          <a
            href="/model"
            className="card-hard group flex flex-col gap-4 p-7 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <span className="eyebrow text-accent">The instrument · FF-MODEL</span>
              <h2 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight md:text-3xl">
                Does the floor sustain itself?
              </h2>
              <p className="mt-2 max-w-xl font-serif text-[15px] text-muted">
                Open the Floor Model and find out. Six dials, a live break-even, and a link you can
                send — a model you operate, not a pitch you read.
              </p>
            </div>
            <span className="shrink-0 self-start border-2 border-frame bg-accent px-5 py-2.5 font-mono text-sm uppercase tracking-[0.14em] text-canvas shadow-[4px_4px_0_var(--color-frame)] transition-transform duration-150 group-hover:-translate-y-0.5 md:self-auto">
              Run the model →
            </span>
          </a>
        </section>

        <Divider slug="about" />

        {/* —— about: mission / vision / values —— */}
        <Section id="about" eyebrow="The premise" title="What the floor is for" slug="about">
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {([["Mission", ABOUT.mission], ["Vision", ABOUT.vision], ["Values", ABOUT.values]] as const).map(
              ([k, v]) => (
                <div key={k} className="card-hard p-5">
                  <div className="eyebrow text-accent">{k}</div>
                  <p className="mt-3 font-serif text-[15px] leading-snug">{v}</p>
                </div>
              ),
            )}
          </div>
        </Section>

        <Divider slug="membership" />

        {/* —— membership: belong —— */}
        <Section id="membership" eyebrow="Belong" title="Become a member" slug="membership">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            Membership is an application to a living lab, not a checkout. We&apos;re looking for
            alignment, contribution, and care — people who&apos;ll use the quiet and show up for the
            nights.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="eyebrow">Why join</h3>
              <ul className="mt-4 grid gap-4">
                {MEMBERSHIP.whyJoin.map(([t, d]) => (
                  <li key={t} className="border-l-2 border-line pl-4">
                    <div className="font-display text-sm font-extrabold uppercase tracking-tight">{t}</div>
                    <p className="mt-1 font-serif text-[15px] leading-snug text-muted">{d}</p>
                  </li>
                ))}
              </ul>
              <h3 className="eyebrow mt-8">What&apos;s included</h3>
              <ul className="mt-3 grid gap-1.5 font-mono text-sm">
                {MEMBERSHIP.included.map((i) => (
                  <li key={i} className="text-muted">
                    <span className="text-accent" aria-hidden>›</span> {i}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card-hard p-6">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">Application</span>
                <RefCode slug="apply" label="FF-APPLY" />
              </div>
              <p className="mt-3 font-serif text-sm text-muted">{MEMBERSHIP.terms}</p>
              <div className="mt-6">
                <FloorForm kind="apply" />
              </div>
            </div>
          </div>
        </Section>

        <Divider slug="host" />

        {/* —— host here —— */}
        <Section id="host" eyebrow="Host here" title="Bring something to the floor" slug="host">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            We welcome facilitators, researchers, and community stewards. Members-first scheduling;
            public collaborations welcome. Quiet by default during the day, social after hours.
            Cleanup and stewardship come with the room.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2">
            <div>
              <h3 className="eyebrow">What to include</h3>
              <ul className="mt-4 grid gap-2.5 font-serif text-[15px] text-muted">
                <li><span className="text-accent" aria-hidden>›</span> Title &amp; one-line intent</li>
                <li><span className="text-accent" aria-hidden>›</span> Format &amp; size — practice, salon, workshop</li>
                <li><span className="text-accent" aria-hidden>›</span> Preferred dates &amp; setup needs</li>
                <li><span className="text-accent" aria-hidden>›</span> Access plan — members-only or public</li>
              </ul>
              <p className="mt-6 font-serif text-sm text-muted">
                Not sure it fits? It probably does. The door is wider than you think.
              </p>
            </div>
            <div className="card-hard p-6">
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">Proposal</span>
                <RefCode slug="host" label="FF-HOST" />
              </div>
              <div className="mt-6">
                <FloorForm kind="host" />
              </div>
            </div>
          </div>
        </Section>

        <Divider slug="norms" />

        {/* —— norms & care —— */}
        <Section id="norms" eyebrow="House rules" title="Norms &amp; care" slug="norms">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            Clear norms keep the floor welcoming and productive. Six of them — terse on purpose,
            and meant.
          </p>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {POLICIES.map((p) => {
              const safety = p.code === "FF-POL-06";
              return (
                <div
                  key={p.code}
                  className={`card-hard p-5 ${safety ? "sm:col-span-2 lg:col-span-3" : ""}`}
                >
                  <div className="flex items-center justify-between eyebrow">
                    <span>{p.code}</span>
                    {safety && <span className="text-accent">Priority</span>}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-extrabold uppercase leading-tight tracking-tight">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-3xl font-serif text-[15px] leading-snug text-muted">
                    {p.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </Section>

        <Divider slug="contact" />

        {/* —— floor leads —— */}
        <Section id="contact" eyebrow="Find us" title="Floor leads" slug="contact">
          <p className="mt-4 max-w-2xl font-serif text-muted">
            Reach the anchor team for partnerships, hosting, or a question. Roles, not names for
            show — write to whichever fits and it&apos;ll find the right person.
          </p>
          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            {LEADS.map((l) => (
              <div key={l.role} className="card-hard p-5">
                <h3 className="font-display text-base font-extrabold uppercase leading-tight tracking-tight">
                  {l.role}
                </h3>
                <p className="mt-2 font-serif text-[14px] leading-snug text-muted">{l.remit}</p>
                <a
                  href={`mailto:${l.email}`}
                  className="mt-4 inline-block font-mono text-sm text-accent underline-offset-4 hover:underline"
                >
                  {l.email}
                </a>
              </div>
            ))}
          </div>
          <p className="mt-8 eyebrow">Frontier Tower · 14th Floor · San Francisco · Est. 2026</p>
        </Section>
      </main>
      <Footer />
    </>
  );
}
