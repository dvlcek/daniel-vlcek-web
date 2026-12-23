import Image from "next/image";
import { ClipboardCheck, MessageCircle, Wrench } from "lucide-react";
import Link from "@/components/site/MarketingLink";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { about } from "@/content/about";
import { getPublishedProject } from "@/content/projects";
import { getService } from "@/content/services";
import { siteConfig } from "@/lib/site";
import { DanielPortrait } from "./DanielPortrait";
import styles from "./AboutPage.module.css";

const collaborationIcons = [MessageCircle, ClipboardCheck, Wrench] as const;

function ContactLink() {
  return (
    <Link href="/contact#booking" data-contact-source="about" className={`button-primary button-size button-text ${styles.primary}`}>
      Book a strategy call
    </Link>
  );
}

export function AboutPage() {
  const project = getPublishedProject("mini-sklady");
  const projectImage = project?.media[0];

  return (
    <>
      <Header showBookingArrow={false} />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <section aria-labelledby="about-title" className={`${styles.section} ${styles.hero} ${styles.dark}`}>
          <Container className={styles.shell}>
            <nav aria-label="Breadcrumb">
              <ol className={`small-copy ${styles.breadcrumbs}`} role="list">
                <li><Link href="/">Home</Link></li>
                <li aria-current="page"><span aria-hidden="true">/</span> About</li>
              </ol>
            </nav>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={`eyebrow ${styles.accent}`}>{siteConfig.role}</p>
                <h1 id="about-title" className={`display-heading ${styles.title}`}>I’m Daniel VLKO.</h1>
                <p className={`section-copy ${styles.muted}`}>{about.introduction}</p>
                <div className={styles.actions}>
                  <ContactLink />
                  <Link href="/work" className={styles.textLink}>See my work</Link>
                </div>
              </div>
              <div className={styles.heroPortrait}><DanielPortrait priority showName={false} /></div>
            </div>
          </Container>
        </section>

        <section id="my-story" aria-labelledby="story-heading" className={`${styles.section} ${styles.dark} ${styles.story}`}>
          <Container className={`${styles.shell} ${styles.split}`}>
            <h2 id="story-heading" className={`section-heading ${styles.heading}`}>My background</h2>
            <div className={`section-copy ${styles.muted} ${styles.paragraphs}`}>
              {about.story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </Container>
        </section>

        <section aria-labelledby="approach-heading" className={styles.section}>
          <Container className={styles.shell}>
            <div className={styles.split}>
              <h2 id="approach-heading" className={`section-heading ${styles.heading}`}>How I turn business priorities into working systems</h2>
              <div className={`section-copy ${styles.muted} ${styles.paragraphs}`}>
                {about.perspective.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </div>
            <ul className={styles.principles} role="list" aria-label="What to expect when we work together">
              {about.collaboration.map((item, index) => {
                const Icon = collaborationIcons[index];
                return (
                  <li key={item.title}>
                    <Icon aria-hidden="true" size={23} strokeWidth={1.6} />
                    <h3 className="card-title card-title--small">{item.title}</h3>
                    <p className={`body-copy ${styles.muted}`}>{item.text}</p>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>

        {project && projectImage && (
          <section aria-labelledby="about-work-heading" className={`${styles.section} ${styles.dark}`}>
            <Container className={`${styles.shell} ${styles.split} ${styles.proof}`}>
              <div>
                <p className={`eyebrow ${styles.accent}`}>Mini Sklady</p>
                <h2 id="about-work-heading" className={`section-heading ${styles.heading}`}>The work continued after launch.</h2>
                <p className={`section-copy ${styles.muted}`}>
                  The project grew from a website brief into a custom platform for online reservations, recurring billing, invoicing and digital access.
                  I continue to look after its hosting, maintenance and improvements.
                </p>
                <Link href={`/work/${project.slug}`} className={styles.textLink}>Read the Mini Sklady case study</Link>
              </div>
              <figure className={styles.proofVisual}>
                <Image
                  src={projectImage.src}
                  alt={projectImage.alt}
                  width={projectImage.width}
                  height={projectImage.height}
                  sizes="(min-width: 1280px) 600px, (min-width: 900px) 50vw, calc(100vw - 40px)"
                />
              </figure>
            </Container>
          </section>
        )}

        <section aria-labelledby="services-heading" className={styles.section}>
          <Container className={`${styles.shell} ${styles.split}`}>
            <h2 id="services-heading" className={`section-heading ${styles.heading}`}>What I can help you with.</h2>
            <ul className={styles.services} role="list">
              {about.services.map(({ slug, text }) => ({ ...getService(slug), text })).map(service => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={styles.service}>
                    <h3 className="card-title card-title--small">{service.name}</h3>
                    <p className={`body-copy ${styles.muted}`}>{service.text}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section aria-labelledby="about-contact-heading" className={`${styles.section} ${styles.dark}`}>
          <Container className={styles.contact}>
            <h2 id="about-contact-heading" className={`section-heading ${styles.heading}`}>Tell me where work gets stuck.</h2>
            <p className={`section-copy ${styles.muted}`}>
              Bring one thing your team wishes worked better. We’ll talk it through in a free 30-minute strategy call.
            </p>
            <ContactLink />
          </Container>
        </section>
      </main>
      <Footer showBookingArrow={false} />
    </>
  );
}
