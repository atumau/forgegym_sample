import Link from "next/link";
import { MessageCircle, Calendar } from "lucide-react";
import { waLink } from "@/lib/site";
import styles from "./MobileCTABar.module.css";

export default function MobileCTABar() {
  return (
    <div className={styles.bar} role="region" aria-label="Quick actions">
      <Link href="/contact#consult" className={styles.book}>
        <Calendar size={16} />
        Book Consultation
      </Link>
      <a
        className={styles.wa}
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={16} />
        WhatsApp
      </a>
    </div>
  );
}
