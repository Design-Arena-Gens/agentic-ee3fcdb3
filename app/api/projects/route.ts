import { NextResponse } from "next/server";
import { z } from "zod";
import { evolveQuality } from "@/lib/store";
import { getProjects, startProject, updateQuality } from "@/lib/projects";

const projectSchema = z.object({
  idea: z
    .string({ required_error: "Project idea is required" })
    .min(6, "Idea should be at least 6 characters")
    .max(240, "Idea should be shorter than 240 characters"),
  priority: z.enum(["low", "medium", "high"]).default("medium")
});

export const revalidate = 0;

export async function GET() {
  const projects = getProjects().map((project) => ({
    ...project,
    stages: project.stages.map((stage) => ({
      ...stage,
      completed: stage.status === "completed"
    }))
  }));
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  const payload = await request.json().catch(() => ({}));
  const parsed = projectSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ errors: parsed.error.flatten() }, { status: 400 });
  }
  const project = startProject(parsed.data.idea);
  const quality = evolveQuality({
    aiSelectionAccuracy: 98,
    averageGenerationTime: 45,
    averageQuality: 96,
    successRate: 99.5,
    throughput: 18
  });
  updateQuality(project, quality);
  return NextResponse.json({ project });
}
