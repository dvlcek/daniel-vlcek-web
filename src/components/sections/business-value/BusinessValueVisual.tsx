"use client";

import { useRef, type ReactNode } from "react";
import { useInView } from "motion/react";
import styles from "./BusinessValue.module.css";

export function BusinessValueVisual({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const entered = useInView(ref, { once: true, amount: 0.35 });

  return (
    <div ref={ref} className={styles.artwork} data-entered={entered || undefined}>
      {children}
    </div>
  );
}
