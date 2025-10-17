"use client";

import useSWR from "swr";
import { CreateProjectForm } from "./CreateProjectForm";
import { ProjectPipeline } from "./ProjectPipeline";
import type { ProjectRecord } from "@/lib/types";

async function fetcher(url: string) {
  const response = await fetch(url, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load projects");
  return response.json();
}

export function ProjectsPanel() {
  const { data, mutate, isValidating } = useSWR<{ projects: ProjectRecord[] }>("/api/projects", fetcher, {
    refreshInterval: 12000,
    revalidateOnFocus: false
  });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]" id="launch">
      <CreateProjectForm onCreated={() => mutate()} />
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">Active Pipelines</p>
            <h3 className="text-xl font-semibold text-white">Autonomous build progress</h3>
          </div>
          {isValidating && <span className="text-xs text-white/50">Refreshing...</span>}
        </div>
        <div className="mt-5 max-h-[540px] space-y-6 overflow-y-auto pr-2">
          {data ? (
            <ProjectPipeline projects={data.projects} />
          ) : (
            <div className="animate-pulse space-y-4">
              <div className="h-32 rounded-2xl bg-white/5" />
              <div className="h-32 rounded-2xl bg-white/5" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
