"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "motion/react";
import styles from "./drawings.module.css";

/* Plays a drawing's single motion the first time it is seen. */
export function DrawOnEnter({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div ref={ref} className={`${styles.stage} ${styles[tone]}`} data-entered={entered || undefined}>
      {children}
    </div>
  );
}
