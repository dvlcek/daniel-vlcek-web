import Link from "@/components/site/MarketingLink";
import { Container } from "@/components/ui/Container";
import { ServiceShowcase } from "./ServiceShowcase";
import styles from "./WhatIBuild.module.css";

export function WhatIBuild() {
  return (
    <section id="services" aria-labelledby="services-heading" className={styles.section}>
      <Container className={styles.container}>
        <header className={styles.intro} data-marketing-reveal="intro">
          <h2 id="services-heading" className={styles.heading}>
            Digital systems. <span>Real business impact.</span>
          </h2>
          <p className={styles.introCopy}>
            Websites that bring in enquiries. Software and automation that make the work easier to deliver.
          </p>
        </header>
        <ServiceShowcase />
        <div className={styles.footer}>
          <Link href="/services" className={styles.link}>Explore all services</Link>
          <Link href="/contact" data-contact-source="services" className={styles.link}>
            Discuss your project
          </Link>
        </div>
      </Container>
    </section>
  );
}
