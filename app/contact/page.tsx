import type { Metadata } from "next";
import { mapsEmbedSrc, site, waLink } from "@/lib/site";
import MagneticButton from "@/components/ui/MagneticButton";
import ConsultationForm from "@/components/forms/ConsultationForm";
import TrainerRegistrationForm from "@/components/forms/TrainerRegistrationForm";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit FORGE Athletic Club at Civil Lines, Mahoba. Book a free consultation or apply to join the coaching floor.",
};

export default function ContactPage() {
  return (
    <div className="page-shell">
      <div className="container page-hero">
        <p className="page-kicker">Desk</p>
        <h1 className="page-title">Come find the floor.</h1>
        <p className="page-lead">
          Civil Lines, Mahoba. Doors 05:30–22:00, Monday to Saturday. Sunday we recover. Book a
          consult or, if you coach, send the application.
        </p>
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.card}>
          <h2>Address</h2>
          <p>
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.country}
          </p>
        </div>
        <div className={styles.card}>
          <h2>Talk</h2>
          <p>
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
        <div className={styles.card}>
          <h2>Hours</h2>
          <p>
            {site.hours.weekdays}
            <br />
            {site.hours.sunday}
          </p>
        </div>
      </div>

      <div className={`container ${styles.cta}`}>
        <MagneticButton href="#consult">Book Consultation</MagneticButton>
        <MagneticButton href={waLink()} variant="ghost" external>
          WhatsApp
        </MagneticButton>
      </div>

      <div className={`container ${styles.map}`}>
        <iframe
          title="FORGE Athletic Club location"
          src={mapsEmbedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div id="consult" className={`container ${styles.formBlock}`}>
        <div>
          <p className="page-kicker">Free consultation</p>
          <h2 className={styles.formTitle}>Thirty honest minutes.</h2>
          <p className="page-lead">
            Tell us the goal. Pick a day that is not Sunday. Leave with a plan, not a brochure.
          </p>
        </div>
        <ConsultationForm />
      </div>

      <div id="join" className={`container ${styles.formBlock}`}>
        <div>
          <p className="page-kicker">Coaching applications</p>
          <h2 className={styles.formTitle}>Train with us. Join the floor.</h2>
          <p className="page-lead">
            We hire coaches, not content. If you live in the district, hold a real certification,
            and still get under the bar, send the note.
          </p>
        </div>
        <TrainerRegistrationForm />
      </div>
    </div>
  );
}
