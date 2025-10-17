const highlights = [
  {
    title: "12-Agent Council",
    description:
      "Each agent is a domain expert coordinating through a shared reasoning mesh. Architecture, security, mobile, and more work in concert.",
    stat: "12 specialists"
  },
  {
    title: "Dynamic AI Routing",
    description:
      "Over 15 AI providers benchmarked in real time. GenieCode picks the optimal brain for cost, latency, and accuracy every task.",
    stat: "98% match"
  },
  {
    title: "Self-Evolution",
    description:
      "Feedback loops digest QA reports, deployment telemetry, and user signals to upgrade workflows without human prompts.",
    stat: "+2pt quality"
  },
  {
    title: "One-Click Deploy",
    description:
      "Ship to Vercel, AWS, Docker, Expo, Azure, and DigitalOcean simultaneously with compliance aware rollbacks.",
    stat: "6 platforms"
  }
];

export function FeatureHighlights() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {highlights.map((item) => (
        <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-white/40">{item.stat}</p>
          <h3 className="mt-3 text-xl font-semibold text-white">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/70">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
