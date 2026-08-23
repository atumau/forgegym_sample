import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  return (
    <a
      className={styles.fab}
      href={waLink("Hi FORGE — I want to start training. Can we talk?")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with FORGE on WhatsApp"
    >
      <span className={styles.pulse} aria-hidden="true" />
      <MessageCircle size={22} />
    </a>
  );
}
