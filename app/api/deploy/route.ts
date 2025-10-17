import { NextResponse } from "next/server";
import { z } from "zod";
import { triggerDeployment } from "@/lib/deployment";
import { snapshot } from "@/lib/store";

const schema = z.object({
  targetId: z.string()
});

export async function POST(request: Request) {
  const payload = await request.json().catch(() => ({}));
  const parsed = schema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const target = snapshot().deployments.find((item) => item.id === parsed.data.targetId);
  if (!target) {
    return NextResponse.json({ error: "Target not found" }, { status: 404 });
  }

  const result = triggerDeployment(target);
  return NextResponse.json({ status: result });
}
