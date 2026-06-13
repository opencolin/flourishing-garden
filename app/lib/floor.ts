// ============================================================================
// VOICE-LOCKED CONTENT LAYER — the single source of truth for The Flourishing
// Garden. The terminal and the Garden Model both read from here, so the REPL and
// the instrument always agree.
//
// Register: earnest mission (HF Floor) × dry wit (Swim Up) × measured restraint
// (Nous). Numbers over adjectives. No lorem, ever. Wit lands in space captions,
// never in the hero or the forms. Exemplar: "A living lab. Open every day. The
// kettle's always on."  Place: a house in SoMa, San Francisco.
// ============================================================================

export type Rhythm = "quiet" | "community" | "stewardship" | "open";

// —— the four rhythms (hffloor.org's spine), as instrument readouts ——
export const RHYTHMS: { code: string; key: Rhythm; title: string; caption: string }[] = [
  { code: "FG-RHY-01", key: "quiet", title: "Quiet by day", caption: "Practice pods, reading circles, deep work. Phones down." },
  { code: "FG-RHY-02", key: "community", title: "Community by night", caption: "Salons, demos, films, long-table dinners. Phones up." },
  { code: "FG-RHY-03", key: "stewardship", title: "Stewardship", caption: "Care for the space and the people in it. Leave it better than you found it." },
  { code: "FG-RHY-04", key: "open", title: "Open practice", caption: "Invite practitioners and hosts. The door is wider than you think." },
];

// —— the rooms catalog (Swim Up photos → flourishing amenities, in a SoMa home) ——
// Each is a catalog entry, not a gallery slide: code, honest spec, dry caption,
// and the rhythm it serves. Photos optimized to <300KB; duotone sits over them.
export const SPACES: {
  code: string; name: string; photo: string; rhythm: Rhythm; spec: string; caption: string;
}[] = [
  { code: "FG-LIB-01", name: "The Library", photo: "/photos/photo-work-library.jpg", rhythm: "quiet",
    spec: "Seats 16 · quiet hours 09–17", caption: "Phones face-down, the good chairs, the long light. Reading circles after lunch." },
  { code: "FG-STUDIO-02", name: "The Studio", photo: "/photos/photo-work-desks.jpg", rhythm: "quiet",
    spec: "30 desks · 24/7 · phone rooms", caption: "Hot desks and practice pods. Wifi worth bragging about, coffee not worth complaining about." },
  { code: "FG-TABLE-03", name: "The Long Table", photo: "/photos/photo-work-longtable.jpg", rhythm: "community",
    spec: "Seats 24 · always set", caption: "One table, always set. Salons by night, dinners that run late, a seat for whoever shows." },
  { code: "FG-WORK-04", name: "The Workshop", photo: "/photos/photo-garage.jpg", rhythm: "open",
    spec: "Covered · 3 benches · builder labs", caption: "Solder, sawdust, demos. Where the builder labs happen. Sweep up after." },
  { code: "FG-POOL-05", name: "The Pool", photo: "/photos/photo-pool.jpg", rhythm: "stewardship",
    spec: "Heated plunge · year-round", caption: "Reset and recovery. A warm plunge, a long float, a clearer head than you came with." },
  { code: "FG-PATIO-06", name: "The Patio", photo: "/photos/photo-pool-deck.jpg", rhythm: "community",
    spec: "Out back · sun-permitting", caption: "Loungers and low conversation. The garden the whole place is named for." },
  { code: "FG-BAR-07", name: "The Bar", photo: "/photos/photo-bar.jpg", rhythm: "community",
    spec: "Nights · members + guests", caption: "Tea by day, something better by night. The bartender already knows the regulars." },
  { code: "FG-KIT-08", name: "The Kitchen", photo: "/photos/photo-dinner.jpg", rhythm: "community",
    spec: "Community dinners · members eat in", caption: "Long-table dinners on community nights. Bring an appetite, leave the laptop." },
  { code: "FG-DOOR-09", name: "The Front Door", photo: "/photos/photo-storefront.jpg", rhythm: "open",
    spec: "A house in SoMa · San Francisco", caption: "Knock, or let yourself in. The kettle's already on." },
];

