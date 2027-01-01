import Chat from "@/components/Chat";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <p className={styles.eyebrow}>Next.js · TypeScript · LLM Integration · Mini-RAG</p>
        <h1 className={styles.heading}>AI Support Copilot</h1>
        <p className={styles.lede}>
          A customer-support assistant that answers only from a knowledge base,
          cites its sources, and runs instantly in demo mode — no API key required.
        </p>
      </div>

      <Chat />

      <footer className={styles.footer}>
        Built by{" "}
        <a href="https://shimuldey.vercel.app/" target="_blank" rel="noreferrer">
          Shimul Dey
        </a>{" "}
        ·{" "}
        <a href="https://www.linkedin.com/in/shimuldey/" target="_blank" rel="noreferrer">
          LinkedIn
        </a>{" "}
        · Senior Full Stack Developer, Zaandam / Amsterdam
      </footer>
    </main>
  );
}
