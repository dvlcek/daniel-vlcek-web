import styles from "./IntelligentSystemsPattern.module.css";

/*
 * The ink is fixed to the viewport and revealed only through its section, so the
 * same placement drawn in a light section and a neighbouring dark one (tone="dark")
 * reads as one continuous pattern whose colour flips at the boundary. A dark
 * section between two different placements crossfades them: "out" fades the one
 * continuing from above, "in" brings in the one continuing below.
 */
export function IntelligentSystemsPattern({
  placement,
  tone = "light",
  fade,
}: {
  placement: "services" | "workflow" | "faqLeft" | "faqRight";
  tone?: "light" | "dark";
  fade?: "in" | "out";
}) {
  const className = [
    styles.clip,
    tone === "dark" && styles.onDark,
    fade === "in" && styles.fadeIn,
    fade === "out" && styles.fadeOut,
  ].filter(Boolean).join(" ");

  return (
    <div aria-hidden="true" className={className}>
      <svg
        focusable="false"
        className={`${styles.pattern} ${styles[placement]}`}
        viewBox="0 0 400 920"
      >
        <g className={styles.routes} fill="none" stroke="currentColor">
          <path d="M0 38H112L183 109H351" />
          <path d="M0 135H66L136 205V396L0 532" />
          <path d="M136 261L196 321H270L330 381H386" />
          <path d="M136 396H192L246 450V567L178 635V756L244 822H325" />
          <path d="M0 561L78 639H118L178 699" />
          <path d="M0 751H73L130 808V863L187 920" />
          <path d="M54 478H106L158 530H204" />
        </g>
        {/* Nodes sit only where one route branches from another. */}
        <g className={styles.nodes} fill="currentColor">
          <circle cx="136" cy="396" r="2.6" />
          <circle cx="54" cy="478" r="2.6" />
        </g>
        <g className={styles.accentNodes}>
          <circle cx="136" cy="261" r="3" />
          <circle cx="178" cy="699" r="3" />
        </g>
      </svg>
    </div>
  );
}
