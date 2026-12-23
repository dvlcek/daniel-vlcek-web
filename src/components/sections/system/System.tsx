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
          Watch one <span>website enquiry</span> go from form to follow-up.
        </p>
        <div className={styles.display}>
          <SystemDiagram />
        </div>
      </Container>
    </section>
  );
}
