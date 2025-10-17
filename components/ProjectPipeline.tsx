import type { ProjectRecord } from "@/lib/types";

interface ProjectPipelineProps {
  projects: ProjectRecord[];
}

const statusStyles = {
  pending: "border-white/10 text-white/60",
  running: "border-neon/40 text-neon",
  completed: "border-aurora/40 text-aurora",
  blocked: "border-red-500/40 text-red-400"
} as const;

export function ProjectPipeline({ projects }: ProjectPipelineProps) {
  return (
    <div className="space-y-6">
      {projects.map((project) => (
        <div key={project.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-white">{project.idea}</h3>
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                Started {new Intl.DateTimeFormat("en", { hour: "numeric", minute: "numeric" }).format(project.createdAt)}
              </p>
            </div>
            <div className="flex gap-6 text-sm text-white/60">
              <div>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/40">Security</span>
                <span className="text-lg text-white">{project.quality.security.toFixed(1)}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/40">Performance</span>
                <span className="text-lg text-white">{project.quality.performance.toFixed(1)}</span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-[0.2em] text-white/40">Maintainability</span>
                <span className="text-lg text-white">{project.quality.maintainability.toFixed(1)}</span>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-5">
            {project.stages.map((stage) => (
              <div key={stage.id} className={`rounded-2xl border ${statusStyles[stage.status]} bg-white/5 p-4`}>
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">{stage.title}</p>
                <p className="mt-2 text-sm text-white/80">{stage.description}</p>
                <p className="mt-3 text-xs text-white/60">Owner: {stage.ownerAgent}</p>
                <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
                  <span
                    className="block h-full rounded-full bg-gradient-to-r from-plasma to-aurora"
                    style={{ width: `${stage.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
