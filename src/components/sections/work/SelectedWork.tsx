import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "@/components/site/MarketingLink";
import { Container } from "@/components/ui/Container";
import { getWorkProjectHref, homepageProjects, type EditorialProject } from "@/content/projects";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import patternStyles from "@/components/pages/IntelligentSystemsPattern.module.css";
import styles from "./SelectedWork.module.css";

/* Ownership comes first so client work and my own products are never confused. */
const categories: Record<(typeof homepageProjects)[number]["slug"], { ownership: string; detail: string }> = {
  "mini-sklady": { ownership: "Client project", detail: "Self-storage · Live platform" },
  "pokracuj-studio": { ownership: "Client project", detail: "Recording studio · Website" },
  "vlko-finance": { ownership: "My own product", detail: "Invoicing & finance · Live" },
  "vlko-business-os": { ownership: "My own system", detail: "Custom business system" },
};

/* Short card copy, condensed from each project's approved description. The full summary stays the case study meta description. */
const cardCopy: Record<(typeof homepageProjects)[number]["slug"], string> = {
  "mini-sklady": "Customers reserve a storage unit online, pay and get digital access. The owner runs it all from one platform.",
  "pokracuj-studio": "Musicians can look around the studio, compare services and send a request.",
  "vlko-finance": "Clients accept a quote online and it becomes an invoice. Expenses and the accountant’s package are part of it.",
  "vlko-business-os": "Leads, clients, projects and automations in one place, with a portal for every client. I can build one around your company.",
};

/* Approved capability titles from the published case study, shown for the lead project. */
function verifiedCapabilities(project: EditorialProject) {
  if (project.slug !== "mini-sklady" || project.ownership !== "client") return [];
  return project.editorial.parts?.items.map(item => item.title) ?? [];
}

function WorkProject({ project, category }: { project: EditorialProject; category: { ownership: string; detail: string } }) {
  const [image] = project.media;
  const caseStudyHref = getWorkProjectHref(project);
  const capabilities = caseStudyHref ? verifiedCapabilities(project) : [];
  const titleId = `work-${project.slug}-heading`;
  const linkLabel = caseStudyHref
    ? project.status === "draft" ? "View draft case study" : "Read case study"
    : "View project overview";

  return (
    <article
      id={project.slug}
      className={styles.project}
      aria-labelledby={titleId}
      data-marketing-reveal="project"
      data-pointer-light
    >
      {image && (image.approved || caseStudyHref) ? (
        <div className={styles.visual}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={project.slug === "mini-sklady" || project.slug === "vlko-business-os"
              ? "(min-width: 1280px) 665px, (min-width: 768px) 55vw, calc(100vw - 42px)"
              : "(min-width: 1280px) 473px, (min-width: 768px) 42vw, calc(100vw - 42px)"}
            className={styles.image}
          />
        </div>
      ) : null}
      <div className={styles.projectInfo}>
        <p className={styles.category}><span className={styles.ownership}>{category.ownership}</span> · {category.detail}</p>
        <h3 id={titleId} className={styles.projectTitle}>{project.name}</h3>
        <div className={styles.body}>
          <p className={styles.description}>{cardCopy[project.slug as keyof typeof cardCopy] ?? project.summary}</p>
          {capabilities.length > 0 && (
            <ul className={styles.capabilities} role="list" aria-label={`What ${project.name} handles`}>
              {capabilities.map(item => <li key={item}>{item}</li>)}
            </ul>
          )}
        </div>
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
    <section id="work" aria-labelledby="work-heading" className={`${styles.section} ${patternStyles.surfaceDark}`}>
      <IntelligentSystemsPattern placement="services" tone="dark" fade="out" />
      <IntelligentSystemsPattern placement="workflow" tone="dark" fade="in" />
      <Container className={styles.shell}>
        <header className={styles.intro} data-marketing-reveal="intro">
          <h2 id="work-heading" className={styles.heading}>Selected <span>work</span></h2>
          <p>Client projects first, then the software I build for my own business.</p>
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
