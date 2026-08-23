import type { Metadata } from "next";
import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";
import TrainersPreview from "@/components/sections/TrainersPreview";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "FORGE Athletic Club is a high-performance training floor in Mahoba — built for serious work, honest coaching, and results that hold.",
};

const stats = [
  { n: "2022", l: "Doors opened" },
  { n: "4", l: "Specialist coaches" },
  { n: "180+", l: "Active members" },
  { n: "0", l: "Carnivals. Ever." },
];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <div className="container page-hero">
        <p className="page-kicker">The house</p>
        <h1 className="page-title">Built for the work. Not the feed.</h1>
        <p className="page-lead">
          FORGE started because Mahoba did not have a floor that treated training like a craft.
          We rented a dark unit on Civil Lines, filled it with iron that would survive a meet,
          and hired coaches who still lift after they clock out.
        </p>
      </div>

      <div className={`container ${styles.shot}`}>
        <Image
          src="/images/about-floor.jpg"
          alt="FORGE Athletic Club main floor"
          width={1600}
          height={1000}
          priority
        />
      </div>

      <div className={`container ${styles.stats}`}>
        {stats.map((s) => (
          <div key={s.l}>
            <p className={styles.n}>{s.n}</p>
            <p>{s.l}</p>
          </div>
        ))}
      </div>

      <div className={`container ${styles.split}`}>
        <div>
          <h2>What we believe</h2>
          <p>
            Strength is a skill. Fat loss is a calendar. Coaching is a conversation you cannot
            automate. We will not sell you a 21-day shock, a magic powder, or a smile that
            replaces a program.
          </p>
          <p>
            Sundays we close. Not because we are romantic about rest — because athletes who
            never recover do not stay athletes.
          </p>
        </div>
        <div>
          <h2>Who it is for</h2>
          <p>
            First-timers who want to learn the patterns properly. Lifters chasing numbers.
            Parents who have thirty-five honest minutes before school pickup. Coaches who want
            a room that takes them seriously.
          </p>
          <p>If you want a juice bar and a selfie wall, there are other addresses.</p>
        </div>
      </div>

      <div className={`container ${styles.cta}`}>
        <MagneticButton href="/contact#consult">Book a walkthrough</MagneticButton>
        <MagneticButton href="/programs#membership" variant="ghost">
          See memberships
        </MagneticButton>
        <MagneticButton href="/contact#join" variant="ghost">
          Apply to coach
        </MagneticButton>
      </div>

      <div id="trainers">
        <TrainersPreview showAll />
      </div>
    </div>
  );
}
