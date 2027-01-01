# 🤖 AI Support Copilot

**A customer-support AI copilot that answers only from a knowledge base, cites its sources, and runs instantly — no API key required.**

Built with **Next.js (App Router) + TypeScript** by [Shimul Dey](https://shimuldey.vercel.app/), senior full-stack developer specialising in AI-powered product features.

> Ask it about pricing, refunds, integrations or GDPR for "NovaDesk" (a fictional SaaS helpdesk). Every answer is grounded in retrieved knowledge-base articles, with source chips shown under the reply. If the knowledge base doesn't cover a question, the copilot says so instead of hallucinating.

<!-- Add screenshots here after first run: -->

![Chat UI](public/screenshot-chat.png)

<!-- ![Source citations](public/screenshot-sources.png) -->

## ✨ Features

- **Mini-RAG grounding** — transparent keyword retrieval over an in-repo FAQ dataset; the system prompt is built from the top-matching articles, and the model is instructed to answer _only_ from that context
- **Source citations** — every assistant reply shows which knowledge-base articles it used
- **Zero-config demo mode** — with no API key set, the app composes realistic grounded answers locally, so `npm install && npm run dev` just works
- **Live LLM mode** — set `OPENAI_API_KEY` and the same flow calls any OpenAI-compatible chat-completions endpoint via `fetch` (no SDK lock-in); provider errors degrade gracefully back to demo mode
- **Streaming-style UX** — word-by-word reply reveal, typing indicator, suggested questions, conversation history, clear-chat
- **TypeScript strict**, clean `app/ · components/ · lib/` structure, ESLint-ready, no secrets committed

## 🏗️ Architecture

```mermaid
flowchart LR
    U[User] -->|question| UI[Chat UI<br/>components/Chat.tsx]
    UI -->|POST /api/chat| API[API Route<br/>app/api/chat/route.ts]
    API --> R[Retrieval<br/>lib/retrieval.ts]
    R --> KB[(Knowledge Base<br/>lib/knowledge-base.ts)]
    R -->|top articles| P[Grounded System Prompt]
    P --> L{OPENAI_API_KEY set?}
    L -->|yes| LLM[LLM Provider<br/>OpenAI-compatible fetch]
    L -->|no| D[Demo Mode<br/>grounded canned reply]
    LLM --> API
    D --> API
    API -->|reply + sources| UI
```

The retrieval layer (`lib/retrieval.ts`) exposes a `query → ranked entries` interface identical in spirit to a vector store, so swapping keyword scoring for embeddings + pgvector later touches one file.

## 🚀 Quick start

```bash
git clone https://github.com/Shimul-Dey/ai-support-copilot.git
cd ai-support-copilot
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — it works immediately in **demo mode**.

### Enable live LLM answers (optional)

```bash
cp .env.example .env.local
# then set OPENAI_API_KEY in .env.local
npm run dev
```

| Env var           | Required | Default                     | Description                    |
| ----------------- | -------- | --------------------------- | ------------------------------ |
| `OPENAI_API_KEY`  | No       | —                           | Without it, demo mode is used  |
| `OPENAI_MODEL`    | No       | `gpt-4o-mini`               | Chat model name                |
| `OPENAI_BASE_URL` | No       | `https://api.openai.com/v1` | Any OpenAI-compatible endpoint |

### Scripts

| Command             | Description                      |
| ------------------- | -------------------------------- |
| `npm run dev`       | Start the dev server             |
| `npm run build`     | Production build                 |
| `npm run start`     | Serve the production build       |
| `npm run lint`      | ESLint (Next.js core-web-vitals) |
| `npm run typecheck` | `tsc --noEmit` (strict)          |

## 🧠 How the grounding works

1. The user's question is tokenised and scored against each FAQ entry (keyword, title and body matches).
2. The top 3 entries become the _only_ allowed context in the system prompt, with explicit instructions: be concise, use exact numbers, never invent policies, admit gaps and offer a human agent.
3. The reply returns with its source article titles, rendered as citation chips in the UI.
4. In demo mode, the same retrieved articles are composed into a realistic answer locally — so reviewers see the full UX and grounding behaviour without needing a key.

## 🛠️ Tech stack

- **Next.js 14** (App Router, Route Handlers) · **React 18** · **TypeScript 5** (strict)
- CSS Modules (zero-config styling, dark modern UI)
- OpenAI-compatible LLM API via native `fetch`
- No database, no vector store, no auth — deliberately self-contained for review

## 🗺️ Roadmap

- [ ] True token streaming from the provider (SSE) instead of client-side reveal
- [ ] Embeddings + pgvector retrieval behind the same `retrieve()` interface
- [ ] Admin UI to edit knowledge-base articles
- [ ] Conversation persistence (PostgreSQL) and per-agent workspaces
- [ ] Eval set: golden questions scored for grounding / hallucination rate
- [ ] Deploy demo (Vercel) with rate limiting

## 👤 Author

**Shimul Dey** — Senior Full Stack Developer, Zaandam / Amsterdam, Netherlands.
Open to freelance & contract engagements building AI-powered web products.

- 🌐 Portfolio: https://shimuldey.vercel.app/
- 💼 LinkedIn: https://www.linkedin.com/in/shimuldey/

## 📄 License

MIT — see [LICENSE](LICENSE).
