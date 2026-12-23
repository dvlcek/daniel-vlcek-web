import type { ReactNode } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "@/components/site/MarketingLink";
import { DrawOnEnter } from "@/components/drawings/DrawOnEnter";
import { WorkDrawing } from "@/components/drawings/WorkDrawings";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import patternStyles from "@/components/pages/IntelligentSystemsPattern.module.css";
import { Section, ServiceContactLink, ServiceShell } from "@/components/services/ServicePage";
import shared from "@/components/services/ServicePage.module.css";
import { Container } from "@/components/ui/Container";
import { getBeats, type Beat, type SplitHeading } from "@/content/case-study";
import { getPublishedProject, type EditorialProject } from "@/content/projects";
import { getService } from "@/content/services";
import { workOverview } from "@/content/work-overview";
import { CaseStudyArt, hasCaseStudyArt } from "./CaseStudyArt";
import styles from "./CaseStudyPage.module.css";

type Tone = "light" | "dark";
type Item = { title: string; description: string };

const Split = ({ heading: [first, second] }: { heading: SplitHeading }) => <>{first} <span>{second}</span></>;

function Items({ items, className }: { items: readonly Item[]; className: string }) {
  return <dl className={className}>{items.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>)}</dl>;
}

function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return <div className={styles.prose}>{paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>;
}

