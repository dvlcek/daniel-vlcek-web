import Image from "next/image";
import Link from "@/components/site/MarketingLink";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { DrawOnEnter } from "@/components/drawings/DrawOnEnter";
import { WorkDrawing } from "@/components/drawings/WorkDrawings";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import patternStyles from "@/components/pages/IntelligentSystemsPattern.module.css";
import { FinalCTA } from "@/components/sections/contact/FinalCTA";
import type { PublicCaseStudy } from "@/content/projects";
import { workOverview, workServiceLinks } from "@/content/work-overview";
import { PlatformDrawing } from "./PlatformDrawing";
import { PlatformWorkflow } from "./PlatformWorkflow";
import styles from "./WorkIndex.module.css";

type WorkEntry = { project: PublicCaseStudy; href?: string };

const groups = [
  { ownership: "client", id: "client-work", title: "Client work", intro: "Businesses that run on something I built. Both are live, so you can visit them." },
  { ownership: "independent", id: "own-products", title: "My own products", intro: "I run a business too. These are the tools I needed, built the way I’d build yours." },
] as const;

const featureSizes = "(min-width: 1280px) 1150px, calc(100vw - 40px)";
const pairedSizes = "(min-width: 1280px) 565px, (min-width: 900px) 45vw, calc(100vw - 40px)";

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
      {showMedia ? (
        <figure className={styles.projectVisual}>
          <div className={styles.imageFrame}>
            <Image
              src={media.src}
              alt={media.alt}
              width={media.width}
              height={media.height}
              sizes={layout === "paired" ? pairedSizes : featureSizes}
              className={styles.image}
            />
          </div>
          {isReview && <figcaption className={styles.figureNote}>Design concept with illustrative figures.</figcaption>}
        </figure>
      ) : layout === "platform" && (
        <div className={styles.projectVisual}><PlatformDrawing className={styles.platformDrawing} /></div>
      )}
      <div className={styles.projectCopy}>
        <div className={styles.projectTitle}>
          <p className={styles.category}><span>{overview?.ownership ?? project.classification}</span>{overview && ` · ${overview.discipline}`}</p>
          <h3 id={titleId} className={styles.projectName}>{project.name}</h3>
          <p className={styles.projectHeading}>{"hook" in project ? project.hook.join(" ") : project.headline}</p>
        </div>
        <div className={styles.projectDetails}>
          <p className={styles.description}>{overview?.description ?? project.description}</p>
          {href && (
            <Link href={href} className={styles.projectLink}>
              {isReview ? "View draft case study" : overview?.cta ?? "View case study"}<span className="sr-only"> for {project.name}</span>
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
      {overview?.steps && (
        <ol className={styles.steps} role="list" aria-label={`How ${project.name} works`}>
          {overview.steps.map(({ title, description }) => (
            <li key={title}><strong>{title}</strong><p>{description}</p></li>
          ))}
        </ol>
      )}
      {layout === "platform" && <div className={styles.workflow}><PlatformWorkflow /></div>}
    </article>
  );
}

export function WorkIndex({ entries }: { entries: WorkEntry[] }) {
  return (
    <>
      <Header showBookingArrow={false} />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <section aria-labelledby="work-heading" className={`${styles.hero} ${patternStyles.surfaceDark}`}>
          <IntelligentSystemsPattern placement="services" tone="dark" />
          <Container className={styles.shell}>
            <h1 id="work-heading" className={styles.heroTitle}>Don’t take my word for it. <span>Look at the work.</span></h1>
            <p className={styles.heroCopy}>Projects I built for clients, and the software I build for my own business. Each one says which it is and where it stands.</p>
            <nav aria-label="Jump to a project">
              <ul className={styles.index} role="list">
                {entries.map(({ project }) => (
                  <li key={project.slug}>
                    <Link href={`#${project.slug}`} className={styles.indexLink}>
                      <DrawOnEnter><WorkDrawing slug={project.slug} /></DrawOnEnter>
                      <span className={styles.indexName}>{project.name}</span>
                      <span className={styles.indexKind}>{workOverview[project.slug]?.ownership ?? project.classification}<ArrowDown size={16} aria-hidden="true" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </section>

        <div id="work" className={`${styles.projects} ${patternStyles.surface}`}>
          <IntelligentSystemsPattern placement="services" />
          {groups.map(({ ownership, id, title, intro }) => (
            <section key={id} id={id} aria-labelledby={`${id}-heading`} className={styles.group}>
              <Container className={styles.shell}>
                <header className={styles.groupIntro} data-marketing-reveal="intro">
                  <h2 id={`${id}-heading`} className={styles.heading}>{title}</h2>
                  <p>{intro}</p>
                </header>
                <div className={styles.projectGrid}>
                  {entries.filter(({ project }) => project.ownership === ownership).map(entry => <WorkProject key={entry.project.slug} {...entry} />)}
                </div>
              </Container>
            </section>
          ))}
        </div>

        <section aria-labelledby="work-services-heading" className={`${styles.services} ${patternStyles.surface}`}>
          <IntelligentSystemsPattern placement="workflow" />
          <Container className={`${styles.shell} ${styles.serviceGrid}`}>
            <div className={styles.serviceIntro} data-marketing-reveal="intro">
              <h2 id="work-services-heading" className={styles.heading}>What should <span>yours do?</span></h2>
            </div>
            <ul className={styles.serviceList} role="list">
              {workServiceLinks.map(({ title, description, href }) => (
                <li key={href}>
                  <Link href={href} className={styles.serviceLink}>
                    <h3>{title}<ArrowRight size={20} aria-hidden="true" /></h3>
                    <p>{description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
        <FinalCTA />
      </main>
      <Footer showBookingArrow={false} />
    </>
  );
}
