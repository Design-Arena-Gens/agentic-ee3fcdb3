"use client";

import useSWR from "swr";
import type { GenieStore } from "@/lib/types";

async function fetcher(url: string) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) {
    throw new Error("Unable to load live data");
  }
  return response.json();
}

export function RealtimePulse() {
  const { data } = useSWR<{ agents: GenieStore["agents"] }>("/api/agents", fetcher, {
    refreshInterval: 4000
  });
  const activeAgents = data?.agents.filter((agent) => agent.status.state === "active").length ?? 0;
  const reviewAgents = data?.agents.filter((agent) => agent.status.state === "review").length ?? 0;

  return (
    <div className="flex flex-wrap items-center gap-4 text-xs text-white/60">
      <div className="flex items-center gap-2 rounded-full border border-aurora/40 bg-aurora/10 px-4 py-1 text-aurora">
        <span className="relative block h-2 w-2 rounded-full bg-aurora">
          <span className="absolute inset-0 animate-ping rounded-full bg-aurora/50" />
        </span>
        Active Agents {activeAgents}
      </div>
      <div className="flex items-center gap-2 rounded-full border border-plasma/40 bg-plasma/10 px-4 py-1 text-plasma">
        Review Queue {reviewAgents}
      </div>
      <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1 text-white/50">
        Live pulse every 4s
      </span>
    </div>
  );
}
