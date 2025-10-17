"use client";

import { motion } from "framer-motion";
import type { AgentProfile } from "@/lib/types";

interface AgentCardProps {
  agent: AgentProfile;
}

const statusPalette: Record<AgentProfile["status"]["state"], string> = {
  idle: "text-white/60 bg-white/5",
  active: "text-aurora bg-aurora/10 border border-aurora/30",
  blocked: "text-red-400 bg-red-500/10 border border-red-500/30",
  review: "text-plasma bg-plasma/10 border border-plasma/20"
};

export function AgentCard({ agent }: AgentCardProps) {
  const { status } = agent;
  return (
    <motion.article
      layout
      className="relative flex flex-col gap-5 rounded-2xl border border-white/10 bg-white/5/10 p-6 backdrop-blur-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-semibold text-white">{agent.name}</h3>
          <p className="text-sm uppercase tracking-[0.2em] text-white/50">{agent.discipline}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusPalette[status.state]}`}>
          {status.state}
        </span>
      </div>
      <p className="text-sm leading-relaxed text-white/70">{agent.bio}</p>
      <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
        {agent.aiModels.map((model) => (
          <span key={model} className="rounded-full bg-white/5 px-2 py-1 font-mono text-[11px] uppercase tracking-wide">
            {model}
          </span>
        ))}
      </div>
      <dl className="flex flex-wrap gap-4 text-xs text-white/60">
        <div>
          <dt className="uppercase tracking-[0.2em] text-white/40">Confidence</dt>
          <dd className="text-base text-white">{Math.round(status.confidence * 100)}%</dd>
        </div>
        <div>
          <dt className="uppercase tracking-[0.2em] text-white/40">Throughput</dt>
          <dd className="text-base text-white">{agent.throughput.toFixed(1)} tasks/hr</dd>
        </div>
        {typeof agent.sentiment === "number" && (
          <div>
            <dt className="uppercase tracking-[0.2em] text-white/40">Sentiment</dt>
            <dd className="text-base text-white">{Math.round(agent.sentiment * 100)}%</dd>
          </div>
        )}
      </dl>
    </motion.article>
  );
}
