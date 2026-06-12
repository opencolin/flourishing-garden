import type { ReactNode } from "react";
import { RefCode } from "./RefCode";

// Section wrapper: container column + eyebrow/title header with a corner ref-code.
export function Section({
  id,
  eyebrow,
  title,
  slug,
  children,
}: {
  id: string;
  eyebrow?: string;
  title?: string;
  slug?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="wrap py-16 md:py-24 animate-rise">
      {(eyebrow || slug) && (
        <div className="flex items-baseline justify-between gap-4">
          {eyebrow ? <span className="eyebrow">{eyebrow}</span> : <span />}
          {slug && <RefCode slug={slug} />}
        </div>
      )}
      {title && (
        <h2 className="mt-3 font-display text-3xl font-extrabold uppercase tracking-tight md:text-4xl">
          {title}
        </h2>
      )}
      {children}
    </section>
  );
}
