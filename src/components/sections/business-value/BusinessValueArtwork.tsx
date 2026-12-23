import { useId, type ReactNode } from "react";
import styles from "./BusinessValue.module.css";

/* One drawing style: off-white outlines, flat dark fills, orange only where work breaks. */
function Drawing({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 360 190" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

/* One customer record, cut into three pieces that no longer line up. */
export function SplitRecord() {
  const id = useId();
  const pieces = [
    { area: "M60 20H150L130 170H60Z", cuts: "M148.7 30L131.3 160", className: styles.pieceLeft },
    { area: "M150 20H235L215 170H130Z", cuts: "M148.7 30L131.3 160M233.7 30L216.3 160", className: styles.pieceMiddle },
    { area: "M235 20H300V170H215Z", cuts: "M233.7 30L216.3 160", className: styles.pieceRight },
  ];

  return (
    <Drawing>
      {pieces.map(({ area, cuts, className }, index) => (
        <g key={area} className={className}>
          <clipPath id={`${id}-${index}`}><path d={area} /></clipPath>
          <g clipPath={`url(#${id}-${index})`}>
            <rect className={styles.shape} x="70" y="30" width="220" height="130" rx="10" />
            <circle className={styles.line} cx="106" cy="62" r="14" />
            <path className={styles.line} d="M134 56H262M134 70H206" />
            <path className={styles.faint} d="M70 92H290M90 110H270M90 126H244M90 142H270" />
          </g>
          <path className={styles.accent} d={cuts} />
        </g>
      ))}
    </Drawing>
  );
}

/* The same page, copied by hand from one document to the next. */
export function RepeatedEntry() {
  const pages = [22, 107, 192, 277];

  return (
    <Drawing>
      {pages.map((x) => (
        <g key={x} transform={`translate(${x} 78)`}>
          <path className={styles.shape} d="M6 0H44L61 17V76Q61 82 55 82H6Q0 82 0 76V6Q0 0 6 0Z" />
          <path className={styles.line} d="M44 0V17H61M12 32H49" />
          <path className={styles.faint} d="M12 46H49M12 58H49M12 70H34" />
        </g>
      ))}
      {pages.slice(1).map((x) => (
        <g key={x} className={styles.accent}>
          <path className={styles.hop} pathLength="1" d={`M${x - 49} 66C${x - 41} 32 ${x + 12} 32 ${x + 21} 64`} />
          <path d={`M${x + 13} 58L${x + 21} 65L${x + 26} 56`} />
        </g>
      ))}
    </Drawing>
  );
}

/* Enquiries move along a line; one falls through the break before anyone replies. */
export function DroppedEnquiry() {
  const envelope = "M5 0H55Q60 0 60 5V37Q60 42 55 42H5Q0 42 0 37V5Q0 0 5 0ZM1.5 2.5L30 24L58.5 2.5";

  return (
    <Drawing>
      <path className={styles.line} d="M6 92H150V106M222 106V92H354" />
      <path className={styles.shape} d={envelope} transform="translate(14 49)" />
      <path className={styles.shape} d={envelope} transform="translate(82 49)" />
      <path className={styles.shape} d={envelope} transform="translate(230 49)" />
      <circle className={styles.shape} cx="326" cy="71" r="20" />
      <path className={styles.line} d="M317 71L323.5 77.5L335 65" />
      <path className={styles.fallPath} d="M152 54C172 54 186 70 188 106" />
      <g className={styles.fall}>
        <path className={`${styles.shape} ${styles.accent}`} d={envelope} transform="translate(162 118) rotate(18)" />
      </g>
    </Drawing>
  );
}
