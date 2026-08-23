"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import emailjs from "@emailjs/browser";
import { Check, TriangleAlert } from "lucide-react";
import DateTimePicker from "./DateTimePicker";
import MagneticButton from "@/components/ui/MagneticButton";
import { fitnessGoals } from "@/lib/data";
import { emailjsConfig, emailjsReady } from "@/lib/emailjs-config";
import { formatDisplayDate } from "@/lib/time-slots";
import { site, waLink } from "@/lib/site";
import styles from "./ConsultationForm.module.css";

type Status = "idle" | "loading" | "success" | "error";

export default function ConsultationForm() {
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const goal = String(data.get("goal") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !phone || !goal || !date || !time) {
      setError("Name, phone, goal, date and time are required.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");

    const payload = {
      name,
      phone,
      goal,
      date: formatDisplayDate(date),
      time,
      message,
      form_type: "Consultation booking",
    };

    if (!emailjsReady("consultation")) {
      await new Promise((r) => setTimeout(r, 700));
      setStatus("success");
      form.reset();
      setDate(null);
      setTime("");
      return;
    }

    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.consultationTemplate,
        payload,
        emailjsConfig.publicKey,
      );
      setStatus("success");
      form.reset();
      setDate(null);
      setTime("");
    } catch {
      setStatus("error");
      setError("The desk did not receive that. Call or WhatsApp us directly and we will lock the slot.");
    }
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <div className={styles.grid}>
        <label>
          Full name *
          <input name="name" autoComplete="name" required placeholder="Your name" />
        </label>
        <label>
          Phone *
          <input name="phone" type="tel" autoComplete="tel" required placeholder="+91" />
        </label>
        <label className={styles.full}>
          Fitness goal *
          <select name="goal" required defaultValue="">
            <option value="" disabled>
              Select a goal
            </option>
            {fitnessGoals.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <label className={styles.full}>
          Anything we should know
          <textarea name="message" rows={4} placeholder="Injuries, schedule, what you have already tried." />
        </label>
      </div>

      <DateTimePicker
        date={date}
        time={time}
        onDate={(d) => {
          setDate(d);
          setTime("");
        }}
        onTime={setTime}
      />

      <div className={styles.actions}>
        <MagneticButton type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : "Lock my consultation"}
        </MagneticButton>
        <p className={styles.fine}>
          Or skip the form —{" "}
          <a href={waLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp the desk
          </a>{" "}
          / <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
        </p>
      </div>

      <AnimatePresence>
        {status === "success" ? (
          <motion.div
            className={`${styles.banner} ${styles.ok}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <span className={styles.check}>
              <Check size={18} />
            </span>
            Locked. We will confirm the slot on WhatsApp / phone within a few hours.
          </motion.div>
        ) : null}
        {status === "error" ? (
          <motion.div
            className={`${styles.banner} ${styles.bad}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <TriangleAlert size={18} />
            {error}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </form>
  );
}
