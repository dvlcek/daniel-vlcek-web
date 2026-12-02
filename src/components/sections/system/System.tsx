import { MarketingReveal } from "@/components/site/MarketingReveal";
import { Container } from "@/components/ui/Container";
import { SystemDiagram } from "./SystemDiagram";
import styles from "./System.module.css";

export function System() {
  return (
    <section id="system" aria-label="Connected systems" className={styles.section}>
      <MarketingReveal />
      <Container className={styles.container}>
        <p className={styles.intro} data-marketing-reveal="intro">
          See how a <span>website enquiry</span> reaches the right team, triggers a follow-up draft and updates reporting.
        </p>
        <div className={styles.display}>
          <SystemDiagram />
        </div>
      </Container>
    </section>
  );
}
