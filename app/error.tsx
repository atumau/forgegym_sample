"use client";

import MagneticButton from "@/components/ui/MagneticButton";
import styles from "./error.module.css";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="page-shell container">
      <p className="page-kicker">Something broke</p>
      <h1 className="page-title">The set did not complete.</h1>
      <p className="page-lead">Refresh, or go back to the floor. Nothing on the bar is lost.</p>
      <div className={styles.actions}>
        <MagneticButton onClick={reset}>Try again</MagneticButton>
        <MagneticButton href="/" variant="ghost">
          Home
        </MagneticButton>
      </div>
    </div>
  );
}
