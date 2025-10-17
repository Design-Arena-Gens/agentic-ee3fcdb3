import type { EvolutionSignal } from "@/lib/types";

const colors: Record<EvolutionSignal["source"], string> = {
  user: "bg-plasma/10 text-plasma",
  deployment: "bg-aurora/10 text-aurora",
  audit: "bg-red-500/10 text-red-400",
  benchmark: "bg-neon/10 text-neon",
  self: "bg-white/10 text-white"
};

interface EvolutionFeedProps {
  signals: EvolutionSignal[];
}

export function EvolutionFeed({ signals }: EvolutionFeedProps) {
  return (
    <ol className="space-y-4">
      {signals.map((signal) => (
        <li key={signal.timestamp} className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${colors[signal.source]}`}>
              {signal.source}
            </span>
            <span className="text-xs text-white/50">
              {new Intl.DateTimeFormat("en", { hour: "numeric", minute: "numeric" }).format(signal.timestamp)}
            </span>
          </div>
          <p className="mt-3 text-sm text-white/80">{signal.message}</p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <span
              className="block h-full rounded-full bg-gradient-to-r from-plasma via-neon to-aurora"
              style={{ width: `${Math.min(100, Math.round(signal.impact * 100))}%` }}
            />
          </div>
        </li>
      ))}
    </ol>
  );
}
