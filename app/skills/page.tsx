import type { Metadata } from "next";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { Divider } from "../components/Divider";
import { Card } from "../components/Card";
import { RefCode } from "../components/RefCode";
import { Tag } from "../components/Tag";
import { SKILLS, CATEGORIES } from "../lib/skills";

export const metadata: Metadata = {
  title: "Skills Hub — Hermes Garden",
  description: "Auto-generated capabilities catalog — an homage to the Hermes Agent Skills Hub.",
};

export default function SkillsPage() {
  return (
    <>
      <Nav />
      <main id="top" className="flex-1">
        <section className="wrap pt-16 pb-10 md:pt-24 animate-rise">
          <div className="flex items-baseline justify-between gap-4">
            <span className="eyebrow">Catalog · /skills</span>
            <RefCode slug="skills" />
          </div>
          <h1 className="mt-8 font-pixel uppercase leading-[0.95] text-[clamp(2rem,6vw,4rem)]">Skills Hub</h1>
          <p className="mt-6 max-w-2xl font-serif text-xl">
            Auto-generated capabilities. The agent writes its own, and the catalog grows the longer it runs.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <Tag key={c.label} tone={c.tone}>
                {c.label}
              </Tag>
            ))}
          </div>
        </section>

        <Divider slug="catalog" />

        <section className="wrap py-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s) => (
              <Card key={s.name}>
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-mono text-base text-content">{s.name}</h2>
                  <Tag tone={s.tone}>{s.cat}</Tag>
                </div>
                <p className="mt-3 font-serif text-[15px] text-muted">{s.desc}</p>
              </Card>
            ))}
          </div>
          <p className="mt-10 eyebrow">
            {SKILLS.length} skills · mirrors hermes-agent.nousresearch.com/docs/skills
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
