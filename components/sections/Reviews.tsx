"use client";

import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { reviews } from "@/lib/data";
import styles from "./Reviews.module.css";

export default function Reviews() {
  const loop = [...reviews, ...reviews];
  return (
    <section className={styles.sec} id="reviews" aria-label="Member reviews">
      <div className="container">
        <SectionHeading
          index="07"
          eyebrow="The floor talks"
          title="Not testimonials. Field notes."
        />
      </div>
      <div className={styles.marquee}>
        <div className={styles.track}>
          {loop.map((r, i) => (
            <figure key={`${r.name}-${i}`} className={styles.card}>
              <div className={styles.stars} aria-label={`${r.rating} out of 5`}>
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} size={14} fill="currentColor" />
                ))}
              </div>
              <blockquote>“{r.quote}”</blockquote>
              <figcaption>
                <strong>{r.name}</strong>
                <span>{r.role}</span>
                <em>{r.result}</em>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