// —— the weekly cadence (a true rhythm, not fabricated dated listings) ——
export type EventKind = "quiet" | "community";
export const CADENCE: { day: string; name: string; kind: EventKind; when: string; note: string }[] = [
  { day: "Mon", name: "Quiet Hours", kind: "quiet", when: "09–17", note: "Deep work. No meetings. The library fills first." },
  { day: "Tue", name: "Practice Circle", kind: "community", when: "18:30", note: "A facilitated practice. Beginners welcome, regulars expected." },
  { day: "Wed", name: "Research Salon", kind: "community", when: "18:30", note: "One talk, long discussion. Life-aligned systems, prototyped out loud." },
  { day: "Thu", name: "Builder Lab", kind: "community", when: "18:00", note: "Demos and co-working. Bring the thing you're stuck on." },
  { day: "Fri", name: "Long-Table Dinner", kind: "community", when: "19:30", note: "Everyone eats. Members host, guests pitch in." },
  { day: "Sat", name: "Open Garden", kind: "community", when: "11–16", note: "Doors open to the public. The widest the door gets." },
  { day: "Sun", name: "Stewardship", kind: "quiet", when: "10–13", note: "Care, repair, reset. The garden catches its breath." },
];

// —— membership (hffloor.org's model, voice-locked) ——
export const MEMBERSHIP = {
  whyJoin: [
    ["Access to a living lab", "Prototype life-aligned systems in a home built for it. Salons, labs, and the quiet to do the work between them."],
    ["A community of practice", "Builders, practitioners, and creators who keep showing up. The kind of room where the second conversation is better than the first."],
    ["Host your own practice", "Lead a circle, a salon, a lab. The garden is a venue, not just a desk."],
    ["A voice in the garden", "Members shape the program, the norms, and what the place becomes. You're a steward, not a subscriber."],
  ] as const,
  included: [
    "24/7 access to the garden",
    "Host events and practices",
    "Members-only gatherings",
    "A vote in how the garden runs",
  ] as const,
  terms: "Applications are read on a rolling basis. We reply within one to two weeks. We're looking for alignment, contribution, and care — not a résumé.",
};

// —— about (mission / vision / values — three plain declaratives) ——
export const ABOUT = {
  mission: "Build a home where people can practice, build, and care for one another — and prototype the systems a flourishing life actually needs.",
  vision: "A house that runs quiet by day and full by night, where the work and the community sharpen each other instead of competing.",
  values: "Practice over performance. Curiosity over certainty. Care over convenience. Numbers over adjectives.",
};

// —— policies & norms (the six cards) ——
export const POLICIES: { code: string; title: string; summary: string }[] = [
  { code: "FG-POL-01", title: "Events", summary: "The host is present end-to-end, sets up and cleans up, and leaves the room as they found it. Paid events by arrangement." },
  { code: "FG-POL-02", title: "Scholarship", summary: "Dues should never gate practice. Scholarship seats are held for students and practitioners — ask, quietly, and it's handled." },
  { code: "FG-POL-03", title: "Space Norms", summary: "Quiet by default during the day. Shared tools go back where they live. Photos and recordings only with consent." },
  { code: "FG-POL-04", title: "Booking Rules", summary: "Book on the shared calendar. The host owns the slot from setup to cleanup. Two no-shows and the slot opens up." },
  { code: "FG-POL-05", title: "Community Snacks", summary: "Members-first hospitality. Label what's yours, share what you can, restock what you finish. The kettle is communal." },
  { code: "FG-POL-06", title: "Safety & Care", summary: "Consent and inclusion are not optional. We name harm, repair where we can, and document what we learn so the garden gets safer, not quieter." },
];

// —— garden leads (ROLE titles only — the PII gate; never the real names/handles) ——
export const LEADS: { role: string; remit: string; email: string }[] = [
  { role: "Garden Lead", remit: "Partnerships, hosting, and the shape of the program.", email: "hello@flourishing.foundation" },
  { role: "Stewardship Lead", remit: "Space, norms, safety, and care.", email: "hello@flourishing.foundation" },
  { role: "Programs Lead", remit: "The weekly cadence, salons, and builder labs.", email: "hello@flourishing.foundation" },
];

// —— the Garden Model defaults (illustrative working model, for /model) ——
// Defensible flourishing economics: dues × members carries fixed cost; scholarships
// and the program are funded from the surplus and from partner hours.
export const MODEL_DEFAULTS = {
  members: 120,
  monthlyDues: 200,        // $/member/month
  scholarshipPct: 0.15,    // share of seats held at no/low dues
  eventsPerMonth: 16,      // hosted gatherings (most are free to members)
  eventContribution: 250,  // avg $ a hosted event nets the garden (partner/guest fees)
  partnerHours: 30,        // off-peak hours let to aligned partners
  partnerRate: 60,         // $/hour
  fixedMonthly: 24000,     // rent + utilities for a SoMa house, illustrative
};
