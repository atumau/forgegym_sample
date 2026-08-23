"use client";

import { motion } from "motion/react";
import { Dumbbell, Target, Trophy, Users } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { values } from "@/lib/data";
import { fadeUp, stagger, viewportOnce } from "@/lib/animations";
import styles from "./WhyChooseUs.module.css";

const icons = {
  users: Users,
  dumbbell: Dumbbell,
  target: Target,
  trophy: Trophy,
} as const;

export default function WhyChooseUs() {
  return (
    <section className={styles.sec} id="why">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="Why FORGE"
          title="Not another membership you will ghost."
          body="Four things we refuse to compromise. Everything else is noise."
        />
        <motion.ul
          className={styles.grid}
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {values.map((v) => {
            const Icon = icons[v.icon as keyof typeof icons];
            return (
              <motion.li key={v.title} className={styles.card} variants={fadeUp}>
                <span className={styles.icon}>
                  <Icon size={22} />
                </span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
