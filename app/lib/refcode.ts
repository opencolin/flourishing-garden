// Deterministic catalog reference code from a section slug (the catalog "tell").
// Same slug -> same code, so view-source survives scrutiny (no random values).
export function refCode(slug: string, prefix = "FF"): string {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const n = ((h >>> 0) % 9000) + 1000; // 1000–9999, stable
  return `${prefix}-${n}`;
}

// Roman-numeral year for "EST · MMXXVI" eyebrows.
export function roman(num: number): string {
  const map: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"],
    [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"],
    [5, "V"], [4, "IV"], [1, "I"],
  ];
  let out = "";
  for (const [v, s] of map) while (num >= v) { out += s; num -= v; }
  return out;
}
