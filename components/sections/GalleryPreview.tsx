"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { gallery } from "@/lib/data";
import styles from "./GalleryPreview.module.css";

export default function GalleryPreview({
  limit,
  heading = true,
}: {
  limit?: number;
  heading?: boolean;
}) {
  const items = limit ? gallery.slice(0, limit) : gallery;
  const [active, setActive] = useState<number | null>(null);
  const cats = ["All", "Gym", "Training", "Events"] as const;
  const [cat, setCat] = useState<(typeof cats)[number]>("All");
  const shown = items.filter((g) => cat === "All" || g.cat === cat);

  return (
    <section className={styles.sec} id="gallery">
      <div className="container">
        {heading ? (
          <SectionHeading
            index="09"
            eyebrow="The floor"
            title="Light, iron, and the work in between."
          />
        ) : null}
        {!limit ? (
          <div className={styles.tabs}>
            {cats.map((c) => (
              <button key={c} className={cat === c ? styles.on : ""} onClick={() => setCat(c)}>
                {c}
              </button>
            ))}
          </div>
        ) : null}
        <div className={styles.masonry}>
          {shown.map((g, i) => (
            <button
              key={g.src + i}
              className={styles.tile}
              onClick={() => setActive(items.indexOf(g))}
              aria-label={`Open ${g.alt}`}
            >
              <Image src={g.src} alt={g.alt} width={800} height={1000} />
              <span>{g.cat}</span>
            </button>
          ))}
        </div>
        {limit ? (
          <div className={styles.more}>
            <MagneticButton href="/gallery" variant="ghost">
              Full gallery
            </MagneticButton>
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {active !== null ? (
          <motion.div
            className={styles.lb}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button className={styles.close} aria-label="Close lightbox" onClick={() => setActive(null)}>
              <X />
            </button>
            <motion.div
              className={styles.frame}
              initial={{ scale: 0.94 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={items[active].src}
                alt={items[active].alt}
                width={1400}
                height={900}
              />
              <p>{items[active].alt}</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
