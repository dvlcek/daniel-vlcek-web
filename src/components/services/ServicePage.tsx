import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/site/MarketingLink";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import patternStyles from "@/components/pages/IntelligentSystemsPattern.module.css";
import { FinalCTA } from "@/components/sections/contact/FinalCTA";
import faqStyles from "@/components/sections/faq/HomeFAQ.module.css";
import { getPublishedProject } from "@/content/projects";
import { getService, type Service, type ServiceSlug } from "@/content/services";
import styles from "./ServicePage.module.css";

export function ServiceContactLink() {
  return (
    <Link href="/contact" data-contact-source="services" className={`button-primary button-size button-text ${styles.primary}`}>
      <span>Book a strategy call</span>
      <ArrowRight size={17} aria-hidden="true" className="button-arrow shrink-0" />
    </Link>
  );
}

/** Page frame. Each service composes its own sections inside it. */
export function ServiceShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        {children}
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export function ServiceHero({ service, title, lead, art, layout = "split" }: {
  service: Service; title: ReactNode; lead: string; art: ReactNode; layout?: "split" | "stacked";
}) {
  return (
    <section aria-labelledby="service-title" className={`${styles.hero} ${styles.dark} ${patternStyles.surfaceDark}`}>
      <IntelligentSystemsPattern placement="services" tone="dark" />
      <Container className={styles.container}>
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumbs}>
            <li><Link href="/services">Services</Link></li>
            <li aria-current="page">{service.name}</li>
          </ol>
        </nav>
        <div className={styles[layout]}>
          <div className={styles.heroCopy}>
            <h1 id="service-title">{title}</h1>
            <div>
              <p className={styles.lead}>{lead}</p>
              <ServiceContactLink />
              <p className={styles.note}>Free 30-minute call. No obligation.</p>
            </div>
          </div>
          <div className={styles.heroArt}>{art}</div>
        </div>
      </Container>
    </section>
  );
}

export function Section({ id, title, intro, tone = "light", pattern, children }: {
  id: string; title: ReactNode; intro?: string; tone?: "light" | "dark"; pattern?: "services" | "workflow"; children: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`${styles.anchor} ${dark ? `${styles.dark} ${patternStyles.surfaceDark}` : patternStyles.surface}`}>
      {pattern && <IntelligentSystemsPattern placement={pattern} tone={tone} />}
      <Container className={`${styles.container} ${styles.section}`}>
        <header className={styles.intro} data-marketing-reveal="intro">
          <h2 id={`${id}-heading`} className={styles.heading}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </Container>
    </section>
  );
}

export function CaseStudy({ slug, title, points }: { slug: string; title: ReactNode; points: readonly string[] }) {
  // Only a published, owner-approved client case study can appear here.
  const published = getPublishedProject(slug);
  const project = published && "editorial" in published && published.ownership === "client" ? published : undefined;
  const image = project?.media[0];
  if (!project || !image) return null;
  return (
    <section aria-labelledby="case-study-heading" className={`${styles.dark} ${patternStyles.surfaceDark}`}>
      <Container className={`${styles.container} ${styles.section} ${styles.caseStudy}`}>
        <figure data-marketing-reveal="project">
          <Image src={image.src} alt={image.alt} width={image.width} height={image.height}
            sizes="(min-width: 1280px) 660px, (min-width: 960px) 55vw, calc(100vw - 40px)" />
        </figure>
        <div>
          <p className={styles.category}><span>Client project</span> · {project.name}</p>
          <h2 id="case-study-heading" className={styles.subheading}>{title}</h2>
          <ul className={styles.points} role="list">{points.map(point => <li key={point}>{point}</li>)}</ul>
          <Link href={`/work/${project.slug}`} className={styles.textLink}>
            Read the {project.name} case study<ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

/** Delivery steps that run on into what happens after launch. */
export function Partnership({ service, title, after, layout }: {
  service: Service; title: ReactNode; layout: "line" | "column";
  after: { title: string; text: string; items: readonly { title: string; description: string }[] };
}) {
  return (
    <Section id="process" title={title} pattern="workflow">
      <div className={styles[layout]}>
        <ol className={styles.steps} role="list">
          {service.process.map(step => (
            <li key={step.title} data-marketing-reveal="step"><h3>{step.title}</h3><p>{step.description}</p></li>
          ))}
        </ol>
        <div className={styles.after} data-marketing-reveal="detail">
          <div>
            <h3 className={styles.subheading}>{after.title}</h3>
            <p>{after.text}</p>
          </div>
          <dl>
            {after.items.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>)}
          </dl>
        </div>
      </div>
    </Section>
  );
}

export function Engagement({ service, title, tone = "dark" }: { service: Service; title: ReactNode; tone?: "light" | "dark" }) {
  return (
    <section aria-labelledby="cooperation-heading" className={tone === "dark" ? `${styles.dark} ${patternStyles.surfaceDark}` : patternStyles.surface}>
      <IntelligentSystemsPattern placement="services" tone={tone} />
      <Container className={`${styles.container} ${styles.section} ${styles.engagement}`}>
        <div data-marketing-reveal="intro">
          <h2 id="cooperation-heading" className={styles.heading}>{title}</h2>
          <p className={styles.price}>{service.startingPrice}</p>
          <p className={styles.note}>Excludes VAT where applicable. We agree the deliverables, price, timing and responsibilities before work starts. Ongoing work has its own agreement.</p>
        </div>
        <div>
          <dl className={styles.options}>
            {service.engagements.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>)}
          </dl>
          <p className={styles.note}>{service.boundary}</p>
        </div>
      </Container>
    </section>
  );
}

export function QuestionsAndNext({ service, related }: { service: Service; related: readonly { slug: ServiceSlug; reason: string }[] }) {
  return (
    <section aria-labelledby="faq-heading" className={`${faqStyles.section} ${patternStyles.surface}`}>
      <IntelligentSystemsPattern placement="faqLeft" />
      <IntelligentSystemsPattern placement="faqRight" />
      <Container className={faqStyles.container}>
        <div className={faqStyles.layout}>
          <h2 id="faq-heading" className={`section-heading ${faqStyles.heading}`}>Good questions to ask first</h2>
          <div className={faqStyles.accordion}>
            {service.faqs.map(({ question, answer }) => (
              <details key={question} name="service-faq" className={faqStyles.item}>
                <summary className={faqStyles.summary}>
                  <span className={faqStyles.question}>{question}</span>
                  <span className={faqStyles.icon} aria-hidden="true" />
                </summary>
                <div className={faqStyles.answer}><p>{answer}</p></div>
              </details>
            ))}
          </div>
          <nav aria-label="Other services" className={styles.related}>
            {related.map(({ slug, reason }) => (
              <Link key={slug} href={`/services/${slug}`}>
                <span>{reason}</span>
                <strong>{getService(slug).name}<ArrowRight size={17} aria-hidden="true" /></strong>
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </section>
  );
}
