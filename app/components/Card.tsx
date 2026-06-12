import type { ReactNode } from "react";

// Hard-offset-shadow, 2px-frame, sharp-corner card — "printed sticker", never glossy.
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`card-hard p-6 transition-transform duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-x-[2px] hover:-translate-y-[2px] ${className}`}
    >
      {children}
    </div>
  );
}
