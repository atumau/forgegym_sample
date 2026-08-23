"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  canSelectDate,
  formatDisplayDate,
  formatISODate,
  getTimeSlots,
  isSameDay,
  isSunday,
  monthMatrix,
} from "@/lib/time-slots";
import styles from "./DateTimePicker.module.css";

const WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

type Props = {
  date: Date | null;
  time: string;
  onDate: (d: Date) => void;
  onTime: (t: string) => void;
};

export default function DateTimePicker({ date, time, onDate, onTime }: Props) {
  const now = useMemo(() => new Date(), []);
  const [cursor, setCursor] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));

  const cells = useMemo(
    () => monthMatrix(cursor.getFullYear(), cursor.getMonth()),
    [cursor],
  );
  const slots = date ? getTimeSlots(date, new Date()) : [];

  const canPrev =
    cursor.getFullYear() > now.getFullYear() ||
    (cursor.getFullYear() === now.getFullYear() && cursor.getMonth() > now.getMonth());

  const monthLabel = cursor.toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  const moveDay = (delta: number) => {
    if (!date) return;
    const next = new Date(date);
    next.setDate(next.getDate() + delta);
    if (canSelectDate(next)) onDate(next);
  };

  return (
    <div className={styles.wrap}>
      <div>
        <div className={styles.nav}>
          <p className={styles.label}>Pick a day</p>
          <div className={styles.monthNav}>
            <button
              type="button"
              aria-label="Previous month"
              disabled={!canPrev}
              onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1))}
            >
              <ChevronLeft size={18} />
            </button>
            <span>{monthLabel}</span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => setCursor(new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1))}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        <div
          className={styles.cal}
          role="grid"
          aria-label="Consultation calendar"
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              moveDay(-1);
            }
            if (e.key === "ArrowRight") {
              e.preventDefault();
              moveDay(1);
            }
            if (e.key === "ArrowUp") {
              e.preventDefault();
              moveDay(-7);
            }
            if (e.key === "ArrowDown") {
              e.preventDefault();
              moveDay(7);
            }
          }}
        >
          {WEEK.map((d) => (
            <span key={d} className={styles.wd}>
              {d}
            </span>
          ))}
          {cells.map((cell, i) => {
            if (!cell) return <span key={`e-${i}`} />;
            const sunday = isSunday(cell);
            const disabled = !canSelectDate(cell);
            const selected = date ? isSameDay(date, cell) : false;
            return (
              <button
                key={cell.toISOString()}
                type="button"
                role="gridcell"
                aria-selected={selected}
                aria-disabled={disabled}
                disabled={disabled}
                className={`${styles.day} ${sunday ? styles.sun : ""} ${selected ? styles.sel : ""}`}
                onClick={() => onDate(cell)}
              >
                {cell.getDate()}
                {sunday ? <em>Closed</em> : null}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className={styles.label}>
          {date ? `Slots · ${formatDisplayDate(date)}` : "Select a date to see slots"}
        </p>
        {date ? (
          <div className={styles.slots} role="listbox" aria-label="Available time slots">
            {slots.map((s) => (
              <button
                key={s.value}
                type="button"
                role="option"
                aria-selected={time === s.value}
                disabled={s.disabled}
                className={`${styles.slot} ${time === s.value ? styles.slotOn : ""}`}
                onClick={() => onTime(s.value)}
              >
                {s.label}
              </button>
            ))}
          </div>
        ) : (
          <p className={styles.hint}>Sundays are closed. Past hours on today are greyed out.</p>
        )}
        {date ? (
          <input type="hidden" name="date" value={formatISODate(date)} />
        ) : null}
        {time ? <input type="hidden" name="time" value={time} /> : null}
      </div>
    </div>
  );
}
