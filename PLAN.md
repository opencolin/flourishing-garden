# The Flourishing Floor — Plan

Status: **COMPLETE — v0.1 → v2.0 shipped & deployed.** Live at
**https://flourishing-floor.vercel.app**. Read `docs/CONCEPT.md` first, then this,
then `PROGRESS.md`. Roadmap ratified by the PM council → `docs/plans/council/`.

## Working method (per owner directive — same as Hermes Garden)
- **Mode council of PMs** ratifies the roadmap before building (`docs/plans/council/`).
- **Fan out workflows**; build each release on its **own branch / worktree**, review
  against the brand checklist, merge to `main`, **tag** `vX.Y`.
- **Document as we go** so any agent can pick up cold (CONCEPT / PLAN / PROGRESS).
- Releases **v0.1 → v2.0**, then deploy.

## Draft roadmap (council ratifies / amends → RATIFIED-ROADMAP.md)
- **v0.1 — Foundation.** Rebrand scaffold (site.ts ✓, layout/metadata, Nav, Footer,
  theme key `ff-theme`), import 11 photos ✓, voice spine, docs ✓. Builds green.
- **v0.2 — Paper pole.** Hero (thesis + the four rhythms grid) + section rhythm.
- **v0.3 — The Floor.** Spaces gallery — duotone catalog of the photos w/ ref-codes.
- **v0.4 — The concierge.** Repurpose `Terminal`: `events · spaces · membership · host · whoami`.
- **v1.0 — Belong.** Membership (why join / what's included / **apply** server-action form)
  + About (Mission / Vision / Values). Composed, accessible, builds clean.
- **v1.5 — Norms & hosting.** Policies & Norms (6 cards) + Host Here flow/form + Floor Leads.
- **v2.0 — The instrument.** "The Floor Model" live calculator (`/model`, adapted from the
  Swim Up prospectus) + community-night dashboard + theme toggle + perf + deploy.

## How to pick up (cold-start for another agent)
1. `cd /Users/colin/flourishing-floor && pnpm i && pnpm dev` (port may vary).
2. Read CONCEPT → PLAN → PROGRESS → newest `docs/plans/council/RATIFIED-ROADMAP.md`.
3. `git log --oneline` + `git tag` show the release train; `git worktree list` shows snapshots.
4. Content lives in `app/lib/*` (voice-locked). Never introduce lorem.
5. Source material (read-only): `/tmp/the-swim-up` (clone) + hffloor.org research in `docs/research/`.
