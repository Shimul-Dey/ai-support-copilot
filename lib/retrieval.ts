import { KNOWLEDGE_BASE } from "./knowledge-base";
import type { FaqEntry } from "./types";

const STOP_WORDS = new Set([
  "the", "a", "an", "is", "are", "do", "does", "how", "what", "can", "i",
  "you", "your", "to", "of", "for", "and", "or", "in", "on", "my", "me",
  "it", "this", "that", "with", "if", "when", "where", "which", "please",
]);

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

export interface RetrievedEntry {
  entry: FaqEntry;
  score: number;
}

/**
 * Mini-RAG retrieval: transparent keyword scoring over the FAQ dataset.
 * Deliberately dependency-free — the interface (query -> ranked entries)
 * is identical to what a vector store would expose, so swapping in
 * embeddings later touches only this file.
 */
export function retrieve(query: string, limit = 3): RetrievedEntry[] {
  const terms = tokenize(query);
  if (terms.length === 0) return [];

  return KNOWLEDGE_BASE.map((entry) => {
    const haystack = `${entry.title} ${entry.keywords.join(" ")} ${entry.answer}`.toLowerCase();
    let score = 0;
    for (const term of terms) {
      if (entry.keywords.some((k) => k.includes(term) || term.includes(k))) score += 3;
      if (entry.title.toLowerCase().includes(term)) score += 2;
      if (haystack.includes(term)) score += 1;
    }
    return { entry, score };
  })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export function buildSystemPrompt(retrieved: RetrievedEntry[]): string {
  const context =
    retrieved.length > 0
      ? retrieved
          .map((r, i) => `[${i + 1}] ${r.entry.title}: ${r.entry.answer}`)
          .join("\n\n")
      : "No matching knowledge-base articles were found for this question.";

  return [
    "You are NovaDesk Copilot, a friendly customer-support assistant for NovaDesk, a SaaS helpdesk product.",
    "Answer ONLY using the knowledge-base context below. If the context does not cover the question, say so honestly and offer to connect the customer with a human agent (support is available 24/5, Mon–Fri).",
    "Be concise (2–4 sentences), specific with numbers, and never invent prices, policies or features.",
    "",
    "Knowledge-base context:",
    context,
  ].join("\n");
}