function StoryBeat({ beat, project, tone }: { beat: Beat; project: EditorialProject; tone: Tone }) {
  const story = project.editorial;
  const pattern = tone === "light" ? "services" : undefined;

  if (beat === "path") {
    const { heading, intro, steps } = story.path;
    const drawn = hasCaseStudyArt(project.slug);
    return (
      <Section id="path" tone={tone} title={<Split heading={heading} />} intro={intro}>
        <div className={drawn ? undefined : shared.line}>
          <ol role="list" data-count={steps.length} className={drawn ? styles.path : shared.steps}>
            {steps.map((step, index) => (
              <li key={step.title}>
                <CaseStudyArt slug={project.slug} step={index} tone={tone} />
                <h3>{step.title}</h3><p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
        {drawn && <p className={shared.note}>Simplified drawings, not screenshots.</p>}
      </Section>
    );
  }
  if (beat === "parts" && story.parts) {
    return (
      <Section id="parts" tone={tone} title={<Split heading={story.parts.heading} />}>
        <Items items={story.parts.items} className={`${shared.grid} ${story.parts.items.length % 3 ? shared.gridWide : ""}`} />
      </Section>
    );
  }
  if (beat === "change") {
    const { heading, columns, rows, basis } = story.change;
    return (
      <Section id="change" tone={tone} title={<Split heading={heading} />} pattern={pattern}>
        <table className={shared.changes}>
          <caption className="sr-only">{columns.join(" compared with ")}</caption>
          <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>{rows.map(row => <tr key={row.before} data-marketing-reveal="detail"><td>{row.before}</td><td>{row.after}</td></tr>)}</tbody>
        </table>
        <p className={shared.note}>{basis}</p>
      </Section>
    );
  }

  // The remaining parts set the heading beside its content.
  const { heading } = story[beat]!;
  let content: ReactNode;
  if (beat === "decision") content = <Items items={story.decision.items} className={shared.options} />;
  else if (beat === "control") {
    const { from, options, note } = story.control.branch;
    content = (
      <>
        <Prose paragraphs={story.control.paragraphs} />
        <div className={styles.branch}>
          <p>{from}</p>
          <Items items={options} className={styles.branchOptions} />
        </div>
        {note && <p className={shared.note}>{note}</p>}
      </>
    );
  } else content = <Prose paragraphs={story[beat as "before" | "after"]!.paragraphs} />;

  return (
    <section id={beat} aria-labelledby={`${beat}-heading`}
      className={`${shared.anchor} ${tone === "dark" ? `${shared.dark} ${patternStyles.surfaceDark}` : patternStyles.surface}`}>
      <Container className={`${shared.container} ${shared.section} ${styles.beside}`}>
        <h2 id={`${beat}-heading`} className={shared.heading} data-marketing-reveal="intro"><Split heading={heading} /></h2>
        <div>{content}</div>
      </Container>
    </section>
  );
}

export function CaseStudyPage({ project, afterChange }: { project: EditorialProject; afterChange?: ReactNode }) {
  const story = project.editorial;
  const overview = workOverview[project.slug];
  const [hero, ...gallery] = project.media;
  const beats = getBeats(story);
  const service = getService(story.angle);
  const related = story.relatedSlugs.map(getPublishedProject).filter(item => item !== undefined);
  // Internal tools have no public screen, so a drawing stands in for one.
  const drawnHero = project.developmentStatus === "internal";

  return (
    <ServiceShell>
      <article aria-labelledby="project-title">
        <section aria-labelledby="project-title" className={`${shared.hero} ${shared.dark} ${patternStyles.surfaceDark}`}>
          <IntelligentSystemsPattern placement="services" tone="dark" />
          <Container className={shared.container}>
            <nav aria-label="Breadcrumb">
              <ol className={shared.breadcrumbs}>
                <li><Link href="/work">Work</Link></li>
                <li aria-current="page">{project.name}</li>
              </ol>
            </nav>
            <div className={drawnHero ? shared.split : undefined}>
              <div className={drawnHero ? shared.heroCopy : `${shared.stacked} ${styles.heroCopy}`}>
                <div className={shared.heroCopy}>
                  <div>
                    <p className={shared.category}><span>{overview?.ownership ?? project.classification}</span>{overview && ` · ${overview.discipline}`}{project.status === "draft" && " · Draft for review"}</p>
                    <h1 id="project-title"><Split heading={project.hook} /></h1>
                  </div>
                  <div>
                    <p className={shared.lead}>{project.introduction}</p>
                    <div className={styles.actions}>
                      <ServiceContactLink />
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={shared.textLink}>
                          Visit the live website<span className="sr-only"> (opens in a new tab)</span><ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              {drawnHero && <DrawOnEnter><WorkDrawing slug={project.slug} /></DrawOnEnter>}
            </div>
            {!drawnHero && hero && (
              <figure className={styles.screen}>
                <Image src={hero.src} alt={hero.alt} width={hero.width} height={hero.height} preload
                  sizes="(min-width: 1280px) 1152px, calc(100vw - 40px)" />
                <figcaption>{hero.caption}</figcaption>
              </figure>
            )}
          </Container>
        </section>

        <section aria-labelledby="glance-heading" className={patternStyles.surface}>
          <Container className={`${shared.container} ${shared.section}`}>
            <h2 id="glance-heading" className={shared.heading}>The short version</h2>
            <dl className={styles.glance}>
              <div><dt>Before</dt><dd>{story.glance.before}</dd></div>
              <div><dt>What I built</dt><dd>{story.glance.built}</dd></div>
              <div><dt>Now</dt><dd>{story.glance.now}</dd></div>
            </dl>
            <dl className={styles.facts}>
              <div><dt>Industry</dt><dd>{project.industry}</dd></div>
              <div><dt>My role</dt><dd>{project.role}</dd></div>
              <div><dt>Scope</dt><dd>{project.scope}</dd></div>
            </dl>
          </Container>
        </section>

        {beats.map((beat, index) => {
          // Tones alternate and always end dark, before the light closing section.
          const tone: Tone = (beats.length - index) % 2 ? "dark" : "light";
          return (
            <div key={beat} className={styles.beat}>
              <StoryBeat beat={beat} project={project} tone={tone} />
              {beat === "change" && afterChange}
              {beat === "path" && gallery.length > 0 && (
                <div className={shared.dark}><Container className={`${shared.container} ${shared.section}`}>
                  {gallery.map(media => (
                    <figure key={media.src} className={styles.screen}>
                      <Image src={media.src} alt={media.alt} width={media.width} height={media.height} sizes="(min-width: 1280px) 1152px, calc(100vw - 40px)" />
                      <figcaption>{media.caption}</figcaption>
                    </figure>
                  ))}
                </Container></div>
              )}
            </div>
          );
        })}

        <section aria-labelledby="fit-heading" className={patternStyles.surface}>
          <Container className={`${shared.container} ${shared.section} ${styles.beside}`}>
            <h2 id="fit-heading" className={shared.heading}>Does this <span>sound like you?</span></h2>
            <div>
              <ul className={styles.fit} role="list">{story.fit.map(item => <li key={item}>{item}</li>)}</ul>
              <nav aria-label="Related pages" className={shared.related}>
                <Link href={`/services/${service.slug}`}><span>The service behind this project</span><strong>{service.name}<ArrowRight size={17} aria-hidden="true" /></strong></Link>
                {related.slice(0, 1).map(item => (
                  <Link key={item.slug} href={`/work/${item.slug}`}><span>Another project</span><strong>{item.name}<ArrowRight size={17} aria-hidden="true" /></strong></Link>
                ))}
              </nav>
            </div>
          </Container>
        </section>
      </article>
    </ServiceShell>
  );
}
