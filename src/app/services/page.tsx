import Image from "next/image";
import Link from "@/components/site/MarketingLink";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import patternStyles from "@/components/pages/IntelligentSystemsPattern.module.css";
import { ServiceContactLink } from "@/components/services/ServicePage";
import { ServiceArtwork } from "@/components/sections/build/ServiceArtwork";
import { FinalCTA } from "@/components/sections/contact/FinalCTA";
import faqStyles from "@/components/sections/faq/HomeFAQ.module.css";
import { DrawOnEnter } from "@/components/drawings/DrawOnEnter";
import {
  EarlyVersion, EnquiryForm, EnquiryRecord, EnquiryReply, EnquiryTask, FirstCall, ServiceDrawing, WrittenPlan,
} from "@/components/drawings/ServiceDrawings";
import { miniSklady } from "@/content/mini-sklady";
import { getPublishedProject, pokracujStudio } from "@/content/projects";
import { services, type ServiceSlug } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/services/ServicesOverview.module.css";

export const metadata = pageMetadata(
  "Custom Software, Automation & Website Services",
  "Custom software, automation and websites for growing businesses. Compare the services, starting prices and how a project starts.",
  "/services",
);

/* What a client would say, what they get, and one ordinary moment before and after. */
const pitches = {
  "custom-software": {
    symptom: "“Everything lives in a spreadsheet.”",
    promise: "One place your whole team works from.",
    today: "You ask three people where an order stands.",
    after: "You open one screen and see it.",
  },
  "automation-ai": {
    symptom: "“We do the same steps every day.”",
    promise: "The routine runs. Your team doesn’t have to.",
    today: "Someone copies the order into an invoice, then into a report.",
    after: "It’s entered once. The rest fills itself in.",
  },
  "web-development": {
    symptom: "“Our website just sits there.”",
    promise: "A website that starts conversations.",
    today: "Visitors look around and leave.",
    after: "They see what you offer, then book, buy or write to you.",
  },
} satisfies Record<ServiceSlug, { symptom: string; promise: string; today: string; after: string }>;

const enquiry = [
  { time: "9:12", title: "The form arrives.", description: "Name, request and contact details go straight into your system. Nobody retypes them.", Artwork: EnquiryForm },
  { time: "9:12", title: "The customer has a record.", description: "Past jobs, messages and the new request sit together in one place.", Artwork: EnquiryRecord },
  { time: "9:13", title: "Someone owns it.", description: "The right person gets a task with a deadline and everything they need to answer.", Artwork: EnquiryTask },
  { time: "9:20", title: "You reply.", description: "AI can prepare a draft. You read it, change it and press send.", Artwork: EnquiryReply },
];

const process = [
  { title: "Tell me where it gets stuck", description: "A free 30-minute call. No preparation needed, just show me how things work today.", Artwork: FirstCall },
  { title: "Get it in writing", description: "A proposal with the scope, price and timeline. You decide with everything in front of you.", Artwork: WrittenPlan },
  { title: "Try it before it’s finished", description: "You test early versions on your own cases. At launch I show your team how to run it.", Artwork: EarlyVersion },
];

const projects = [
  { project: miniSklady, category: "Self-storage", line: "Customers reserve a unit online, pay and get their access code. The owner runs it all from one platform." },
  { project: pokracujStudio, category: "Recording studio", line: "Musicians look around the studio, check prices and request a session on one page." },
];

const questions = [
  { question: "What if I don’t know which service I need?", answer: "Tell me where work gets stuck or what you want to improve. I’ll help you work out what to look at before we decide what to build." },
  { question: "Can I combine multiple services?", answer: "Yes. For example, your website can send enquiries to your CRM and create follow-up tasks. We scope the work around what needs to happen for your customers and team." },
  { question: "Can we start with a smaller project?", answer: "Yes. A discovery phase, one improvement or a single workflow can be scoped on its own, depending on the dependencies and your goals." },
  { question: "How much does a project cost and how long does it take?", answer: "The starting prices above are a guide and exclude VAT where applicable. Your price and timing depend on the agreed deliverables, complexity, content and integrations." },
  { question: "What happens after launch?", answer: "We agree who will run the system as part of handover. Maintenance, support and improvements can continue under a separate agreement." },
];

