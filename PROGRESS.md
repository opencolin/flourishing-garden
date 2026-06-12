# Progress Log — The Flourishing Floor

Newest first. One entry per meaningful state change. Keep it skimmable.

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
