import Link from "@/components/site/MarketingLink";
import { DanielPortrait } from "@/components/about/DanielPortrait";
import { MarketingReveal } from "@/components/site/MarketingReveal";
import { Container } from "@/components/ui/Container";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import patternStyles from "@/components/pages/IntelligentSystemsPattern.module.css";
import styles from "./About.module.css";

export function WhyWorkWithDaniel() {
  return (
    <section id="about" aria-labelledby="about-heading" className={`${styles.section} ${patternStyles.surfaceDark}`}>
      <IntelligentSystemsPattern placement="workflow" tone="dark" fade="out" />
      <IntelligentSystemsPattern placement="faqLeft" tone="dark" fade="in" />
      <IntelligentSystemsPattern placement="faqRight" tone="dark" fade="in" />
      <MarketingReveal />
      <Container className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.content}>
            <header data-marketing-reveal="intro">
              <h2 id="about-heading" className={`section-heading ${styles.heading}`}>I care about what happens after launch.</h2>
            </header>
            <div className={styles.copy}>
              <p>I’m Daniel. I work directly with business owners to improve how their company runs, using custom software, automation and websites.</p>
              <p>I take responsibility for the whole project, from understanding your business and planning the solution to building it and connecting it to your tools.</p>
              <p>Once the system is live, maintenance, support and improvements can continue as your business grows.</p>
            </div>
            <Link href="/about" className={styles.aboutLink}>More about me</Link>
          </div>
          <div className={styles.portrait}><DanielPortrait overlayCaption /></div>
        </div>
      </Container>
    </section>
  );
}
