import { ArcMap } from "./ArcMap";
import { Chart } from "./Chart";
import { Counter } from "./Counter";

// Sample loss curve — monotonic-ish decline to 2.09 (no random walk; labeled sample).
const LOSS = [3.9, 3.42, 3.15, 2.95, 2.74, 2.58, 2.46, 2.37, 2.3, 2.23, 2.17, 2.13, 2.105, 2.09];
const EVALS: [string, string][] = [
  ["ARC", "32.25"],
  ["ARC-E", "59.30"],
  ["HSWAG", "52.33"],
  ["MMLU", "23.48"],
];

// Mission-control panel (DisTrO aesthetic): globe arc-map + live counters + loss chart.
export function Dashboard() {
  return (
    <div className="card-hard">
      <div className="flex items-center justify-between border-b-2 border-frame px-4 py-2.5">
        <span className="eyebrow">Live Global Status</span>
        <span className="flex items-center gap-4">
          <span className="eyebrow">[ Sample Data ]</span>
          <span className="inline-flex items-center gap-1.5 eyebrow text-accent">
            <span className="pulse inline-block h-1.5 w-1.5 rounded-full bg-accent" /> Live
          </span>
        </span>
      </div>

      <div className="grid md:grid-cols-[1.05fr_1fr]">
        <div className="border-b-2 border-line p-5 md:border-b-0 md:border-r-2">
          <ArcMap />
        </div>

        <div className="p-5">
          <div className="grid grid-cols-2 gap-5">
            <Counter to={134000} label="Training rate · tok/s" />
            <Counter to={26.75} decimals={2} suffix=" MB/s" label="Bandwidth" />
            <Counter to={87.4} decimals={1} suffix="%" label="Run complete" />
            <Counter to={2.09} decimals={2} label="Loss" />
          </div>

          <Chart className="mt-7" data={LOSS} label="Loss · 15B run" stat="2.09 ↓" />

          <div className="mt-7 grid grid-cols-4 gap-3 border-t-2 border-line pt-4">
            {EVALS.map(([k, v]) => (
              <div key={k}>
                <div className="font-mono text-sm tabular-nums text-content">{v}%</div>
                <div className="mt-1 eyebrow">{k}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
