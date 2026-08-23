"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { plans } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/animations";
import { waLink } from "@/lib/site";
import styles from "./MembershipPlans.module.css";

export default function MembershipPlans() {
  return (
    <section className={styles.sec} id="membership">
      <div className="container">
        <SectionHeading
          index="04"
          eyebrow="Membership"
          title="Three doors. No contracts dressed as loyalty."
          body="Enquire only — we do not take payments on this site. Walk the floor, then decide."
        />
        <div className={styles.grid}>
          {plans.map((p, i) => (
            <motion.article
              key={p.id}
              className={`${styles.card} ${p.recommended ? styles.rec : ""}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              transition={{ delay: i * 0.08 }}
            >
              {p.recommended ? <span className={styles.badge}>Most members</span> : null}
              <p className={styles.name}>{p.name}</p>
              <p className={styles.price}>
                {p.price}
                <span>{p.cadence}</span>
              </p>
              <p className={styles.tag}>{p.tagline}</p>
              <ul>
                {p.features.map((f) => (
                  <li key={f}>
                    <Check size={15} />
                    {f}
                  </li>
                ))}
              </ul>
              <div className={styles.cta}>
                <MagneticButton href={waLink(p.waMessage)} external>
                  Enquire on WhatsApp
                </MagneticButton>
                <MagneticButton href="/contact#consult" variant="ghost">
                  Book a walkthrough
                </MagneticButton>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
