import Link from "@/components/site/MarketingLink";
import { ArrowRight } from "lucide-react";
import { MarketingReveal } from "@/components/site/MarketingReveal";
import { Container } from "@/components/ui/Container";
import { processSteps } from "./process.data";
import styles from "./Process.module.css";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className={styles.section}>
      <MarketingReveal />
      <Container className={styles.container}>
        <header className={styles.header} data-marketing-reveal="intro">
          <div>
            <h2 id="process-heading" className={`section-heading ${styles.heading}`}>
              From the first call<br />
              <span>to a system your team runs.</span>
            </h2>
          </div>
        </header>

        <ol className={styles.steps} role="list">
          {processSteps.map((step) => (
            <li key={step.title} className={styles.step} data-marketing-reveal="step">
              <div className={styles.diagram} aria-hidden="true">
                <step.icon size={34} strokeWidth={1.4} />
              </div>
              <span className={styles.marker} aria-hidden="true" />
              <div className={styles.stepBody}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className={styles.closing} data-marketing-reveal="detail">
          <div className={styles.closingCopy}>
            <h3>It starts with a conversation.</h3>
          </div>
          <Link href="/contact#booking" data-contact-source="process"
            className={`button-primary button-size button-text ${styles.cta}`}>
            Book a strategy call
            <ArrowRight size={17} strokeWidth={1.6} aria-hidden="true" className="button-arrow" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
