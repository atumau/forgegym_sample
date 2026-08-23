"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "motion/react";
import styles from "./MagneticButton.module.css";

type Props = {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "dark";
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
};

export default function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  type = "button",
  disabled,
  className,
  external,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.3 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.35);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const cls = `${styles.btn} ${styles[variant]} ${className ?? ""}`;

  const inner = (
    <motion.span className={styles.inner} style={{ x: sx, y: sy }}>
      {children}
    </motion.span>
  );

  return (
    <div ref={ref} className={styles.wrap} onMouseMove={onMove} onMouseLeave={onLeave}>
      {href ? (
        external ? (
          <a
            className={cls}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
          >
            {inner}
          </a>
        ) : (
          <Link className={cls} href={href} aria-label={ariaLabel}>
            {inner}
          </Link>
        )
      ) : (
        <button
          className={cls}
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
        >
          {inner}
        </button>
      )}
    </div>
  );
}
