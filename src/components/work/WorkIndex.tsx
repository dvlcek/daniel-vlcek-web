import Image from "next/image";
import Link from "@/components/site/MarketingLink";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import type { PublicCaseStudy } from "@/content/projects";
import { workOverview, workServiceLinks } from "@/content/work-overview";
import { PlatformWorkflow } from "./PlatformWorkflow";
import styles from "./WorkIndex.module.css";

type WorkEntry = { project: PublicCaseStudy; href?: string };

const featureSizes = "(min-width: 1440px) 825px, (min-width: 1024px) 62vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)";
const pairedSizes = "(min-width: 1440px) 605px, (min-width: 900px) 45vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)";

function WorkProject({ project, href }: WorkEntry) {
  const overview = workOverview[project.slug];
  const layout = overview?.layout ?? "paired";
  const [media] = project.media;
  const isReview = Boolean(href) && project.status === "draft";
  const showMedia = media && (media.approved || isReview);
  const titleId = `overview-${project.slug}`;

  return (
    <article
      id={project.slug}
      tabIndex={-1}
      aria-labelledby={titleId}
      className={`${styles.project} ${styles[layout]}`}
      data-marketing-reveal="project"
    >
      <div className={styles.projectCopy}>
        <div className={styles.projectTitle}>
          <p className={`eyebrow ${styles.accent}`}>{overview?.discipline ?? project.classification}</p>
          <h2 id={titleId} className={styles.projectName}>{project.name}</h2>
          <h3 className={styles.projectHeading}>{overview?.headline ?? project.headline}</h3>
        </div>
        <div className={styles.projectDetails}>
          <p className={styles.description}>{overview?.description ?? project.description}</p>
          {layout === "platform" && <p className={styles.demonstration}>Independent business systems demonstration</p>}
          {href && (
            <Link href={href} className={`${styles.action} ${styles.projectLink}`}>
              <span>{isReview ? "View draft case study" : overview?.cta ?? "View case study"}<span className="sr-only"> for {project.name}</span></span>
            </Link>
          )}
        </div>
      </div>
      {showMedia ? (
        <figure className={styles.projectVisual}>
          <div className={styles.imageFrame}>
            <Image
              src={media.src}
              alt={media.alt}
              width={media.width}
              height={media.height}
              sizes={layout === "paired" ? pairedSizes : featureSizes}
              preload={layout === "featured"}
              className={styles.image}
            />
          </div>
          {isReview && <figcaption className={styles.figureNote}>Design concept with illustrative figures.</figcaption>}
        </figure>
      ) : layout === "platform" && (
        <div className={styles.projectVisual}><PlatformWorkflow /></div>
      )}
      {overview?.pillars && (
        <dl className={styles.pillars}>
          {overview.pillars.map(({ title, description }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

export function WorkIndex({ entries }: { entries: WorkEntry[] }) {
  return (
    <>
      <Header showBookingArrow={false} />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <section aria-labelledby="work-heading" className={styles.hero}>
          <Container className={`${styles.shell} ${styles.heroGrid}`}>
            <div className={styles.heroLead}>
              <h1 id="work-heading" className="display-heading">Selected work</h1>
            </div>
            <div className={styles.heroAside}>
              <p>I build websites, custom business systems and AI automations that help companies serve customers and simplify daily operations.</p>
              <a href="#work" className={`${styles.action} ${styles.scrollLink}`}>
                <span>View projects</span>
              </a>
            </div>
          </Container>
        </section>

        <section aria-label="Projects" id="work" className={styles.projects}>
          <Container className={`${styles.shell} ${styles.projectGrid}`}>
            {entries.map(entry => <WorkProject key={entry.project.slug} {...entry} />)}
          </Container>
        </section>

        <section aria-labelledby="work-services-heading" className={styles.services}>
          <Container className={`${styles.shell} ${styles.serviceGrid}`}>
            <div className={styles.serviceIntro} data-marketing-reveal="intro">
              <h2 id="work-services-heading" className="section-heading">Services</h2>
            </div>
            <ul className={styles.serviceList} role="list">
              {workServiceLinks.map(({ title, description, href }) => (
                <li key={href}>
                  <Link href={href} className={styles.serviceLink}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        <section aria-labelledby="work-contact-heading" className={styles.contact}>
          <Container className={`${styles.shell} ${styles.contactGrid}`}>
            <div className={styles.contactLead} data-marketing-reveal="closing">
              <h2 id="work-contact-heading" className="section-heading">Let&apos;s discuss your project.</h2>
            </div>
            <div className={styles.contactAside}>
              <p>Tell me where work gets stuck. We&apos;ll discuss what a custom solution could improve and where it makes sense to start.</p>
              <Link href="/contact#booking" className={`button-primary button-size button-text ${styles.booking}`}>
                Book a discovery call
              </Link>
              <p className={styles.contactNote}>Free 30-minute consultation. No obligation.</p>
            </div>
          </Container>
        </section>
      </main>
      <Footer showBookingArrow={false} />
    </>
  );
}
