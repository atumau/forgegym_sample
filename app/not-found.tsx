import MagneticButton from "@/components/ui/MagneticButton";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className="page-shell container">
      <p className="page-kicker">404</p>
      <h1 className="page-title">This plate is not on the bar.</h1>
      <p className="page-lead">That URL does not exist. The floor does. Come back in.</p>
      <div className={styles.actions}>
        <MagneticButton href="/">Back to FORGE</MagneticButton>
        <MagneticButton href="/contact#consult" variant="ghost">
          Book a consult
        </MagneticButton>
      </div>
    </div>
  );
}
