import type { FaqEntry } from "./types";

/**
 * In-repo knowledge base for "NovaDesk", a fictional SaaS helpdesk product.
 * In production this would live in a CMS / vector store; here it keeps the
 * demo self-contained while exercising the same retrieval + grounding flow.
 */
export const KNOWLEDGE_BASE: FaqEntry[] = [
  {
    id: "pricing-plans",
    title: "Pricing & plans",
    keywords: ["price", "pricing", "cost", "plan", "plans", "subscription", "billing", "free", "trial"],
    answer:
      "NovaDesk has three plans: Starter at €19/agent/month, Growth at €39/agent/month, and Scale at €69/agent/month, billed annually (monthly billing adds 20%). Every plan starts with a free 14-day trial, no credit card required. The AI Copilot add-on is €15/agent/month on Growth and Scale.",
  },
  {
    id: "refund-policy",
    title: "Refunds & cancellation",
    keywords: ["refund", "cancel", "cancellation", "money back", "downgrade", "unsubscribe"],
    answer:
      "You can cancel anytime from Settings → Billing; access continues until the end of the paid period. Annual plans cancelled within 30 days of purchase are refunded in full. After 30 days we refund the unused whole months pro-rata. Downgrades take effect at the next renewal.",
  },
  {
    id: "password-reset",
    title: "Password & account access",
    keywords: ["password", "reset", "login", "sign in", "locked", "2fa", "two factor", "sso", "saml"],
    answer:
      "Reset your password from the sign-in page via 'Forgot password' — the link is valid for 60 minutes. Admins can enforce two-factor authentication (TOTP) workspace-wide, and Scale plans support SAML SSO (Okta, Azure AD, Google Workspace). After 5 failed sign-in attempts an account locks for 15 minutes.",
  },
  {
    id: "integrations",
    title: "Integrations & API",
    keywords: ["integration", "integrations", "api", "webhook", "slack", "shopify", "stripe", "zapier", "crm"],
    answer:
      "NovaDesk integrates natively with Slack, Shopify, Stripe, HubSpot and Salesforce, plus 60+ apps via Zapier. The REST API (rate limit 600 requests/minute on Scale) and signed webhooks cover tickets, customers and conversations. API keys are managed in Settings → Developers.",
  },
  {
    id: "data-privacy",
    title: "Data, privacy & GDPR",
    keywords: ["gdpr", "privacy", "data", "export", "delete", "security", "encryption", "hosting", "eu", "dpa"],
    answer:
      "NovaDesk is GDPR-compliant, hosts data in the EU (Frankfurt) by default, encrypts data in transit (TLS 1.3) and at rest (AES-256), and offers a signed DPA on all plans. Workspace owners can export all data as JSON/CSV anytime and request full deletion, completed within 30 days.",
  },
  {
    id: "ai-copilot",
    title: "AI Copilot features",
    keywords: ["ai", "copilot", "llm", "gpt", "automation", "auto reply", "summarize", "sentiment", "chatbot"],
    answer:
      "AI Copilot drafts replies grounded in your help centre, summarises long threads, detects sentiment and urgency, and auto-tags tickets. It never sends without agent approval unless you enable auto-send for specific intents. Copilot usage is included up to 1,000 drafts/agent/month, then €0.02 per draft.",
  },
  {
    id: "support-hours",
    title: "Support & SLA",
    keywords: ["support", "help", "contact", "sla", "uptime", "response time", "human", "agent"],
    answer:
      "Human support is available 24/5 (Mon–Fri) via in-app chat with a median first response under 15 minutes on Growth and Scale. Scale includes a 99.9% uptime SLA with service credits. Status and incidents are published at status.novadesk.example.",
  },
  {
    id: "migration",
    title: "Migrating from another helpdesk",
    keywords: ["migrate", "migration", "import", "zendesk", "intercom", "freshdesk", "switch", "onboarding"],
    answer:
      "Free white-glove migration is included on annual Growth and Scale plans: we import tickets, customers, macros and help-centre articles from Zendesk, Intercom or Freshdesk, typically within 5 business days, with a sandbox preview before go-live. Self-serve CSV import is available on every plan.",
  },
  {
    id: "channels",
    title: "Channels: email, chat, social",
    keywords: ["email", "chat", "live chat", "whatsapp", "instagram", "facebook", "phone", "voice", "channel"],
    answer:
      "NovaDesk unifies email, live chat, WhatsApp, Instagram DMs, Facebook Messenger and voice (via Twilio) in one inbox. Each channel keeps its own SLA timers and business-hours routing, and customers see a single conversation thread across channels.",
  },
  {
    id: "team-permissions",
    title: "Teams, roles & permissions",
    keywords: ["team", "role", "roles", "permission", "permissions", "admin", "agent", "invite", "seat"],
    answer:
      "Workspaces support Admin, Team Lead, Agent and Read-only roles, with per-team ticket visibility and custom permission groups on Scale. Inviting teammates is free until they accept and take a seat; deactivated agents stop counting toward billing immediately.",
  },
];
