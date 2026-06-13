import type { Metadata } from "next";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { RefCode } from "../components/RefCode";
import { GardenModel } from "../components/GardenModel";

export const metadata: Metadata = {
  title: "The Garden Model — The Flourishing Garden",
  description:
    "A live operating-model instrument for The Flourishing Garden. Drag the dials; the break-even recomputes. Illustrative, labeled, shareable.",
};

export default function ModelPage() {
  return (
    <>
      <Nav />
      <main id="top" className="flex-1">
        <section className="wrap pt-16 pb-10 md:pt-20 animate-rise">
          <div className="flex items-baseline justify-between gap-4">
            <span className="eyebrow">The instrument</span>
            <RefCode slug="model" label="FG-MODEL" />
          </div>
          <h1 className="mt-6 font-pixel uppercase leading-[0.95] text-[clamp(2rem,6vw,4rem)]">
            The Garden Model
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-lg text-muted md:text-xl">
            Not a pitch — a model you operate. Drag a dial and the break-even recomputes live. The
            numbers are illustrative and labeled; the link in your address bar <em>is</em> the
            scenario, so you can fork these assumptions and send them on.
          </p>
        </section>
        <section className="wrap pb-20">
          <GardenModel />
        </section>
      </main>
      <Footer />
    </>
  );
}
