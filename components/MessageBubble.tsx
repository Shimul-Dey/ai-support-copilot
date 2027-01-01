import type { ChatMessage } from "@/lib/types";
import styles from "./MessageBubble.module.css";

export default function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={`${styles.row} ${isUser ? styles.rowUser : styles.rowAssistant}`}>
      <div className={styles.avatar} aria-hidden="true">
        {isUser ? "You" : "AI"}
      </div>
      <div className={styles.body}>
        <div className={`${styles.bubble} ${isUser ? styles.bubbleUser : styles.bubbleAssistant}`}>
          {message.content}
        </div>
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className={styles.sources}>
            <span className={styles.sourcesLabel}>Sources</span>
            {message.sources.map((source) => (
              <span key={source.id} className={styles.chip}>
                {source.title}
              </span>
            ))}
            {message.mode === "demo" && (
              <span className={`${styles.chip} ${styles.chipDemo}`}>demo mode</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
