export type Role = "user" | "assistant";

export interface Source {
  id: string;
  title: string;
}

export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  sources?: Source[];
  mode?: "live" | "demo";
}

export interface ChatRequest {
  messages: Pick<ChatMessage, "role" | "content">[];
}

export interface ChatResponse {
  reply: string;
  sources: Source[];
  mode: "live" | "demo";
}

export interface FaqEntry {
  id: string;
  title: string;
  keywords: string[];
  answer: string;
}
