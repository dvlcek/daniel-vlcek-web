import { ArrowRight } from "lucide-react";
import styles from "./PlatformWorkflow.module.css";

const stages = [
  { title: "Customer enquiries", description: "Capture new opportunities" },
  { title: "Project delivery", description: "Assign and track the work" },
  { title: "Client updates", description: "Share progress and deliverables" },
];

export function PlatformWorkflow({ compact = false }: { compact?: boolean }) {
  return (
    <figure className={`${styles.figure} ${compact ? styles.compact : ""}`}>
      {!compact && <figcaption className={`eyebrow ${styles.caption}`}>From enquiry to delivery</figcaption>}
      <ol className={styles.stages} aria-label="Platform workflow" role="list">
        {stages.map(({ title, description }, index) => (
          <li key={title} className={styles.stage}>
            <span className={styles.marker} aria-hidden="true" />
            <div>
              <strong>{title}</strong>
              {!compact && <p>{description}</p>}
            </div>
            {compact && index < stages.length - 1 && <ArrowRight className={styles.arrow} size={16} aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </figure>
  );
}