export default function Services() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <section aria-labelledby="services-title" className={`${styles.hero} ${styles.dark} ${patternStyles.surfaceDark}`}>
          <IntelligentSystemsPattern placement="services" tone="dark" />
          <Container className={styles.container}>
            <div className={styles.heroGrid}>
              <h1 id="services-title" className={styles.heroTitle}>
                What would you stop <span>doing by hand?</span>
              </h1>
              <div className={styles.heroAside}>
                <p className={styles.lead}>Pick the sentence that sounds like your week. I’ll show you what I’d build and where the price starts.</p>
                <ServiceContactLink />
              </div>
            </div>
            <nav aria-label="Jump to a service">
              <ul className={styles.symptoms} role="list">
                {services.map(service => (
                  <li key={service.slug}>
                    <Link href={`#${service.slug}`} className={styles.symptom}>
                      <DrawOnEnter><ServiceDrawing service={service.slug} /></DrawOnEnter>
                      <span className={styles.symptomQuote}>{pitches[service.slug].symptom}</span>
                      <span className={styles.symptomLink}>{service.name}<ArrowDown size={16} aria-hidden="true" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </section>

        <section aria-labelledby="expertise-heading" className={patternStyles.surface}>
          <IntelligentSystemsPattern placement="services" />
          <Container className={`${styles.container} ${styles.section}`}>
            <header className={styles.intro} data-marketing-reveal="intro">
              <h2 id="expertise-heading" className={styles.heading}>Here’s what <span>I’d build for you.</span></h2>
              <p className={styles.introCopy}>Each one works on its own. Together they become one system.</p>
            </header>
            <div className={styles.showcase}>
              {services.map(service => {
                const pitch = pitches[service.slug];
                return (
                  <article key={service.slug} id={service.slug} className={styles.service} aria-labelledby={`${service.slug}-title`}
                    data-marketing-reveal="service">
                    <ServiceArtwork service={service.slug} />
                    <div className={styles.serviceBody}>
                      <h3 id={`${service.slug}-title`} className={styles.serviceName}>{service.name}</h3>
                      <p className={styles.promise}>{pitch.promise}</p>
                      <dl className={styles.change}>
                        <div><dt>Today</dt><dd>{pitch.today}</dd></div>
                        <div><dt>After</dt><dd>{pitch.after}</dd></div>
                      </dl>
                      <ul className={styles.capabilities} role="list" aria-label="What this can include">
                        {service.capabilities.map(capability => <li key={capability}>{capability}</li>)}
                      </ul>
                      <div className={styles.serviceFooter}>
                        <p className={styles.startingPrice}>{service.startingPrice}</p>
                        <Link href={`/services/${service.slug}`} className={styles.textLink}>{service.linkLabel}<ArrowRight size={17} aria-hidden="true" /></Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className={styles.priceNote}>Starting prices exclude VAT where applicable. You get the price for your project in writing before any work starts.</p>
          </Container>
        </section>

        <section aria-labelledby="connected-heading" className={`${styles.dark} ${patternStyles.surfaceDark}`}>
          <Container className={`${styles.container} ${styles.section}`}>
            <header className={styles.intro} data-marketing-reveal="intro">
              <h2 id="connected-heading" className={styles.heading}>Monday, 9:12. <span>A customer wants a quote.</span></h2>
              <p className={styles.introCopy}>This is what happens when your website, software and automation work together.</p>
            </header>
            <ol className={styles.timeline} role="list">
              {enquiry.map(({ time, title, description, Artwork }, index) => (
                <li key={title} style={{ "--trace-delay": `${250 + index * 350}ms` } as React.CSSProperties}>
                  <DrawOnEnter><Artwork /></DrawOnEnter>
                  <div className={styles.moment}>
                    <p className={styles.time}>{time}</p>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className={styles.timelineNote}>An illustrative example. Yours follows the steps your business already has.</p>
          </Container>
        </section>

        <section aria-labelledby="process-heading" className={patternStyles.surface}>
          <IntelligentSystemsPattern placement="workflow" />
          <Container className={`${styles.container} ${styles.section}`}>
            <header className={styles.intro} data-marketing-reveal="intro">
              <h2 id="process-heading" className={styles.heading}>You know the price <span>before I build anything.</span></h2>
            </header>
            <ol className={styles.steps} role="list">
              {process.map(({ title, description, Artwork }) => (
                <li key={title} data-marketing-reveal="step">
                  <DrawOnEnter tone="light"><Artwork /></DrawOnEnter>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </Container>
        </section>

        <section aria-labelledby="services-work-heading" className={`${styles.dark} ${patternStyles.surfaceDark}`}>
          <IntelligentSystemsPattern placement="workflow" tone="dark" />
          <Container className={`${styles.container} ${styles.section}`}>
            <header className={styles.intro} data-marketing-reveal="intro">
              <h2 id="services-work-heading" className={styles.heading}>Real clients. <span>Live right now.</span></h2>
            </header>
            <div className={styles.projects}>
              {projects.map(({ project, category, line }) => {
                const href = getPublishedProject(project.slug) ? `/work/${project.slug}` : null;
                const card = <>
                  <div className={styles.projectVisual}>
                    <Image src={project.media[0].src} alt="" fill sizes="(min-width: 1280px) 570px, (min-width: 768px) 45vw, 90vw" className={styles.image} />
                  </div>
                  <div className={styles.projectBody}>
                    <p className={styles.category}><span>Client project</span> · {category}</p>
                    <h3>{project.name}</h3>
                    <p>{line}</p>
                    {href ? <span className={styles.projectCue}>Read case study<ArrowRight size={17} aria-hidden="true" /></span> : null}
                  </div>
                </>;
                return (
                  <article key={project.slug} data-marketing-reveal="project">
                    {href ? <Link href={href} className={styles.project}>{card}</Link> : <div className={styles.project}>{card}</div>}
                  </article>
                );
              })}
            </div>
            <Link href="/work" className={styles.textLink}>View all work<ArrowRight size={17} aria-hidden="true" /></Link>
          </Container>
        </section>

        <section aria-labelledby="services-faq-heading" className={`${faqStyles.section} ${patternStyles.surface}`}>
          <IntelligentSystemsPattern placement="faqLeft" />
          <IntelligentSystemsPattern placement="faqRight" />
          <Container className={faqStyles.container}>
            <div className={faqStyles.layout}>
              <h2 id="services-faq-heading" className={`section-heading ${faqStyles.heading}`}>What clients ask first</h2>
              <div className={faqStyles.accordion}>
                {questions.map(({ question, answer }) => (
                  <details key={question} name="services-faq" className={faqStyles.item}>
                    <summary className={faqStyles.summary}>
                      <span className={faqStyles.question}>{question}</span>
                      <span className={faqStyles.icon} aria-hidden="true" />
                    </summary>
                    <div className={faqStyles.answer}><p>{answer}</p></div>
                  </details>
                ))}
              </div>
            </div>
          </Container>
        </section>
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
