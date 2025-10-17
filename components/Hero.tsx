import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-midnight via-[#12082b] to-[#050913] px-6 py-20 shadow-aurora">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(145,_85,_255,_0.35),_transparent_55%)]" />
      <div className="mx-auto max-w-5xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-aurora">
          Production Ready • Self-Evolving • Autonomous
        </span>
        <h1 className="mt-8 text-4xl font-semibold text-white md:text-6xl">
          GenieCode v3.0 — The AI Collective
        </h1>
        <p className="mt-6 text-lg text-white/70">
          A council of 12 specialized AI agents that design, build, test, and deploy complete applications. Dynamic model
          routing, real-time oversight, and a self-evolution engine keep shipping quality at 96/100.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#launch"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-neon via-plasma to-aurora px-8 py-3 text-sm font-semibold text-midnight shadow-[0_12px_45px_rgba(88,213,255,0.35)] transition hover:shadow-[0_12px_55px_rgba(145,85,255,0.45)]"
          >
            Launch Autonomous Build
          </Link>
          <Link href="#collective" className="text-sm font-semibold text-white/70 underline-offset-4 hover:text-white">
            Meet the Agents →
          </Link>
        </div>
        <dl className="mt-12 grid gap-6 text-sm text-white/60 md:grid-cols-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <dt className="uppercase tracking-[0.2em] text-white/40">Avg. Generation</dt>
            <dd className="mt-2 text-2xl font-semibold text-white">45s</dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <dt className="uppercase tracking-[0.2em] text-white/40">Quality Score</dt>
            <dd className="mt-2 text-2xl font-semibold text-white">96/100</dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <dt className="uppercase tracking-[0.2em] text-white/40">Success Rate</dt>
            <dd className="mt-2 text-2xl font-semibold text-white">99.5%</dd>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <dt className="uppercase tracking-[0.2em] text-white/40">Deployment Targets</dt>
            <dd className="mt-2 text-2xl font-semibold text-white">6</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
