"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { results } from "@/lib/data";
import styles from "./Results.module.css";

function Compare({ before, after, name }: { before: string; after: string; name: string }) {
  const [pos, setPos] = useState(52);
  const ref = useRef<HTMLDivElement>(null);

  const setFromClientX = (x: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const next = ((x - r.left) / r.width) * 100;
    setPos(Math.min(96, Math.max(4, next)));
  };

  return (
    <div
      ref={ref}
      className={styles.compare}
      onPointerDown={(e) => {
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (e.buttons) setFromClientX(e.clientX);
      }}
    >
      <Image src={after} alt={`${name} after training at FORGE`} fill sizes="560px" />
      <div className={styles.before} style={{ width: `${pos}%` }}>
        <Image src={before} alt={`${name} before training at FORGE`} fill sizes="560px" />
      </div>
      <div className={styles.handle} style={{ left: `${pos}%` }}>
        <span />
      </div>
      <input
        className={styles.range}
        type="range"
        min={4}
        max={96}
        value={pos}
        aria-label={`Compare before and after for ${name}`}
        onChange={(e) => setPos(Number(e.target.value))}
      />
    </div>
  );
}

export default function Results() {
  return (
    <section className={styles.sec} id="results">
      <div className="container">
        <SectionHeading
          index="06"
          eyebrow="Receipts"
          title="Before. After. No filters."
          body="Drag the split. These are members who trained here, ate like adults, and let us measure it."
        />
        <div className={styles.grid}>
          {results.map((r) => (
            <article key={r.id} className={styles.card}>
              <Compare before={r.before} after={r.after} name={r.name} />
              <div className={styles.meta}>
                <h3>{r.name}</h3>
                <p>{r.span}</p>
                <p className={styles.metric}>{r.metric}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
