"use client";

import { motion } from "motion/react";
import { fadeUp, viewportOnce } from "@/lib/animations";
import styles from "./SectionHeading.module.css";

type Props = {
  index?: string;
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  body,
  align = "left",
}: Props) {
  return (
    <motion.header
      className={`${styles.head} ${align === "center" ? styles.center : ""}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      <div className={styles.meta}>
        {index ? <span className={styles.index}>{index}</span> : null}
        <span className={styles.eyebrow}>{eyebrow}</span>
      </div>
      <h2 className={styles.title}>{title}</h2>
      {body ? <p className={styles.body}>{body}</p> : null}
    </motion.header>
  );
}
