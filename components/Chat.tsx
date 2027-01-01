"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ChatMessage, ChatResponse } from "@/lib/types";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import styles from "./Chat.module.css";

const SUGGESTED_QUESTIONS = [
  "How much does NovaDesk cost?",
  "Can I get a refund if I cancel?",
  "Do you integrate with Slack and Shopify?",
  "Is my data GDPR-compliant and hosted in the EU?",
  "What does the AI Copilot actually do?",
  "Can you migrate us from Zendesk?",
];

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi, I'm NovaDesk Copilot. Ask me about pricing, refunds, integrations, privacy, migration, or the AI Copilot — I answer from our knowledge base and cite my sources.",
};

function newId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isLoading]);

  /** Reveal the reply word-by-word for a streaming feel. */
  const streamReply = useCallback(async (fullText: string, meta: Partial<ChatMessage>) => {
    const id = newId();
    setMessages((prev) => [...prev, { id, role: "assistant", content: "", ...meta }]);

    const words = fullText.split(" ");
    const chunkSize = Math.max(1, Math.ceil(words.length / 40));
    for (let i = chunkSize; i <= words.length + chunkSize; i += chunkSize) {
      const partial = words.slice(0, i).join(" ");
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, content: partial } : m)),
      );
      await new Promise((resolve) => setTimeout(resolve, 24));
    }
  }, []);

  const send = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isLoading) return;

      setError(null);
      setInput("");
      const userMessage: ChatMessage = { id: newId(), role: "user", content: text };
      const history = [...messages, userMessage];
      setMessages(history);
      setIsLoading(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: history.map(({ role, content }) => ({ role, content })),
          }),
        });

        if (!response.ok) throw new Error(`Request failed (${response.status})`);
        const data = (await response.json()) as ChatResponse;

        setIsLoading(false);
        await streamReply(data.reply, { sources: data.sources, mode: data.mode });
      } catch {
        setIsLoading(false);
        setError("Something went wrong reaching the copilot. Please try again.");
      } finally {
        inputRef.current?.focus();
      }
    },
    [isLoading, messages, streamReply],
  );

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send(input);
    }
  };

  const clearConversation = () => {
    setMessages([WELCOME]);
    setError(null);
    inputRef.current?.focus();
  };

  return (
    <section className={styles.chat} aria-label="AI support chat">
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>NovaDesk Copilot</h1>
          <p className={styles.subtitle}>AI support, grounded in the knowledge base</p>
        </div>
        <button type="button" className={styles.clearButton} onClick={clearConversation}>
          Clear chat
        </button>
      </header>

      <div className={styles.messages} ref={scrollRef}>
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isLoading && <TypingIndicator />}
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
      </div>

      <div className={styles.suggestions}>
        {SUGGESTED_QUESTIONS.map((question) => (
          <button
            key={question}
            type="button"
            className={styles.suggestion}
            disabled={isLoading}
            onClick={() => void send(question)}
          >
            {question}
          </button>
        ))}
      </div>

      <form className={styles.composer} onSubmit={onSubmit}>
        <textarea
          ref={inputRef}
          className={styles.input}
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask about pricing, refunds, integrations…"
          rows={1}
          aria-label="Your question"
        />
        <button
          type="submit"
          className={styles.sendButton}
          disabled={isLoading || input.trim().length === 0}
        >
          Send
        </button>
      </form>
    </section>
  );
}
