import type { Metadata } from "next";
import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";
import MembershipPlans from "@/components/sections/MembershipPlans";
import ClassesSchedule from "@/components/sections/ClassesSchedule";
import { services } from "@/lib/data";
import { waLink } from "@/lib/site";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Personal training, weight loss, strength, group fitness, nutrition, memberships and the weekly class timetable at FORGE Athletic Club, Mahoba.",
};

const faqs = [
  {
    q: "Is there a lock-in?",
    a: "Month-to-month. We would rather keep you because the floor is good than because a contract is loud.",
  },
  {
    q: "Can I try before I pay?",
    a: "Yes. Book a free consultation. You walk the floor, meet a coach, leave with a written next step.",
  },
  {
    q: "Do you take payments here?",
    a: "No. This site does not process money. Enquire on WhatsApp or at the desk after your consult.",
  },
  {
    q: "What if I travel?",
    a: "Pause Standard or Premium for up to 30 days a year with 7 days' notice. Basic does not pause.",
  },
];

export default function ProgramsPage() {
  return (
    <div className="page-shell">
      <div className="container page-hero">
        <p className="page-kicker">Programs</p>
        <h1 className="page-title">Five ways in. One standard.</h1>
        <p className="page-lead">
          Coaching, memberships, and the weekly rooms — all on one page. Pick the door that
          matches this season.
        </p>
      </div>

      <div className="container" id="services">
        {services.map((s, i) => (
          <article key={s.slug} className={`${styles.block} ${i % 2 ? styles.flip : ""}`}>
            <div className={styles.media}>
              <Image src={s.image} alt={`${s.title} at FORGE`} width={900} height={700} />
            </div>
            <div>
              <p className={styles.eye}>{s.eyebrow}</p>
              <h2>{s.title}</h2>
              <p className={styles.body}>{s.body}</p>
              <ul>
                {s.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <div className={styles.cta}>
                <MagneticButton href="/contact#consult">Start with a consult</MagneticButton>
                <MagneticButton
                  href={waLink(`Hi FORGE — I want to talk about ${s.title}.`)}
                  variant="ghost"
                  external
                >
                  WhatsApp
                </MagneticButton>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div id="membership">
        <MembershipPlans />
      </div>

      <div className={`container ${styles.faq}`}>
        <h2>Questions we actually get</h2>
        <dl>
          {faqs.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.faqCta}>
          <MagneticButton href="/contact#consult">Book a walkthrough</MagneticButton>
        </div>
      </div>

      <div id="classes">
        <ClassesSchedule />
      </div>
    </div>
  );
}
