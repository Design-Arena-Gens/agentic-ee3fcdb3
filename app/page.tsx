import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SectionHeader } from "@/components/SectionHeader";
import { FeatureHighlights } from "@/components/FeatureHighlights";
import { AgentCard } from "@/components/AgentCard";
import { MetricGrid } from "@/components/MetricGrid";
import { ProvidersMatrix } from "@/components/ProvidersMatrix";
import { EvolutionFeed } from "@/components/EvolutionFeed";
import { DeploymentTargets } from "@/components/DeploymentTargets";
import { ProjectsPanel } from "@/components/ProjectsPanel";
import { RealtimePulse } from "@/components/RealtimePulse";
import { Footer } from "@/components/Footer";
import { snapshot } from "@/lib/store";
import { routeTask } from "@/lib/aiRouter";
import type { TaskDescriptor } from "@/lib/types";

export const revalidate = 0;

const sampleTasks: TaskDescriptor[] = [
  {
    id: "design-ux",
    title: "Generate adaptive dashboard UI",
    category: "design",
    complexity: "moderate",
    priority: "high",
    budgetTier: "standard",
    turnaroundMinutes: 30
  },
  {
    id: "backend-api",
    title: "Hardening payment gateway",
    category: "backend",
    complexity: "complex",
    priority: "high",
    budgetTier: "premium",
    turnaroundMinutes: 25
  },
  {
    id: "security-scan",
    title: "Zero-day exploit rehearsal",
    category: "security",
    complexity: "complex",
    priority: "high",
    budgetTier: "standard",
    turnaroundMinutes: 20
  },
  {
    id: "qa-suite",
    title: "Generate regression suite",
    category: "qa",
    complexity: "moderate",
    priority: "medium",
    budgetTier: "free",
    turnaroundMinutes: 18
  }
];

export default async function Page() {
  const state = snapshot();
  const routedTasks = sampleTasks.map(routeTask);

  return (
    <>
      <Navbar />
      <div className="mt-10 space-y-20">
        <Hero />

        <section id="collective" className="space-y-10">
          <SectionHeader
            eyebrow="Autonomous Team Stack"
            title="A 12-agent council orchestrated in real time"
            description="Each specialist agent collaborates through a shared reasoning mesh, balancing speed, quality, and governance for every deliverable."
          />
          <RealtimePulse />
          <div className="grid gap-6 md:grid-cols-2">
            {state.agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </section>

        <section className="space-y-10" id="integration">
          <SectionHeader
            eyebrow="Dynamic AI Integration"
            title="GenieCode picks the right model for every moment"
            description="Task fingerprinting, latency benchmarks, and budget controls converge to select the optimal AI from 15+ providers."
          />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
            <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-white">Live routing intelligence</h3>
              <ul className="space-y-4 text-sm text-white/70">
                {routedTasks.map((task) => (
                  <li key={task.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">{task.category}</p>
                    <p className="mt-2 text-base text-white">{task.title}</p>
                    <p className="mt-2 text-xs text-white/50">Provider: {task.providerId}</p>
                    <p className="mt-3 text-xs text-white/60">{task.rationale}</p>
                  </li>
                ))}
              </ul>
            </div>
            <ProvidersMatrix providers={state.providers} />
          </div>
        </section>

        <section id="evolution" className="space-y-10">
          <SectionHeader
            eyebrow="Self-Evolution Engine"
            title="Feedback loops that continuously upgrade the collective"
            description="Security scans, deployment telemetry, and user sentiment feed a reinforcement loop that keeps raising the quality ceiling."
          />
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-lg font-semibold text-white">Signals</h3>
              <p className="mt-2 text-sm text-white/70">Recent learning events impacting the autonomous workflows.</p>
              <div className="mt-5 space-y-4">
                <EvolutionFeed signals={state.evolution.slice(0, 8)} />
              </div>
            </div>
            <div className="space-y-6">
              <FeatureHighlights />
            </div>
          </div>
        </section>

        <section id="analytics" className="space-y-10">
          <SectionHeader
            eyebrow="Quality & Performance"
            title="96/100 quality with sub-minute generation"
            description="Live metrics across the collective ensure every release meets security, performance, and maintainability guardrails."
          />
          <MetricGrid metrics={state.metrics} />
        </section>

        <ProjectsPanel />

        <section className="space-y-10">
          <SectionHeader
            eyebrow="Deployment Grid"
            title="One-click releases across 6 target platforms"
            description="Atlas coordinates synchronized deploys with policy-aware automation. Trigger a release and watch the rollout propagate."
          />
          <DeploymentTargets targets={state.deployments} />
        </section>

        <Footer />
      </div>
    </>
  );
}
