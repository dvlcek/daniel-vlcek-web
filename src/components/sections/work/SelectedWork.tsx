import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "@/components/site/MarketingLink";
import { Container } from "@/components/ui/Container";
import { getWorkProjectHref, homepageProjects, type EditorialProject } from "@/content/projects";
import { PlatformWorkflow } from "@/components/work/PlatformWorkflow";
import styles from "./SelectedWork.module.css";

const categories: Record<(typeof homepageProjects)[number]["slug"], string> = {
  "mini-sklady": "Self-storage · Live client project",
  "pokracuj-studio": "Recording studio · Website",
  "intelligent-business-platform": "Independent business systems demonstration",
  "ai-automation-systems": "AI systems · Internal project",
};

function WorkProject({ project, category }: { project: EditorialProject; category: string }) {
  const [image] = project.media;
  const caseStudyHref = getWorkProjectHref(project);
  const isPlatform = project.slug === "intelligent-business-platform";
  const titleId = `work-${project.slug}-heading`;
  const linkLabel = caseStudyHref
    ? project.status === "draft" ? "View draft case study" : "Read case study"
    : "View project overview";

  return (
    <article
      id={isPlatform ? "client-platform" : project.slug}
      className={styles.project}
      aria-labelledby={titleId}
      data-marketing-reveal="project"
    >
      {image && (image.approved || caseStudyHref) ? (
        <div className={styles.visual}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={project.slug === "mini-sklady" || project.slug === "ai-automation-systems"
              ? "(min-width: 1280px) 665px, (min-width: 768px) 55vw, calc(100vw - 42px)"
              : "(min-width: 1280px) 473px, (min-width: 768px) 42vw, calc(100vw - 42px)"}
            className={styles.image}
          />
        </div>
      ) : isPlatform ? (
        <div className={styles.visual}><PlatformWorkflow compact /></div>
      ) : null}
      <div className={styles.projectInfo}>
        <p className={styles.category}>{category}</p>
        <h3 id={titleId} className={styles.projectTitle}>{project.name}</h3>
        <p className={styles.description}>{project.summary}</p>
        <Link href={caseStudyHref ?? `/work#${project.slug}`} className={styles.caseLink}>
          {linkLabel}<span className="sr-only"> for {project.name}</span>
          <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-heading" className={styles.section}>
      <Container className={styles.shell}>
        <header className={styles.intro} data-marketing-reveal="intro">
          <h2 id="work-heading" className={styles.heading}>Selected <span>work</span></h2>
          <p>Websites that explain what a business does. Software that helps it run.</p>
        </header>
        <div id="case-studies" className={styles.gallery}>
          {homepageProjects.map(project => <WorkProject key={project.slug} project={project} category={categories[project.slug]} />)}
        </div>
        <div className={styles.footer}>
          <Link href="/work" className={styles.viewAll}>
            View all projects <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
