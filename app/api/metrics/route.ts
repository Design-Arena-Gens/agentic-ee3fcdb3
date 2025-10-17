import { NextResponse } from "next/server";
import { getAnalytics, getEvolutionSignals } from "@/lib/metrics";

export const revalidate = 0;

export async function GET() {
  const metrics = getAnalytics();
  const signals = getEvolutionSignals();
  return NextResponse.json({ metrics, signals });
}
