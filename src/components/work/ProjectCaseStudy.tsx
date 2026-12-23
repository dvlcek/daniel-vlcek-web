import Image from "next/image";
import Link from "@/components/site/MarketingLink";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import type { Project, ProjectMedia, PublicCaseStudy } from "@/content/projects";
import { CaseStudyWorkflow } from "./CaseStudyWorkflow";
import { CaseStudyPage } from "./CaseStudyPage";
import { EfficiencyCalculator } from "./EfficiencyCalculator";
import styles from "./Portfolio.module.css";

function ProductFigure({ media, priority = false }: { media: ProjectMedia; priority?: boolean }) {
  return (
    <figure className={styles.media}>
      <Image src={media.src} alt={media.alt} width={media.width} height={media.height}
        sizes="(min-width: 1480px) 1352px, (min-width: 1280px) calc(100vw - 128px), (min-width: 1024px) calc(100vw - 96px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
        preload={priority} className={styles.image} />
      <figcaption className={`small-copy ${styles.caption}`}>
        <span>{media.caption}</span>
        <a href={media.src} target="_blank" rel="noopener noreferrer" className={styles.textLink}>
          View full-size image<span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}

export function ProjectCaseStudy({ project }: { project: PublicCaseStudy }) {
  if ("editorial" in project) {
    return (
      <CaseStudyPage project={project}
        afterChange={project.slug === "intelligent-business-platform" ? <EfficiencyCalculator /> : undefined} />
    );
  }
  const [hero, ...showcase] = project.media;
  return (
    <>
      <Header showBookingArrow={false} />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <article aria-labelledby="project-title">
        <section aria-labelledby="project-title" className={`${styles.hero} ${styles.section}`}>
          <Container>
            <nav aria-label="Breadcrumb">
              <ol className={`small-copy ${styles.breadcrumbs}`} role="list">
                <li><Link href="/">Home</Link></li>
                <li><span aria-hidden="true">/</span><Link href="/work">Work</Link></li>
                <li aria-current="page"><span aria-hidden="true">/</span>{project.name}</li>
              </ol>
            </nav>
            <p className={`eyebrow ${styles.accent}`}>{project.classification}{project.status === "draft" ? " / Draft for review" : ""}</p>
            <h1 id="project-title" className={`display-heading ${styles.heroTitle}`}>{project.name}</h1>
            <div className={`intro-gap ${styles.intro}`}>
              <p className="card-title">{project.headline}</p>
              <p className={`section-copy ${styles.heroCopy}`}>{project.summary}</p>
            </div>
            {hero && <ProductFigure media={hero} priority />}
            <ProjectFacts facts={[
              ["Project type", project.classification],
              ["Development role", project.role ?? "Wording awaiting owner approval"],
              ["Focus", project.focus],
            ]} />
          </Container>
        </section>
        <LegacyCaseStudy project={project} showcase={showcase} />
        </article>
      </main>
      <Footer showBookingArrow={false} />
    </>
  );
}

function ProjectFacts({ facts }: { facts: (string | null)[][] }) {
  return (
    <dl className={styles.meta}>
      {facts.map(([label, value]) => value && <div key={label}><dt className={`eyebrow ${styles.onDark}`}>{label}</dt><dd className="body-copy">{value}</dd></div>)}
    </dl>
  );
}

function LegacyCaseStudy({ project, showcase }: { project: Project; showcase: ProjectMedia[] }) {
  return (
    <>
        <section aria-labelledby="overview-heading" className={styles.section}>
          <Container className={styles.split}>
            <div><p className={`eyebrow ${styles.accent}`}>01 / Project overview</p><h2 id="overview-heading" className="section-heading intro-gap">{project.headings.overview}</h2></div>
            <p className={`section-copy ${styles.muted}`}>{project.description}</p>
          </Container>
        </section>
        <section aria-labelledby="challenge-heading" className={`${styles.section} ${styles.continuation}`}>
          <Container className={styles.split}>
            <div><p className={`eyebrow ${styles.accent}`}>02 / Business challenge</p><h2 id="challenge-heading" className="section-heading intro-gap">{project.headings.challenge}</h2></div>
            <p className={`section-copy ${styles.muted}`}>{project.challenge}</p>
          </Container>
        </section>

        <section aria-labelledby="solution-heading" className={`${styles.section} ${styles.dark}`}>
          <Container>
            <p className={`eyebrow ${styles.accent}`}>03 / The solution</p>
            <div className={`intro-gap ${styles.split}`}><h2 id="solution-heading" className="section-heading">{project.headings.solution}</h2><p className={`section-copy ${styles.muted}`}>{project.solution}</p></div>
            <dl className={styles.rows}>{project.capabilities.map(item => <div key={item.title} className={styles.row}><dt className="card-title card-title--small">{item.title}</dt><dd className={`body-copy ${styles.muted}`}>{item.description}</dd></div>)}</dl>
          </Container>
        </section>

        {showcase.length > 0 && <section aria-labelledby="showcase-heading" className={styles.section}>
          <Container>
            <p className={`eyebrow ${styles.accent}`}>04 / Product showcase</p><h2 id="showcase-heading" className="section-heading intro-gap">{project.headings.showcase}</h2>
            <p className={`section-copy intro-gap ${styles.muted}`}>{project.showcaseIntro}</p>
            {showcase.map(media => <ProductFigure key={media.src} media={media} />)}
          </Container>
        </section>}

        <section aria-labelledby="implementation-heading" className={`${styles.section} ${styles.dark}`}>
          <Container>
            <p className={`eyebrow ${styles.accent}`}>05 / Technical implementation</p><h2 id="implementation-heading" className="section-heading intro-gap">{project.headings.implementation}</h2>
            <ul aria-label="Technologies used" className={`body-copy ${styles.tech}`}>{project.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
            <dl className={styles.rows}>{project.decisions.map(item => <div key={item.title} className={styles.row}><dt className="card-title card-title--small">{item.title}</dt><dd className={`body-copy ${styles.muted}`}>{item.description}</dd></div>)}</dl>
          </Container>
        </section>

        <section aria-labelledby="workflow-heading" className={styles.section}>
          <Container>
            <p className={`eyebrow ${styles.accent}`}>06 / Connected workflow</p><h2 id="workflow-heading" className="section-heading intro-gap">{project.headings.workflow}</h2>
            <CaseStudyWorkflow slug={project.slug} label="Connected workflow" steps={project.workflow} />
          </Container>
        </section>
        <section aria-labelledby="outcomes-heading" className={`${styles.section} ${styles.continuation}`}>
          <Container>
            <p className={`eyebrow ${styles.accent}`}>07 / Outcomes &amp; current status</p><h2 id="outcomes-heading" className="section-heading intro-gap">{project.headings.outcomes}</h2>
            <dl className={styles.rows}>{project.outcomes.map(item => <div key={item.title} className={styles.row}><dt className="card-title card-title--small">{item.title}</dt><dd className={`body-copy ${styles.muted}`}>{item.description}</dd></div>)}</dl>
            <p className={`section-copy intro-gap ${styles.muted}`}>{project.currentStatus}</p>
          </Container>
        </section>
        <section aria-labelledby="related-heading" className={`${styles.section} ${styles.dark}`}>
          <Container>
            <p className={`eyebrow ${styles.accent}`}>08 / Related services</p><h2 id="related-heading" className="section-heading intro-gap">{project.headings.related}</h2>
            <nav aria-label="Related services" className={styles.related}>{project.relatedServices.map(service => <Link key={service.href} href={service.href} className={`button-text ${styles.textLink}`}>{service.title}</Link>)}</nav>
          </Container>
        </section>
        <section aria-labelledby="project-cta-heading" className={`${styles.section} ${styles.dark} ${styles.continuation}`}>
          <Container>
            <p className={`eyebrow ${styles.accent}`}>09 / The next step</p>
            <h2 id="project-cta-heading" className="section-heading intro-gap">{project.headings.cta}</h2>
            <p className={`section-copy intro-gap ${styles.muted}`}>Tell me which processes need to work together. We will discuss the problem, the constraints and a useful starting point.</p>
            <div className="action-gap"><Link href="/contact#booking" className={`button-primary button-size button-text ${styles.primary}`}>Discuss a similar project</Link></div>
            <p className={`small-copy intro-gap ${styles.muted}`}>Free 30-minute call. No obligation.</p>
          </Container>
        </section>
    </>
  );
}
