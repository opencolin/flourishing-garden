# The Flourishing Floor

**A community & events space for human flourishing — built like a scientific instrument, not a landing page.**
A living lab on the 14th floor of Frontier Tower: quiet by day, community by night.

### → Live: **https://flourishing-floor.vercel.app**

![The Flourishing Floor](docs/assets/v2.0-model-phosphor.png)

> Not a co-working space. Not a conference. An instrument for flourishing. Flip the
> **◐ Phosphor** toggle to turn the whole site from paper to amber, type into the
> concierge (`events · spaces · model · membership · host · whoami`), and open
> **[/model](https://flourishing-floor.vercel.app/model)** to drag the dials and watch the
> floor's break-even recompute live.

---

## The fusion (three sources → one product)

| Source | Contributes |
|---|---|
| **[hffloor.org](https://hffloor.org)** — the Human Flourishing Floor | Structure & program: the living-lab thesis, the four rhythms, membership, the six policies, the hosting flow, floor leads. |
| **[the-swim-up](https://github.com/opencolin/the-swim-up)** | Content, craft & **all photography** (used under duotone), the membership-inquiry server-action pattern, the operating-model calculator, and a razor-sharp voice. |
| **[Hermes Garden](https://github.com/opencolin/hermes-garden)** | The design system: the amber-phosphor ⇄ blue-duotone two-pole theme, mono/pixel/serif type clash, dashed rules, catalog ref-codes, hard offset shadows, the interactive terminal, and the SVG instruments. |

## The showpiece — [the Floor Model](https://flourishing-floor.vercel.app/model)

A live operating-model instrument. Six dials — members, dues, scholarship %, events/mo,
partner hours, fixed cost — recompute a **defensible break-even in real time**, repaint a
chart, and print a verdict: *"the floor sustains itself at N members."* The dial state is
**URL-encoded**, so a scenario is a shareable permalink. And the concierge terminal's
`model` command reads the **same** numbers — the REPL and the instrument never disagree.

## How it was built

- A **mode-council** of five PM personas (Curator · Operator · Builder · Storyteller ·
  Skeptic) ratified the roadmap before any code — see [`docs/plans/council/RATIFIED-ROADMAP.md`](docs/plans/council/RATIFIED-ROADMAP.md).
- Seven releases, **`v0.1 → v2.0`**, each on its own branch and **tagged**, front-loading the
  hardest-to-fake assets (the terminal at v0.4, a genuinely-computed live readout at v0.3).
- Every number is **genuinely computed or visibly labeled** — no faked gauges.
- All copy is **voice-locked** in [`app/lib/floor.ts`](app/lib/floor.ts); the terminal and the
  Model both read it. Read [`docs/CONCEPT.md`](docs/CONCEPT.md) → [`PLAN.md`](PLAN.md) → [`PROGRESS.md`](PROGRESS.md) to pick up where it left off.

```bash
pnpm install && pnpm dev   # http://localhost:3000
```

## Notes
- **All imagery is from [`the-swim-up/public`](https://github.com/opencolin/the-swim-up/tree/main/public)**, recaptioned for the flourishing context and run under a theme-aware duotone — nothing else.
- **Independent homage** — not affiliated with Nous Research or the Human Flourishing Floor.
- Contact is org-level + role titles only; the real floor-leads' personal handles are deliberately not republished.
- `prefers-reduced-motion` honored; the apply/host forms are honest server actions (record intent via `FLOOR_WEBHOOK_URL` or the server log — no fake SaaS backend).

## License
[MIT](LICENSE) © 2026
