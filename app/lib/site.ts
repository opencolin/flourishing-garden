// Voice-locked site config. Copy here is a design object — no lorem, ever.
// The Flourishing Floor — a living lab for human flourishing, rendered as an
// instrument in the Nous Research register. Structure ⟵ hffloor.org;
// spaces/craft/voice ⟵ The Swim Up; aesthetic ⟵ Hermes Garden brand guide.
export const site = {
  name: "The Flourishing Floor",
  wordmark: ["Flourishing", "Floor"] as const,
  url: "https://flourishing-floor.vercel.app",
  title: "The Flourishing Floor — A Living Lab for Human Flourishing",
  description:
    "A living lab for human flourishing on the 14th floor of Frontier Tower. Practice circles and reading pods by day; salons, demos, and films by night. A members' space to learn, build, and contribute.",

  // North-star line (drives the hero headline).
  kicker: "Frontier Tower · 14th Floor · San Francisco",
  thesis:
    "Quiet focus by day, community by night — a real room to prototype life-aligned systems, together. Not a co-working space. Not a conference. An instrument for flourishing.",
  tagline: "Quiet by day. Community by night.",

  // The four core rhythms (hffloor.org's spine).
  rhythms: [
    ["Quiet by day", "Practice pods, reading circles, deep work."],
    ["Community by night", "Salons, demos, films, long-table dinners."],
    ["Stewardship", "Care for the space and the people in it."],
    ["Open practice", "Invite practitioners and hosts. All are welcome."],
  ] as const,

  nav: [
    { label: "The Floor", href: "/#floor" },
    { label: "Membership", href: "/#membership" },
    { label: "Host", href: "/#host" },
    { label: "Model", href: "/model" },
  ],

  links: [
    { label: "Apply", href: "/#membership" },
    { label: "Host an event", href: "/#host" },
    { label: "Frontier Tower", href: "https://frontiertower.io" },
    { label: "Contact", href: "mailto:hello@flourishing.foundation" },
  ],
} as const;
