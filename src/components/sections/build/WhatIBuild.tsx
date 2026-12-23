import Link from "@/components/site/MarketingLink";
import { Container } from "@/components/ui/Container";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import patternStyles from "@/components/pages/IntelligentSystemsPattern.module.css";
import { ServiceShowcase } from "./ServiceShowcase";
import styles from "./WhatIBuild.module.css";

export function WhatIBuild() {
  return (
    <section id="services" aria-labelledby="services-heading" className={`${styles.section} ${patternStyles.surface}`}>
      <IntelligentSystemsPattern placement="services" />
      <Container className={styles.container}>
        <header className={styles.intro} data-marketing-reveal="intro">
          <h2 id="services-heading" className={styles.heading}>
            Three ways to <span>take work off your team.</span>
          </h2>
          <p className={styles.introCopy}>
            Start with what you need today. Add the rest when you’re ready.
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
