import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "@/components/site/MarketingLink";
import { Container } from "@/components/ui/Container";
import { platformHighlights } from "@/content/intelligent-business-platform";
import { miniSklady } from "@/content/mini-sklady";
import { getWorkProjectHref, intelligentBusinessPlatform, pokracujStudio, type EditorialProject } from "@/content/projects";
import styles from "./SelectedWork.module.css";

function WorkProject({ project, featured = false }: { project: EditorialProject; featured?: boolean }) {
  const [image] = project.media;
  const href = getWorkProjectHref(project);
  const isPlatform = project.slug === intelligentBusinessPlatform.slug;
  const category = project.developmentStatus === "in-development"
    ? "Independent product · In development"
    : project.classification;
  const titleId = `work-${project.slug}-heading`;
  const description = featured || isPlatform ? project.introduction : project.summary;

  return (
    <article
      id={isPlatform ? "client-platform" : project.slug}
      className={featured ? `${styles.project} ${styles.featured}` : styles.project}
      aria-labelledby={titleId}
      data-marketing-reveal="project"
    >
      {image && (
        <div className={styles.visual}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={featured
              ? "(min-width: 1280px) 656px, (min-width: 896px) 53vw, calc(100vw - 42px)"
              : "(min-width: 1280px) 565px, (min-width: 768px) 45vw, calc(100vw - 42px)"}
            className={styles.image}
          />
        </div>
      )}
      <div className={styles.projectInfo}>
        <p className={styles.category}>
          {featured ? "Live client project" : category}
        </p>
        <h3 id={titleId} className={styles.projectTitle}>{project.name}</h3>
        <p className={styles.description}>{description}</p>
        {isPlatform && (
          <dl className={styles.capabilities}>
            {platformHighlights.map(({ title, description }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        )}
        {href && (
          <Link href={href} className={styles.caseLink}>
            {project.status === "draft" ? "View draft case study" : "View case study"}
            <span className="sr-only"> for {project.name}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        )}
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className={styles.section}>
      <Container className={styles.shell}>
        <header className={styles.intro} data-marketing-reveal="intro">
          <h2 id="work-heading" className={styles.heading}>
            From first enquiry <span>to daily operations.</span>
          </h2>
        </header>
        <div id="case-studies" className={styles.gallery}>
          <WorkProject project={miniSklady} featured />
          <div className={styles.projectGrid}>
            <WorkProject project={pokracujStudio} />
            <WorkProject project={intelligentBusinessPlatform} />
          </div>
        </div>
        <div className={styles.footer}>
          <Link href="/work" className={styles.viewAll}>
            View all projects <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
