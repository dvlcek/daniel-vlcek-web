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
          See how <span>different enquiries</span> reach the right team, get a follow-up draft and update reporting.
        </p>
        <SystemDiagram />
      </Container>
    </section>
  );
}
