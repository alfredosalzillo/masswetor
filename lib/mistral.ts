import { Mistral } from "@mistralai/mistralai";
import type { EvaluationResult } from "./evaluation";
import { resolveImageSource } from "./image";

const apiKey = process.env.MISTRAL_API_KEY;
const baseURL = process.env.MISTRAL_BASE_URL;
const agentId = "ag_01a28e26dcbe71869434f9d414fd6eea";
const agentVersion = 4;

export const mistral = new Mistral({
  apiKey: apiKey ?? "",
  serverURL: baseURL || undefined,
});

type OutputContent = string | Array<{ type?: string; text?: string }>;
type ConversationOutput = { content?: OutputContent };

function getOutputText(outputs: unknown): string {
  const output = (outputs as ConversationOutput[] | undefined)?.find((entry) => "content" in entry);
  const content = output?.content;
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((chunk) => (chunk.type === "text" ? (chunk.text ?? "") : ""))
      .join("");
  }
  return "";
}

export async function evaluateSweater(imageUrl: string): Promise<EvaluationResult> {
  const imageInput = await resolveImageSource(imageUrl);
  const response = await mistral.beta.conversations.start({
    agentId,
    agentVersion,
    inputs: [
      {
        role: "user",
        content: [
          {
            type: "image_url",
            imageUrl: imageInput,
          },
        ],
      },
    ],
  });

  const raw = getOutputText(response.outputs).trim();
  const cleaned = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  try {
    return JSON.parse(cleaned) as EvaluationResult;
  } catch (error) {
    console.error("Mistral evaluation raw result:", raw);
    throw error;
  }
}
