"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import emailjs from "@emailjs/browser";
import { Check, TriangleAlert } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import { trainerSpecs } from "@/lib/data";
import { emailjsConfig, emailjsReady } from "@/lib/emailjs-config";
import { site, waLink } from "@/lib/site";
import styles from "./TrainerRegistrationForm.module.css";

type Status = "idle" | "loading" | "success" | "error";

export default function TrainerRegistrationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [specs, setSpecs] = useState<string[]>([]);

  const toggle = (s: string) => {
    setSpecs((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const area = String(data.get("area") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const years = String(data.get("years") || "").trim();
    const certification = String(data.get("certification") || "").trim();
    const availability = String(data.get("availability") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || !area || !phone || !email || !years || specs.length === 0) {
      setError("Name, area, phone, email, years and at least one specialization are required.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setError("");

    const payload = {
      name,
      area,
      phone,
      email,
      years,
      specialization: specs.join(", "),
      certification,
      availability,
      message,
      form_type: "Trainer registration",
    };

    if (!emailjsReady("trainer")) {
      await new Promise((r) => setTimeout(r, 700));
      setStatus("success");
      form.reset();
      setSpecs([]);
      return;
    }

    try {
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.trainerTemplate,
        payload,
        emailjsConfig.publicKey,
      );
      setStatus("success");
      form.reset();
      setSpecs([]);
    } catch {
      setStatus("error");
      setError("That did not reach HR. WhatsApp us or email coaches@forge.club and we will pick it up.");
    }
  };

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <p className={styles.note}>
        This is for coaches already working in or around Mahoba / Bundelkhand who want to join
        the FORGE floor. Clients looking to train should{" "}
        <a href="/contact#consult">book a consultation</a>.
      </p>
      <div className={styles.grid}>
        <label>
          Full name *
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Area / location *
          <input name="area" required placeholder="Mahoba, Charkhari, Kulpahar…" />
        </label>
        <label>
          Phone *
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
        <label>
          Email *
          <input name="email" type="email" required autoComplete="email" />
        </label>
        <label>
          Years of experience *
          <input name="years" type="number" min={0} max={40} required />
        </label>
        <label>
          Certification
          <input name="certification" placeholder="ACE, NASM, CSCS…" />
        </label>
        <label className={styles.full}>
          Availability
          <input name="availability" placeholder="Mornings / evenings / weekends" />
        </label>
        <fieldset className={styles.full}>
          <legend>Specialization *</legend>
          <div className={styles.chips}>
            {trainerSpecs.map((s) => (
              <button
                type="button"
                key={s}
                className={specs.includes(s) ? styles.on : ""}
                aria-pressed={specs.includes(s)}
                onClick={() => toggle(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
        <label className={styles.full}>
          Cover note
          <textarea name="message" rows={5} placeholder="Who you have coached. What you want to build here." />
        </label>
      </div>
      <div className={styles.actions}>
        <MagneticButton type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : "Submit application"}
        </MagneticButton>
        <p className={styles.fine}>
          Prefer a conversation?{" "}
          <a href={waLink("Hi FORGE — I am a coach applying to join the floor.")} target="_blank" rel="noopener noreferrer">
            WhatsApp HR
          </a>{" "}
          or write {site.hrEmail}.
        </p>
      </div>
      <AnimatePresence>
        {status === "success" ? (
          <motion.div className={`${styles.banner} ${styles.ok}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className={styles.check}>
              <Check size={18} />
            </span>
            Application in. If the fit is real, we will reach out within a week.
          </motion.div>
        ) : null}
        {status === "error" ? (
          <motion.div className={`${styles.banner} ${styles.bad}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <TriangleAlert size={18} />
            {error}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </form>
  );
}
