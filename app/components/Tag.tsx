import type { ReactNode } from "react";

export type Tone = "gold" | "blue" | "green";

// Semantic category tag (mirrors the Skills Hub gold/blue/green system).
const TONE: Record<Tone, string> = {
  gold: "text-[#7a5800] border-[rgba(122,88,0,0.35)] bg-[rgba(255,215,0,0.14)]",
  blue: "text-[#0171a9] border-[rgba(1,113,169,0.35)] bg-[rgba(1,113,169,0.10)]",
  green: "text-[#2f9e57] border-[rgba(47,158,87,0.40)] bg-[rgba(74,222,128,0.16)]",
};

export function Tag({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={`inline-block border px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] ${TONE[tone]}`}
    >
      {children}
    </span>
  );
}
