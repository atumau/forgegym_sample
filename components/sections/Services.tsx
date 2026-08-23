"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/animations";
import { waLink } from "@/lib/site";
import styles from "./Services.module.css";

export default function Services({ compact = false }: { compact?: boolean }) {
  const list = compact ? services.slice(0, 5) : services;
  return (
    <section className={styles.sec} id="services">
      <div className="container">
        <SectionHeading
          index="02"
          eyebrow="Programs"
          title="Five ways in. One standard."
          body="Pick the door that matches the season you are in. We will not upsell you into a plan you will not keep."
        />
        <div className={styles.track}>
          {list.map((s, i) => (
            <motion.article
              key={s.slug}
              className={styles.card}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              transition={{ delay: i * 0.05 }}
            >
              <div className={styles.media}>
                <Image
                  src={s.image}
                  alt={`${s.title} at FORGE Athletic Club`}
                  fill
                  sizes="(max-width: 800px) 88vw, 420px"
                />
              </div>
              <div className={styles.body}>
                <p className={styles.eye}>{s.eyebrow}</p>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <div className={styles.row}>
                  <Link href="/programs">See the work</Link>
                  <a href={waLink(`Hi FORGE — I want to know more about ${s.title}.`)} target="_blank" rel="noopener noreferrer">
                    WhatsApp <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
