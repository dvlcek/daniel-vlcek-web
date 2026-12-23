import styles from "./PlatformWorkflow.module.css";

const stages = [
  { title: "Customer enquiries", description: "Capture new opportunities" },
  { title: "Project delivery", description: "Assign and track the work" },
  { title: "Client updates", description: "Share progress and deliverables" },
];

export function PlatformWorkflow() {
  return (
    <figure className={styles.figure}>
      <figcaption className={`eyebrow ${styles.caption}`}>From enquiry to delivery</figcaption>
      <ol className={styles.stages} aria-label="Platform workflow" role="list">
        {stages.map(({ title, description }) => (
          <li key={title} className={styles.stage}>
            <span className={styles.marker} aria-hidden="true" />
            <div>
              <strong>{title}</strong>
              <p>{description}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
