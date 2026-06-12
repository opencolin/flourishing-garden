# The Flourishing Floor — Concept & Synthesis Brief

> A living lab for human flourishing, rebuilt as a Nous-grade **instrument**.
> This doc is the single source of truth for *what* we're building and *why*.
> Other agents: read this, then `PLAN.md`, then `PROGRESS.md`.

## One line
**The Flourishing Floor** — a members' community & events space for human
flourishing on the 14th floor of Frontier Tower, SF. Quiet by day, community by
night. Designed not like a startup landing page, but like a scientific
instrument: measured, labeled, honest.

## The fusion (three sources → one product)

| Source | What we take | What we leave |
|---|---|---|
| **hffloor.org** (Human Flourishing Floor) | The *structure & program*: the living-lab thesis, the four rhythms (Quiet by day / Community by night / Stewardship / Open practice), membership model, the 6 policy cards, the hosting flow, Mission/Vision/Values, floor-leads contact. | Its generic light-SaaS visual design (white cards, coral button, no point of view). |
| **the-swim-up** (members' club) | The *content, craft & imagery*: 11 real photographs, the numbered-pillar pattern, the membership **inquiry server-action**, the **interactive operating-model calculator** (→ our "Floor Model" instrument), the long-table/library/pool spaces, and the razor-sharp voice ("Truffle frites. Worth it."). | The pure pool-club framing; we recast water/work/food as *flourishing* amenities. |
| **Hermes Garden** (our brand guide) | The *aesthetic & components*: amber-phosphor ⇄ blue-duotone two-pole theme, mono/pixel/serif type clash, dashed rules, catalog ref-codes, hard offset shadows, marching ants, live instruments, the interactive terminal. | Hermes-specific copy and the Nous-homage framing. |

**Net:** take the HF Floor's earnest mission, give it the Swim Up's vivid physical
body and wit, and render the whole thing in the Hermes/Nous instrument register.

## Voice
Earnest mission (HF Floor) × dry wit (Swim Up) × measured instrument-not-ad
register (Nous). Short declaratives. Numbers over adjectives. Never breathless.
"A living lab. Open every day. The kettle's always on."

## Naming & facts (locked)
- Wordmark: **The Flourishing Floor** (`Flourishing` / `Floor`).
- Place: **14th floor, Frontier Tower, San Francisco** (from hffloor.org).
- Founded: **2026**. Membership: application, rolling basis, reply in 1–2 weeks.
- Contact: org-level only (`hello@flourishing.foundation`) + role titles
  ("Floor Leads"). **Do not** republish the real personal Gmails / Telegram
  handles scraped from hffloor.org — respect the PII line.

## Spaces (Swim Up photos → Floor amenities)
Recaption the 11 photos for the flourishing context (catalog entries, duotone):
`photo-pool` → **The Pool** (reset & recovery) · `photo-work-library` → **The
Library** (quiet hours / deep work) · `photo-work-longtable` → **The Long Table**
(salons & dinners) · `photo-work-desks` → **The Floor** (practice pods / hot
desks) · `photo-garage` → **The Workshop** (builder labs) · `photo-storefront` →
**The Front Door** (Frontier Tower) · `photo-bar`,`photo-dinner`,`photo-pool-deck`
→ community-night hospitality.

## Site map
Single anchored home + a few sub-pages (mirrors both sources):
1. Hero — thesis + the four rhythms
2. **The Floor** (`#floor`) — spaces gallery, duotone catalog
3. **Concierge terminal** — repurposed `Terminal`: `events · spaces · membership · host · whoami`
4. **The Floor Model** (`/model`) — the Swim Up calculator, recast as a flourishing operating model (members, dues, scholarships, events, partner hours)
5. **Membership** (`#membership`) — why join · what's included · apply form
6. **About** — Mission / Vision / Values
7. **Policies & Norms** — the 6 cards
8. **Host Here** (`#host`) — proposal flow + form
9. **Contact** — Floor Leads (roles) + footer

## Design system (reused, do not reinvent)
From `app/globals.css` + `app/components/*`: themes `paper`|`phosphor`;
utilities `wrap` `eyebrow` `card-hard` `ants`; components `Nav` `Footer`
`Divider` `Section` `Card` `CommandLine` `RefCode` `DuotonePlate` `Terminal`
`Dashboard` `ArcMap` `Chart` `Counter` `LiveStat` `ThemeToggle`. Fonts via
`@fontsource` (Inter / JetBrains Mono / Tinos / Pixelify Sans / VT323 / Archivo).
