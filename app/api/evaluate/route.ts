import { NextResponse } from "next/server";
import { evaluateSweater } from "@/lib/mistral";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { imageUrl?: string };
    const { imageUrl } = body;
    if (!imageUrl) {
      return NextResponse.json({ error: "imageUrl is required" }, { status: 400 });
    }
    const result = await evaluateSweater(imageUrl);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Evaluate error:", error);
    return NextResponse.json({ error: "Evaluation failed" }, { status: 500 });
  }
}