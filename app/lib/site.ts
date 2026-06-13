// Voice-locked site config. Copy here is a design object — no lorem, ever.
// The Flourishing Garden — a living lab for human flourishing in a house in SoMa,
// rendered as an instrument in the Nous Research register. Structure ⟵ hffloor.org;
// spaces/craft/voice ⟵ The Swim Up; aesthetic ⟵ Hermes Garden brand guide.
export const site = {
  name: "The Flourishing Garden",
  wordmark: ["Flourishing", "Garden"] as const,
  url: "https://flourishing-garden.vercel.app",
  title: "The Flourishing Garden — A Living Lab for Human Flourishing",
  description:
    "A living lab for human flourishing — a house in SoMa, San Francisco. Practice circles and reading pods by day; salons, demos, and long-table dinners by night. A members' space to learn, build, and contribute.",

  // North-star line (drives the hero headline).
  kicker: "A house in SoMa · San Francisco",
  thesis:
    "Quiet focus by day, community by night — a real home to prototype life-aligned systems, together. Not a co-working space. Not a conference. An instrument for flourishing.",
  tagline: "Quiet by day. Community by night.",

  nav: [
    { label: "The Garden", href: "/#garden" },
    { label: "Membership", href: "/#membership" },
    { label: "Host", href: "/#host" },
    { label: "Model", href: "/model" },
  ],

  links: [
    { label: "Apply", href: "/#membership" },
    { label: "Host an event", href: "/#host" },
    { label: "Contact", href: "mailto:hello@flourishing.foundation" },
  ],
} as const;
