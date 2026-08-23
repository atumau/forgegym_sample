"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import AnimatedText from "@/components/ui/AnimatedText";
import MagneticButton from "@/components/ui/MagneticButton";
import { waLink } from "@/lib/site";
import styles from "./Hero.module.css";

gsap.registerPlugin(ScrollTrigger);

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.to(`.${styles.media}`, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(`.${styles.copy}`, {
        opacity: 0.15,
        y: -60,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className={styles.hero} aria-label="Hero">
      <div className={styles.media}>
        <video
          className={styles.video}
          autoPlay
          muted
          loop
          playsInline
          poster="/images/hero-poster.jpg"
        >
          <source src="/video/hero-loop.webm" type="video/webm" />
          <source src="/video/hero-loop.mp4" type="video/mp4" />
        </video>
        <div className={styles.scene} aria-hidden="true">
          <HeroScene />
        </div>
        <div className={styles.veil} />
      </div>

      <div className={styles.copy}>
        <p className={styles.kicker}>Athletic Club · Mahoba · Est. 2022</p>
        <AnimatedText
          as="h1"
          className={styles.title}
          text="FORGE YOUR LIMITS"
          delay={0.35}
        />
        <p className={styles.sub}>
          Elite coaching. Brutal honesty. A floor built for the work — not the
          feed. The last gym you will ever need.
        </p>
        <div className={styles.ctas}>
          <MagneticButton href="/contact#consult">Book Free Consultation</MagneticButton>
          <MagneticButton href="/programs" variant="ghost">
            Explore Programs
          </MagneticButton>
          <MagneticButton href={waLink()} variant="ghost" external>
            WhatsApp the desk
          </MagneticButton>
        </div>
      </div>

      <div className={styles.scroll} aria-hidden="true">
        <span>Scroll</span>
        <ChevronDown size={16} />
      </div>
    </section>
  );
}
