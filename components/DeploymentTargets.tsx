"use client";

import { useState } from "react";
import useSWRMutation from "swr/mutation";
import type { DeploymentTarget } from "@/lib/types";

interface DeploymentTargetsProps {
  targets: DeploymentTarget[];
}

async function sendDeploy(url: string, { arg }: { arg: { targetId: string } }) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(arg)
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error?.error ?? "Deployment failed");
  }
  return response.json();
}

export function DeploymentTargets({ targets }: DeploymentTargetsProps) {
  const [messages, setMessages] = useState<Record<string, string>>({});
  const { trigger, isMutating } = useSWRMutation("/api/deploy", sendDeploy);

  const onDeploy = async (targetId: string) => {
    try {
      const result = await trigger({ targetId });
      setMessages((prev) => ({ ...prev, [targetId]: result.status.message ?? "Deployment complete" }));
    } catch (error) {
      setMessages((prev) => ({ ...prev, [targetId]: (error as Error).message }));
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {targets.map((target) => (
        <div key={target.id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-white">{target.name}</h3>
              <p className="text-sm text-white/60">{target.description}</p>
            </div>
            <span className="text-xs uppercase tracking-[0.2em] text-white/50">{target.status.state}</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
            <span
              className="block h-full rounded-full bg-gradient-to-r from-neon via-plasma to-aurora transition-all"
              style={{ width: `${target.status.progress}%` }}
            />
          </div>
          <button
            onClick={() => onDeploy(target.id)}
            className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-plasma to-aurora px-4 py-2 text-sm font-semibold text-white shadow-aurora transition hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isMutating}
          >
            {isMutating ? "Deploying..." : "Deploy"}
          </button>
          {messages[target.id] && <p className="mt-3 text-xs text-white/60">{messages[target.id]}</p>}
        </div>
      ))}
    </div>
  );
}
