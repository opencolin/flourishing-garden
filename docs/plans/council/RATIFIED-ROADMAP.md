# RATIFIED ROADMAP — The Flourishing Floor

Ratified by the 5-PM mode council (Curator · Operator · Builder · Storyteller ·
Skeptic) + chair synthesis. This is the authoritative build order. Full council
transcript: workflow `flourishing-floor-council`. **Build each release on its own
branch/worktree; review against the brand bar; merge; tag `vX.Y`.**

## The showpiece (what everything builds toward)
**The Floor Model at `/model`** — a live operating-model instrument. Six dials
(members, dues, scholarship %, events/mo, partner hours, fixed cost) recompute a
**defensible break-even** live, repaint a Chart, and print a tactile verdict —
"the floor sustains itself at N members." Dial state is **URL-encoded** (a scenario
is a shareable permalink) + localStorage-persisted. **Coherence kicker:** the
terminal's `whoami`/`membership` and the Model read ONE shared data source, so the
REPL and the instrument agree. The site doesn't *describe* the operating model — it
**is** the operating model. This is the screenshot that gets posted.

## Roadmap
| Ver | Title | Scope (acceptance) |
|---|---|---|
| **v0.1** | Foundation — de-Hermes + content spine + both poles | Strip ALL Hermes from rendered chassis (page.tsx, Nav/Footer ✓, metadata); **delete dead routes** `/skills` `/docs` `lib/skills.ts` + loss-curve Dashboard usage; wire `ff-theme` both poles + ThemeToggle live; **optimize photos** (garage 2.0MB → <300KB, all 6 heavy PNGs); add **voice-locked content layer** `app/lib/floor.ts` (rhythms/spaces/policies/events/model-defaults/leads) the terminal + Model both consume. *Accept: grep-clean of skills/docs/loss-curve/git-clone/Nous; build green; toggle flips both poles; largest photo <300KB; tag v0.1.* |
| **v0.2** | Paper pole — thesis + Four Rhythms panel | Hero (thesis, kicker `FF-14F-SF`, "Quiet by day. Community by night."); the four rhythms as ref-coded `card-hard` instrument tiles (NOT marketing cards); one DuotonePlate institute frame; lock Section/Divider/eyebrow rhythm. *Accept: day/night dual-mode grokked in one screen; zero rounded SaaS cards/coral; readable both poles.* |
| **v0.3** | The Floor + first live readout (phosphor arrives instrumented) | Duotone **catalog** of named spaces (ref-codes `FF-POOL-01…`, honest spec line, voice-locked caption, rhythm served; drop menu-hero/restaurant assets); **deterministic day/night "kettle's-on" status strip** from time-of-day (LiveStat/Counter) — never faked; degrade to honest "as of <ts>" if needed. *Accept: 9+ ref-coded duotone entries + non-faked status strip; both poles clean.* |
| **v0.4** | Concierge terminal — the queryable floor (front-loaded) | Repurpose `Terminal`: `events · spaces · membership · host · whoami · help` + 1 easter egg; `spaces` echoes catalog; `events` reads curated cadence from lib; `membership`/`host` deep-link live anchors; `whoami` wry **inference** (not auth); shares v0.1 data source. *Accept: keyboard user gets ref-coded voice-locked output; commands route to real anchors; both poles.* |
| **v1.0** | Belong — apply + host on ONE hardened server action | ONE server action (`kind` discriminator) powers APPLY + HOST; honest copy (rolling, reply 1–2 wks, 24/7, members-only, a voice); in-instrument success; no-JS fallback + honeypot; About = 3-line MVV panel; contact org-email + roles only. *Accept: both forms round-trip one action, server-validate, degrade without JS; zero personal PII.* |
| **v1.5** | Norms & Floor Leads — operating rules as ref-coded catalog | Six policy cards (Events/Scholarship/Space Norms/Booking/Snacks/Safety&Care) as terse ref-coded `card-hard` tiles (Safety substantive, not boilerplate); Floor Leads by ROLE only; tighten all terminal/CTA cross-links. *Accept: 6 ref-coded cards both poles; roles+org-email only; every command/CTA resolves.* |
| **v2.0** | The Floor Model — showpiece, shipped & deployed | `/model` calculator rebuilt for flourishing economics (defensible break-even, URL-state, localStorage); promote readout → community-night Dashboard ([Sample]-labeled); terminal agrees with Model; both-pole QA every page; perf (Lighthouse ≥95); deploy Vercel; tag v2.0. *Accept: dials recompute correct break-even + repaint instantly; scenario survives copy-pasted URL; sample labeled; terminal↔Model agree; ≥95 both poles; live + tagged.* |

## Voice (locked — per-release review gate)
Earnest mission (HF Floor) × dry wit (Swim Up) × measured instrument restraint (Nous).
Exemplar: **"A living lab. Open every day. The kettle's always on."** Numbers over
adjectives — one off-key line ("Join our vibrant community!") sinks the illusion. All
copy in `app/lib` — never inline, never lorem. Wit lands in spaces captions or nowhere
(never hero/forms). Labels must point at something live; recaption photos honestly
(pool→reset, garage→builder labs) or drop them.

## Cut (darlings killed — do not build)
Events/RSVP backend · the **ArcMap/globe** (a single floor has no nodes — it's a lie) ·
a 2nd server action · auth/portal (`whoami` infers, doesn't authenticate) · all
**restaurant/menu framing** (cut `photo-menu-hero`) · blog/journal · CMS/docs reader ·
net-new components (compose the 17) · non-data-bound motion · personal PII · sprawling
About page · bespoke mobile UI.

## Open questions → resolved as ILLUSTRATIVE defaults (owner may override)
The council surfaced 7 owner questions. Since this is a Nous-facing showcase built from
the owner's own `the-swim-up` repo, we proceed autonomously with **honest, clearly-
labeled illustrative** content (the source's own prospectus is labeled "Illustrative"):
- **Model economics** → sensible flourishing defaults in `app/lib`, framed "illustrative working model."
- **Form destination** → server action records intent + honest confirm (no fake SaaS backend).
- **Photos** → owner's own repo; reused duotone + recaptioned.
- **Domain** → `flourishing-floor.vercel.app`.
- **Events** → a true-feeling recurring **cadence**, not fabricated dated listings.
- **Floor Leads** → role titles only (Floor Lead / Stewardship Lead / Programs Lead).
- **Founding facts** → 14th floor, Frontier Tower, est. 2026 (from hffloor.org, public).
