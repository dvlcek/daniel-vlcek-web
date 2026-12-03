import { ClipboardCheck, MessageCircle, Wrench } from "lucide-react";
import Link from "@/components/site/MarketingLink";
import { DanielPortrait } from "@/components/about/DanielPortrait";
import { MarketingReveal } from "@/components/site/MarketingReveal";
import { Container } from "@/components/ui/Container";
import styles from "./About.module.css";

const principles = [
  { title: "Work directly with me", icon: MessageCircle },
  { title: "See progress as we go", icon: ClipboardCheck },
  { title: "Know who to call", icon: Wrench },
] as const;

export function WhyWorkWithDaniel() {
  return (
    <section id="about" aria-labelledby="about-heading" className={styles.section}>
      <MarketingReveal />
      <Container className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.content}>
            <header data-marketing-reveal="intro">
              <p className={`eyebrow ${styles.eyebrow}`}>About me</p>
              <h2 id="about-heading" className={`section-heading ${styles.heading}`}>I care about what happens after launch.</h2>
            </header>
            <div className={styles.copy}>
              <p>I’m Daniel, a software developer who works directly with business owners and their teams. I want to see what your people repeat every day and where your customers get stuck.</p>
              <p>We start there and build what makes their day easier. Before launch, we agree who will look after it and what support you’ll need.</p>
            </div>
            <ul className={styles.principles} role="list" aria-label="What to expect when we work together">
              {principles.map(({ title, icon: Icon }) => (
                <li key={title}>
                  <Icon aria-hidden="true" size={20} strokeWidth={1.6} />
                  <span>{title}</span>
                </li>
              ))}
            </ul>
            <Link href="/about" className={styles.aboutLink}>More about me</Link>
          </div>
          <div className={styles.portrait}><DanielPortrait /></div>
        </div>
      </Container>
    </section>
  );
}
