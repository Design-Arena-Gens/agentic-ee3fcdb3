"use client";

import { useState } from "react";
import useSWRMutation from "swr/mutation";

async function submitProject(url: string, { arg }: { arg: { idea: string; priority: string } }) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(arg)
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error?.errors?.formErrors?.join(" ") ?? "Unable to create project");
  }
  return response.json();
}

interface CreateProjectFormProps {
  onCreated?: () => void;
}

export function CreateProjectForm({ onCreated }: CreateProjectFormProps) {
  const [idea, setIdea] = useState("");
  const [priority, setPriority] = useState("high");
  const [message, setMessage] = useState<string | null>(null);
  const { trigger, isMutating } = useSWRMutation("/api/projects", submitProject);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      await trigger({ idea, priority });
      setIdea("");
      setMessage("New project orchestrated. Agents are aligning now.");
      onCreated?.();
    } catch (error) {
      setMessage((error as Error).message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-glow backdrop-blur">
      <p className="text-sm text-white/70">
        Launch a new idea into the autonomous build pipeline. GenieCode routes tasks across the collective and returns a
        fully deployable stack.
      </p>
      <label className="mt-4 block text-xs uppercase tracking-[0.2em] text-white/40">
        Project Idea
        <textarea
          value={idea}
          onChange={(event) => setIdea(event.target.value)}
          rows={3}
          placeholder="Design a fintech dashboard with adaptive compliance checks"
          className="mt-2 w-full rounded-2xl border border-white/20 bg-white/5 p-3 text-sm text-white placeholder:text-white/30 focus:border-neon focus:outline-none"
          required
        />
      </label>
      <label className="mt-4 block text-xs uppercase tracking-[0.2em] text-white/40">
        Priority
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
          className="mt-2 w-full rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white focus:border-aurora focus:outline-none"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>
      <button
        type="submit"
        disabled={isMutating}
        className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-neon via-plasma to-aurora px-6 py-3 text-sm font-semibold text-white shadow-aurora transition hover:shadow-glow disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isMutating ? "Routing Agents..." : "Launch Autonomous Build"}
      </button>
      {message && <p className="mt-3 text-xs text-white/60">{message}</p>}
    </form>
  );
}
