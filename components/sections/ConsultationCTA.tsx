import SectionHeading from "@/components/ui/SectionHeading";
import ConsultationForm from "@/components/forms/ConsultationForm";
import styles from "./ConsultationCTA.module.css";

export default function ConsultationCTA() {
  return (
    <section className={styles.sec} id="consult">
      <div className={`container ${styles.grid}`}>
        <div>
          <SectionHeading
            index="08"
            eyebrow="Free consultation"
            title="Walk the floor. Leave with a plan."
            body="Thirty honest minutes. No hard sell. Tell us the goal, pick a slot, and we will be ready when you arrive."
          />
          <ul className={styles.points}>
            <li>Sundays we are closed — recover.</li>
            <li>Slots from 6:00 AM to 9:00 PM.</li>
            <li>Bring questions. Leave with next steps.</li>
          </ul>
        </div>
        <ConsultationForm />
      </div>
    </section>
  );
}
