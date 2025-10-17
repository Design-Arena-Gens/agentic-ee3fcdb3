"use client";

import { motion } from "framer-motion";
import type { AnalyticsSnapshot } from "@/lib/types";

interface MetricGridProps {
  metrics: AnalyticsSnapshot;
}

const metricLabels: Array<{ key: keyof AnalyticsSnapshot; label: string; suffix?: string }> = [
  { key: "averageGenerationTime", label: "Avg. Generation Time", suffix: "s" },
  { key: "averageQuality", label: "Avg. Quality Score", suffix: "/100" },
  { key: "successRate", label: "Success Rate", suffix: "%" },
  { key: "aiSelectionAccuracy", label: "AI Selection Accuracy", suffix: "%" },
  { key: "throughput", label: "Active Agents", suffix: " concurrent" }
];

export function MetricGrid({ metrics }: MetricGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {metricLabels.map(({ key, label, suffix }) => {
        const value = metrics[key];
        return (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 p-5 shadow-glow"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/40">{label}</p>
            <p className="mt-3 text-3xl font-semibold text-white">
              {typeof value === "number" ? value.toFixed(key === "throughput" ? 0 : 1) : value}
              {suffix}
            </p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-plasma via-neon to-aurora"
                style={{ width: `${Math.min(100, Number(value))}%` }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
