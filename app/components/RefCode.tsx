import { refCode } from "../lib/refcode";

// Catalog reference stamp — a Nous "tell". Deterministic from the slug.
export function RefCode({ slug, label }: { slug: string; label?: string }) {
  return (
    <span className="eyebrow tabular-nums whitespace-nowrap">
      {label ? `${label} · ` : ""}REF {refCode(slug)}
    </span>
  );
}
