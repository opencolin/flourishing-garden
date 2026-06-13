# Progress Log — The Flourishing Floor

Newest first. One entry per meaningful state change. Keep it skimmable.

## 2026-06-12 — v2.1 Rebrand: The Flourishing **Garden** + SoMa home 🌱
- **Renamed Floor → Garden** across all rendered copy: wordmark, title, nav ("The Garden"),
  ref-code prefix `FF`→`FG`, "The Floor Model"→"The Garden Model", "Garden leads", terminal
  (`concierge@flourishing-garden`, `ls /garden`, all command output), status strip ("In the
  garden now"), verdict ("The garden sustains itself"). Internal identifiers (component names,
  `ff-theme` key) kept — not user-visible.
- **Relocated** Frontier Tower / 14th floor → **a house in SoMa, San Francisco**. Removed all
  floor/tower/rooftop mentions. "The Floor" room → **The Studio**; "The Pool Deck" → **The Patio**;
  Front Door now "A house in SoMa"; pool is a year-round plunge (no 25m/laps).
- **Removed `photo-hero.jpg`** (file + usage). The institute frame is now a photo-less typographic
  statement — **"A home, not an office."** All 9 remaining images are still from `the-swim-up/public`.
- New URL **https://flourishing-garden.vercel.app**. Verified clean (no frontier/14th/rooftop/"the
  floor"), both poles, 0 errors. Tagged **v2.1**.

## 2026-06-12 — v0.2 → v2.0 shipped + DEPLOYED ✅
- **All 7 releases shipped & tagged** (`v0.1`…`v2.0`), each on a `release/*` branch:
  - **v0.2** Paper pole — hero + four-rhythms instrument panel + institute frame
  - **v0.3** The Floor — theme-aware duotone spaces catalog (flips navy⇄amber with the pole) + a
    genuinely-computed day/night "kettle's-on" status strip
  - **v0.4** Concierge terminal — `events/spaces/model/membership/host/whoami` + easter eggs; reads
    `floor.ts`; deep-links to live anchors (always amber, even in paper)
  - **v1.0** Belong — apply + host on **ONE** server action (`kind` discriminator) + honeypot +
    in-instrument success; About (MVV) panel
  - **v1.5** Norms & Floor Leads — six ref-coded policy cards (Safety & Care = full-width Priority) +
    leads by role only (PII gate verified clean)
  - **v2.0** The Floor Model — `/model` live break-even instrument (6 dials, repainting chart,
    URL-encoded shareable scenario, localStorage); terminal `model` prints the SAME break-even;
    institute frame swapped to real `photo-hero.jpg` — **every image is from `the-swim-up/public`**
- **DEPLOYED to production** → **https://flourishing-floor.vercel.app** (Vercel project
  `flourishing-floor`, scope `dablclub`). Verified live: both routes 200, theme toggle, live status
  strip (FRI · COMMUNITY NIGHT), `/model` recompute + URL permalink (`?m=…`), terminal↔Model agree
  (break-even 108), 0 console errors.
- **Scope call:** skipped a separate sample-data "community-night dashboard" — the live `FloorStatus`
  and the Floor Model are two *genuine* instruments; faux metrics would break the council's
  "never fake a gauge" bar.

## 2026-06-12 — v0.1 Foundation shipped ✅
- **PM council ratified** the roadmap (`docs/plans/council/RATIFIED-ROADMAP.md`) via the
  `flourishing-floor-council` workflow (5 PM personas + chair). Showpiece = `/model`.
- **De-Hermes'd the chassis:** rewrote `app/page.tsx` (clean branded hero), deleted dead
  routes `/skills` `/docs` + `lib/skills.ts` + `Dashboard`/`ArcMap`/`LiveStat`; refCode
  prefix `HG`→`FF`; rebranded Nav (Apply CTA) + Footer; comments de-Nous'd.
- **Voice-locked content layer** `app/lib/floor.ts` — rhythms, spaces catalog, weekly
  cadence, membership, about, policies, floor leads, Floor Model defaults. The terminal
  (v0.4) and Model (v2.0) both read this.
- **Both poles wired** — ThemeToggle flips paper ⇄ phosphor (verified, 0 console errors).
- **Photos optimized** 12M → 1.8M (largest 232KB, all <300KB) via sips.
- **Build fix:** `pnpm-workspace.yaml` `allowBuilds: {sharp,unrs-resolver: true}` — local
  `pnpm build` now green (Next 16 deps-check gate). Tagged **v0.1**.

## 2026-06-12 — Research + foundation
- **Absorbed all three sources.** Cloned `the-swim-up` (11 photos, full menu,
  membership server-action, interactive prospectus calculator, sharp voice).
  Browsed `hffloor.org` (living-lab structure: rhythms, membership, 6 policies,
  hosting, leads). Confirmed Hermes Garden design system to reuse (17 components,
  paper/phosphor themes). Research saved to `docs/research/`.
- **Synthesized concept** → `docs/CONCEPT.md` (the three-source fusion, locked
  naming/facts, site map, PII guardrail).
- **Scaffolded project** at `/Users/colin/flourishing-floor` by reusing the Hermes
  design system (rsync, minus node_modules/.next/.vercel). Imported photos to
  `public/photos/`. `git init`.
- **Rebranded** `app/lib/site.ts` → The Flourishing Floor (wordmark, thesis,
  rhythms, nav, links).
- **Wrote** PLAN.md (draft roadmap v0.1→v2.0) + this log.
- **Next:** PM council ratifies roadmap → `docs/plans/council/`; then build v0.1
  foundation (layout metadata, Nav/Footer rebrand, theme key) and tag.

## Source map
- `the-swim-up`: https://github.com/opencolin/the-swim-up (clone at `/tmp/the-swim-up`)
- `hffloor.org`: https://hffloor.org (text + screenshot in `docs/research/`)
- Design system origin: `/Users/colin/hermes-garden/site`
