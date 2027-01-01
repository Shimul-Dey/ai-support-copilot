import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Support Copilot — Next.js + TypeScript + Mini-RAG",
  description:
    "A customer-support AI copilot demo: knowledge-base grounding with source citations, streaming-style chat UI, and a zero-config demo mode. Built by Shimul Dey.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
