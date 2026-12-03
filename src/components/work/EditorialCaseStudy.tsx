import { Fragment, type ReactNode } from "react";
import Image from "next/image";
import {
  CalendarDays, ChartNoAxesCombined, Check, ClipboardCheck, CreditCard, FileText,
  KeyRound, Layers, LayoutGrid, Mail, UsersRound, Warehouse, Workflow, type LucideIcon,
} from "lucide-react";
import Link from "@/components/site/MarketingLink";
import { Container } from "@/components/ui/Container";
import { getPublishedProject, type EditorialProject } from "@/content/projects";
import { CaseStudyWorkflow } from "./CaseStudyWorkflow";
import { CaseStudyDiagram, caseStudyDiagrams } from "./CaseStudyDiagram";
import styles from "./Portfolio.module.css";

type EditorialSection = EditorialProject["editorial"]["sections"][number];

const capabilityIcons: Partial<Record<string, readonly LucideIcon[]>> = {
  "mini-sklady": [CalendarDays, CreditCard, FileText, KeyRound, LayoutGrid, Workflow],
  "ai-automation-systems": [FileText, Layers, ClipboardCheck],
  "intelligent-business-platform": [UsersRound, ClipboardCheck, LayoutGrid, Mail],
};
const storageOperations = [Warehouse, UsersRound, FileText, CreditCard, ChartNoAxesCombined, Mail];

function Details({ items, isOutcome = false, icons }: {
  items: NonNullable<EditorialSection["capabilities"]>;
  isOutcome?: boolean;
  icons?: readonly LucideIcon[];
}) {
  return (
    <dl className={`${styles.editorialDetails} ${isOutcome ? styles.outcomes : ""}`}>
      {items.map((item, index) => {
        const Icon = icons?.[index];
        return (
          <div key={item.title}>
            <dt className="card-title card-title--small">
              {Icon && <Icon aria-hidden="true" size={22} strokeWidth={1.6} className={styles.detailIcon} />}
              {item.title}
            </dt>
            <dd className={`body-copy ${styles.muted}`}>{item.description}</dd>
          </div>
        );
      })}
    </dl>
  );
}

function ArticleSection({ section, slug }: { section: EditorialSection; slug: string }) {
  const { id, label, heading, paragraphs, capabilities, checklist, workflow, outcomes } = section;
  const isMiniSklady = slug === "mini-sklady";
  const diagram = caseStudyDiagrams[slug];
  const showDiagram = diagram?.section === id;
  const centered = workflow || outcomes || id === "outcome" || id === "platform-outcome"
    || (isMiniSklady && (id === "solution" || id === "partnership"));
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={`${styles.editorialSection} ${workflow ? styles.lifecycle : ""}`}>
      <Container className={showDiagram ? styles.diagramLayout : undefined}>
        <div className={`${styles.split} ${centered ? styles.centeredIntro : ""}`}>
          <div>
            <p className={`eyebrow ${styles.accent}`}>{label}</p>
            <h2 id={`${id}-heading`} className="section-heading intro-gap">{heading}</h2>
          </div>
          <div className={`section-copy ${styles.paragraphs} ${styles.muted}`}>
            {paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        {capabilities && <Details items={capabilities} icons={capabilityIcons[slug]} />}
        {workflow && <CaseStudyWorkflow slug={slug} label={label} steps={workflow} />}
        {checklist && (
          <ul className={`body-copy ${styles.checklist}`}>
            {checklist.map((item, index) => {
              const Icon = isMiniSklady ? storageOperations[index] ?? Check : Check;
              return <li key={item}><Icon aria-hidden="true" size={19} /><span>{item}</span></li>;
            })}
          </ul>
        )}
        {showDiagram && <CaseStudyDiagram diagram={diagram} />}
        {outcomes && <Details items={outcomes} isOutcome />}
      </Container>
    </section>
  );
}

export function EditorialCaseStudy({ project, gallery, afterSection }: {
  project: EditorialProject;
  gallery: ReactNode[];
  afterSection?: { id: string; content: ReactNode };
}) {
  const { sections, relatedSlugs, cta } = project.editorial;
  const related = relatedSlugs.filter(slug => slug !== project.slug).map(getPublishedProject).filter(item => item !== undefined);
  return (
    <>
      {sections.map(section => (
        <Fragment key={section.id}>
          <ArticleSection section={section} slug={project.slug} />
          {afterSection?.id === section.id && afterSection.content}
        </Fragment>
      ))}
      {gallery.length > 0 && (
        <section aria-label="Project gallery" className={styles.editorialSection}>
          <Container>{gallery}</Container>
        </section>
      )}
      {related.length > 0 && (
        <section aria-labelledby="related-projects" className={styles.editorialSection}>
          <Container>
            <h2 id="related-projects" className="section-heading">Related projects</h2>
            <ul className={styles.relatedGrid} role="list">
              {related.map(item => {
                const thumbnail = item.media.find(media => media.approved);
                return (
                  <li key={item.slug}>
                    <Link href={`/work/${item.slug}`} className={styles.relatedCard}>
                      {thumbnail && (
                        <span className={styles.relatedPreview}>
                          <Image src={thumbnail.src} alt="" width={thumbnail.width} height={thumbnail.height}
                            sizes="(min-width: 1280px) 620px, (min-width: 640px) 46vw, calc(100vw - 40px)" />
                        </span>
                      )}
                      <span className={styles.relatedType}>{"projectType" in item ? item.projectType : item.classification}</span>
                      <span className="card-title card-title--small">{item.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>
      )}
      <section aria-labelledby="project-cta-heading" className={`${styles.editorialSection} ${styles.contactSection}`}>
        <Container className={`${styles.split} ${styles.centeredIntro}`}>
          <div>
            <h2 id="project-cta-heading" className="section-heading">{cta.heading}</h2>
            {cta.subheading && <p className="card-title intro-gap">{cta.subheading}</p>}
          </div>
          <div>
            <p className={`section-copy ${styles.muted}`}>{cta.description}</p>
            <div className={`action-gap ${styles.ctaLinks}`}>
              <Link href="/contact#booking" className={`button-primary button-size button-text ${styles.primary}`}>
                {cta.primary}
              </Link>
              <Link href="/work" className={`button-text ${styles.textLink}`}>{cta.secondary}</Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
