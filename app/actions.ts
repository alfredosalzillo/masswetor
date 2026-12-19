"use server";

import type { EvaluationResult } from "@/lib/evaluation";
import {
  createCompetition,
  addContestant,
  setContestantResult,
  finalizeCompetition,
  getCompetition,
  listCompetitions,
  getContestant,
} from "@/lib/store";

export interface ActionResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export async function actionCreateCompetition(
  formData: FormData,
): Promise<ActionResult<{ id: string; name: string }>> {
  const name = formData.get("name") as string;
  if (!name || !name.trim()) {
    return { success: false, error: "Competition name is required" };
  }
  const competition = await createCompetition(name.trim());
  return { success: true, data: { id: competition.id, name: competition.name } };
}

export async function actionAddContestant(
  formData: FormData,
): Promise<ActionResult<{ id: string; name: string }>> {
  const competitionId = formData.get("competitionId") as string;
  const name = formData.get("name") as string;
  const imageUrl = formData.get("imageUrl") as string;
  if (!competitionId || !name || !imageUrl) {
    return { success: false, error: "All fields are required" };
  }
  const contestant = await addContestant(competitionId, name.trim(), imageUrl.trim());
  if (!contestant) {
    return { success: false, error: "Competition not found" };
  }
  return { success: true, data: { id: contestant.id, name: contestant.name } };
}

export async function actionEvaluateContestant(
  formData: FormData,
): Promise<ActionResult<{ id: string } & EvaluationResult>> {
  const contestantId = formData.get("contestantId") as string;
  const imageUrl = formData.get("imageUrl") as string;
  if (!contestantId || !imageUrl) {
    return { success: false, error: "Missing contestant or image" };
  }
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
    const response = await fetch(`${baseUrl}/api/evaluate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageUrl }),
    });
    if (!response.ok) {
      return { success: false, error: "Evaluation failed" };
    }
    const result = (await response.json()) as EvaluationResult;
    const updated = await setContestantResult(contestantId, result);
    if (!updated) {
      return { success: false, error: "Contestant not found" };
    }
    return { success: true, data: { id: updated.id, ...result } };
  } catch {
    return { success: false, error: "Evaluation error" };
  }
}

export async function actionFinalizeCompetition(
  formData: FormData,
): Promise<ActionResult<{ id: string }>> {
  const competitionId = formData.get("competitionId") as string;
  if (!competitionId) {
    return { success: false, error: "Missing competition" };
  }
  const competition = await finalizeCompetition(competitionId);
  if (!competition) {
    return { success: false, error: "Competition not found" };
  }
  return { success: true, data: { id: competition.id } };
}

export async function actionGetCompetitions() {
  return listCompetitions();
}

export async function actionGetCompetition(id: string) {
  return getCompetition(id);
}

export async function actionGetContestant(id: string) {
  return getContestant(id);
}
