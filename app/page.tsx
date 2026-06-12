import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { RefCode } from "./components/RefCode";
import { site } from "./lib/site";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="flex-1">
        {/* —— hero —— */}
        <section className="wrap pt-16 pb-20 md:pt-24 animate-rise">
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
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 eyebrow">
            <span>Frontier Tower · 14th Floor</span>
            <span>Est. 2026</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="pulse inline-block h-1.5 w-1.5 rounded-full bg-accent" /> {site.tagline}
            </span>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
