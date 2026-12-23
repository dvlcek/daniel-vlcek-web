import type { ReactNode } from "react";

export const check = "M-8 0L-2 6L9 -6";
export const envelope = "M5 0H55Q60 0 60 5V37Q60 42 55 42H5Q0 42 0 37V5Q0 0 5 0ZM1.5 2.5L30 24L58.5 2.5";

/* Decorative: the text beside each drawing carries the meaning. */
export function Drawing({ children, viewBox = "0 0 360 190" }: { children: ReactNode; viewBox?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox={viewBox} fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}
