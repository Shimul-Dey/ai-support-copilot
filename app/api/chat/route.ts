import { NextResponse } from "next/server";
import { buildSystemPrompt, retrieve } from "@/lib/retrieval";
import { generateReply } from "@/lib/llm";
import type { ChatRequest, ChatResponse } from "@/lib/types";

export const runtime = "nodejs";

/**
 * POST /api/chat
 * Body: { messages: { role: "user" | "assistant", content: string }[] }
 *
 * Flow: retrieve relevant FAQ entries (mini-RAG) -> build a grounded
 * system prompt -> call the LLM (or demo mode) -> return reply + sources.
 */
export async function POST(request: Request) {
  let body: ChatRequest;
  try {
    body = (await request.json()) as ChatRequest;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const messages = Array.isArray(body.messages) ? body.messages : [];
  const lastUserMessage = [...messages].reverse().find((m) => m.role === "user");

  if (!lastUserMessage?.content?.trim()) {
    return NextResponse.json(
      { error: "A user message is required." },
      { status: 400 },
    );
  }

  const retrieved = retrieve(lastUserMessage.content);
  const systemPrompt = buildSystemPrompt(retrieved);
  const { reply, mode } = await generateReply(systemPrompt, messages, retrieved);

  const payload: ChatResponse = {
    reply,
    mode,
    sources: retrieved.map((r) => ({ id: r.entry.id, title: r.entry.title })),
  };

  return NextResponse.json(payload);
}
