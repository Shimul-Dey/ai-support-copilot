import type { ChatMessage } from "./types";
import type { RetrievedEntry } from "./retrieval";

interface LlmResult {
  reply: string;
  mode: "live" | "demo";
}

/**
 * Calls any OpenAI-compatible chat-completions endpoint via fetch.
 * Falls back to a grounded demo response when no API key is configured,
 * so the project runs instantly with zero setup.
 */
export async function generateReply(
  systemPrompt: string,
  history: Pick<ChatMessage, "role" | "content">[],
  retrieved: RetrievedEntry[],
): Promise<LlmResult> {
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  if (!apiKey) {
    return { reply: demoReply(retrieved), mode: "demo" };
  }

  const baseUrl = process.env.OPENAI_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.OPENAI_MODEL ?? "gpt-4o-mini";

  const response = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.3,
      max_tokens: 400,
      messages: [{ role: "system", content: systemPrompt }, ...history.slice(-10)],
    }),
  });

  if (!response.ok) {
    // Degrade gracefully instead of breaking the chat UX.
    console.error(`LLM provider error: ${response.status} ${await response.text()}`);
    return { reply: demoReply(retrieved), mode: "demo" };
  }

  const data = (await response.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const reply = data.choices?.[0]?.message?.content?.trim();

  return reply
    ? { reply, mode: "live" }
    : { reply: demoReply(retrieved), mode: "demo" };
}

/**
 * Demo mode: composes a realistic, grounded answer from retrieved articles.
 * This mirrors what the LLM is instructed to do, without any network call.
 */
function demoReply(retrieved: RetrievedEntry[]): string {
  if (retrieved.length === 0) {
    return [
      "I couldn't find that in our knowledge base, so I don't want to guess.",
      "A human agent can help — support is available 24/5 (Mon–Fri) via in-app chat, with a median first response under 15 minutes on Growth and Scale plans.",
      "Try asking me about pricing, refunds, integrations, GDPR, or the AI Copilot instead.",
    ].join(" ");
  }

  const [best, ...rest] = retrieved;
  const parts = [best.entry.answer];

  if (rest.length > 0) {
    parts.push(
      `Related: ${rest.map((r) => r.entry.title.toLowerCase()).join(" and ")} — ask me if you'd like the details.`,
    );
  }

  return parts.join(" ");
}
