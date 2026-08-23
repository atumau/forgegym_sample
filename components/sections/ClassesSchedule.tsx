"use client";

import { useMemo, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { classTypes, days, gymClasses } from "@/lib/data";
import styles from "./ClassesSchedule.module.css";

export default function ClassesSchedule({ preview = false }: { preview?: boolean }) {
  const todayIdx = Math.min(Math.max(new Date().getDay() - 1, 0), 5);
  const [day, setDay] = useState(todayIdx);
  const [type, setType] = useState<(typeof classTypes)[number]>("All");

  const rows = useMemo(() => {
    return gymClasses.filter((c) => c.day === day && (type === "All" || c.type === type));
  }, [day, type]);

  return (
    <section className={styles.sec} id="classes">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="The timetable"
          title="Show up. We will meet you there."
          body="Monday to Saturday. Sundays the floor is dark — recover like you mean it."
        />
        <div className={styles.filters}>
          <div className={styles.days} role="tablist" aria-label="Day of week">
            {days.map((d, i) => (
              <button
                key={d}
                role="tab"
                aria-selected={day === i}
                className={day === i ? styles.on : ""}
                onClick={() => setDay(i)}
              >
                {d.slice(0, 3)}
              </button>
            ))}
          </div>
          <label className={styles.select}>
            <span className="sr-only">Filter by class type</span>
            <select value={type} onChange={(e) => setType(e.target.value as typeof type)}>
              {classTypes.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </div>
        <div className={styles.table} role="table" aria-label={`${days[day]} classes`}>
          <div className={styles.thead} role="row">
            <span>Class</span>
            <span>Time</span>
            <span>Coach</span>
            <span>Length</span>
            <span>Level</span>
          </div>
          {rows.length === 0 ? (
            <p className={styles.empty}>Nothing in that filter. Try another type.</p>
          ) : (
            rows.map((c) => (
              <div key={c.id} className={styles.row} role="row">
                <span>
                  <strong>{c.name}</strong>
                  <em>{c.type}</em>
                </span>
                <span>
                  {c.start}–{c.end}
                </span>
                <span>{c.trainer}</span>
                <span>{c.duration}</span>
                <span>{c.level}</span>
              </div>
            ))
          )}
        </div>
        {preview ? (
          <div className={styles.more}>
            <MagneticButton href="/programs#classes" variant="ghost">
              Full timetable
            </MagneticButton>
          </div>
        ) : null}
      </div>
    </section>
  );
}
