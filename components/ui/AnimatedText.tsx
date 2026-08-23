"use client";

import { motion } from "motion/react";
import { easeOutExpo, reducedMotion } from "@/lib/animations";
import styles from "./AnimatedText.module.css";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  split?: "words" | "chars";
};

export default function AnimatedText({
  text,
  as = "h2",
  className,
  delay = 0,
  split = "words",
}: Props) {
  const Tag = as;
  const parts = split === "chars" ? Array.from(text) : text.split(" ");
  const reduce = typeof window !== "undefined" && reducedMotion();

  return (
    <Tag className={className} aria-label={text}>
      {parts.map((part, i) => (
        <span className={styles.mask} key={`${part}-${i}`} aria-hidden="true">
          <motion.span
            className={styles.unit}
            initial={reduce ? false : { y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.85,
              delay: delay + i * (split === "chars" ? 0.028 : 0.06),
              ease: easeOutExpo,
            }}
          >
            {part}
            {split === "words" ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
