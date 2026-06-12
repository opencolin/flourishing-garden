import { refCode } from "../lib/refcode";

// 2px dashed section rule with an optional centered ref-code chip (masked over the line).
export function Divider({ slug }: { slug?: string }) {
  return (
    <div aria-hidden className="wrap">
      <div className="relative py-1">
        <div className="border-t-2 border-dashed border-line" />
        {slug && (
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-canvas px-3 eyebrow">
            {refCode(slug)}
          </span>
        )}
      </div>
    </div>
  );
}
