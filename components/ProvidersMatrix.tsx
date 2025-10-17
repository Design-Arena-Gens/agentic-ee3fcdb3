import type { ProviderProfile } from "@/lib/types";

interface ProvidersMatrixProps {
  providers: ProviderProfile[];
}

export function ProvidersMatrix({ providers }: ProvidersMatrixProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5">
      <table className="min-w-full divide-y divide-white/10 text-sm text-white/70">
        <thead className="bg-white/5 text-xs uppercase tracking-[0.2em] text-white/50">
          <tr>
            <th className="px-4 py-3 text-left">Provider</th>
            <th className="px-4 py-3 text-left">Strengths</th>
            <th className="px-4 py-3 text-left">Cost</th>
            <th className="px-4 py-3 text-left">Latency</th>
            <th className="px-4 py-3 text-left">Context</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {providers.map((provider) => (
            <tr key={provider.id} className="hover:bg-white/5">
              <td className="px-4 py-4 text-base text-white">{provider.vendor}</td>
              <td className="px-4 py-4">
                <div className="flex flex-wrap gap-2">
                  {provider.strengths.map((strength) => (
                    <span
                      key={strength}
                      className="rounded-full bg-white/10 px-2 py-1 text-[11px] uppercase tracking-wide text-white/80"
                    >
                      {strength}
                    </span>
                  ))}
                </div>
              </td>
              <td className="px-4 py-4 font-semibold capitalize text-aurora">{provider.costTier}</td>
              <td className="px-4 py-4 font-mono">{provider.latencyMs} ms</td>
              <td className="px-4 py-4 font-mono">{provider.maxContext.toLocaleString()} tokens</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
