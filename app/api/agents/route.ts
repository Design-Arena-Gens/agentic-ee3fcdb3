import { NextResponse } from "next/server";
import { listAgents, updateAgentStatus } from "@/lib/store";

export const revalidate = 0;

export async function GET() {
  const agents = listAgents().map((agent) => ({
    ...agent,
    status: {
      ...agent.status,
      updatedAt: new Date(agent.status.updatedAt).toISOString()
    }
  }));
  return NextResponse.json({ agents });
}

export async function PATCH(request: Request) {
  const body = await request.json().catch(() => ({}) as any);
  if (!body?.agentId) {
    return NextResponse.json({ error: "agentId is required" }, { status: 400 });
  }
  const updated = updateAgentStatus(body.agentId, body.status ?? {});
  if (!updated) {
    return NextResponse.json({ error: "Agent not found" }, { status: 404 });
  }
  return NextResponse.json({
    agent: {
      ...updated,
      status: { ...updated.status, updatedAt: new Date(updated.status.updatedAt).toISOString() }
    }
  });
}
