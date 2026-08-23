"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { specializations, trainers } from "@/lib/data";
import styles from "./TrainersPreview.module.css";

export default function TrainersPreview({ showAll = false }: { showAll?: boolean }) {
  const [filter, setFilter] = useState<(typeof specializations)[number]>("All");
  const list = useMemo(
    () => (filter === "All" ? trainers : trainers.filter((t) => t.specialization === filter)),
    [filter],
  );

  return (
    <section className={styles.sec} id="trainers">
      <div className="container">
        <SectionHeading
          index="03"
          eyebrow="The floor staff"
          title="Coaches who still lift."
          body="Four specialists. No interns running your session. Filter by the work you came for."
        />
        <div className={styles.tabs} role="tablist" aria-label="Filter trainers">
          {specializations.map((s) => (
            <button
              key={s}
              role="tab"
              aria-selected={filter === s}
              className={filter === s ? styles.on : ""}
              onClick={() => setFilter(s)}
            >
              {s}
            </button>
          ))}
        </div>
        <div className={styles.grid}>
          <AnimatePresence mode="popLayout">
            {list.map((t) => (
              <motion.article
                layout
                key={t.slug}
                className={styles.card}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className={styles.photo}>
                  <Image src={t.image} alt={`${t.name}, ${t.role} at FORGE`} fill sizes="320px" />
                  <div className={styles.reveal}>
                    <p>{t.bio}</p>
                    <Link href="/programs#classes">View schedule</Link>
                  </div>
                </div>
                <div className={styles.meta}>
                  <h3>{t.name}</h3>
                  <p>{t.role}</p>
                  <div className={styles.certs}>
                    <span>{t.years} yrs</span>
                    {t.certs.map((c) => (
                      <span key={c}>{c}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
        {!showAll ? (
          <div className={styles.more}>
            <MagneticButton href="/about#trainers" variant="ghost">
              All coaches
            </MagneticButton>
          </div>
        ) : null}
      </div>
    </section>
  );
}
