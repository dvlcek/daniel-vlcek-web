import Link from "@/components/site/MarketingLink";
import { ArrowRight } from "lucide-react";
import { DrawOnEnter } from "@/components/drawings/DrawOnEnter";
import { WorkDrawing } from "@/components/drawings/WorkDrawings";
import { getPublishedProject } from "@/content/projects";
import { enquiryWorkflowExample, getService } from "@/content/services";
import { EnquiryApproval, EnquiryCapture, EnquiryDraft, WorkflowArt } from "./art/WorkflowArt";
import { Engagement, Partnership, QuestionsAndNext, Section, ServiceHero, ServiceShell } from "./ServicePage";
import styles from "./ServicePage.module.css";

const roles = [
  { title: "Runs on its own", rule: "When the rules are clear", items: ["Copy an enquiry into the CRM", "Create an invoice from an order", "Remind a customer about a missing document"] },
  { title: "AI prepares it", rule: "When someone has to read first", items: ["Pull the details out of a PDF", "Sort requests by topic and urgency", "Draft a reply or a summary"] },
  { title: "Your team decides", rule: "When judgment matters", items: ["Approve unusual cases", "Talk to customers", "Set the rules everything else follows"] },
];

const deliverables = [
  { title: "Connected tools", description: "Your CRM, inbox, accounting and other systems pass information on, with a plan for when one of them doesn’t respond." },
  { title: "Enquiry and CRM workflows", description: "New leads are recorded, assigned and followed up, so none depends on someone’s memory." },
  { title: "Document processing", description: "Details from invoices, forms or contracts land in the right fields. Unclear ones go to a person." },
  { title: "AI assistants and agents", description: "They answer from your own information or prepare the next step, within limits you set." },
  { title: "AI connected to your systems", description: "Through MCP, an open standard, an assistant can look up or update only what you allow." },
  { title: "Help getting started with AI", description: "We find the tasks where it’s useful, and leave out the ones where it isn’t." },
];

const panels = [EnquiryCapture, EnquiryDraft, EnquiryApproval];

export function AutomationPage() {
  const service = getService("automation-ai");
  const internal = getPublishedProject("ai-automation-systems");
  return (
    <ServiceShell>
      <ServiceHero
        service={service}
        layout="stacked"
        title={<>Let the routine <span>run itself.</span></>}
        lead="I connect the tools you already use and automate the steps between them. AI reads, sorts and prepares. Your people keep the decisions."
        art={<WorkflowArt />}
      />

      <Section id="problems" pattern="services" title={<>Your team has better things to do <span>than copy and paste.</span></>}
        intro="Automation isn’t there to replace people. It takes over the steps between the work they’re good at.">
        <ul className={styles.roles} role="list">
          {roles.map(({ title, rule, items }) => (
            <li key={title} data-marketing-reveal="step">
              <h3>{title}</h3>
              <p>{rule}</p>
              <ul role="list">{items.map(item => <li key={item}>{item}</li>)}</ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="solution" tone="dark" title={<>What I set up <span>for your team.</span></>}>
        <dl className={styles.grid}>
          {deliverables.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>)}
        </dl>
      </Section>

      <Section id={enquiryWorkflowExample.id} title={<>AI writes the draft. <span>You press send.</span></>}
        intro="An example of one workflow: a new enquiry, from inbox to reply.">
        <ol className={styles.example} role="list">
          {enquiryWorkflowExample.steps.map((step, index) => {
            const Panel = panels[index];
            return <li key={step.title}><Panel /><h3>{step.title}</h3><p>{step.description}</p></li>;
          })}
        </ol>
      </Section>

      {internal && (
        <section aria-labelledby="internal-heading" className={styles.dark}>
          <div className={`page-container ${styles.container} ${styles.section} ${styles.internal}`}>
            <DrawOnEnter><WorkDrawing slug={internal.slug} /></DrawOnEnter>
            <div>
              <p className={styles.category}><span>Internal tool</span> · VLKO Ventures</p>
              <h2 id="internal-heading" className={styles.subheading}>I use the same approach in my own business.</h2>
              <p className={styles.copy}>My lead research tool collects the evidence, scores each opportunity by the same rules and catches repeats. Nothing reaches the CRM until a person approves it.</p>
              <Link href={`/work/${internal.slug}`} className={styles.textLink}>See how it works<ArrowRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </section>
      )}

      <Partnership
        service={service}
        layout="column"
        title={<>Start with one task. <span>Keep it running.</span></>}
        after={{
          title: "Managed automation",
          text: "Tools change, and workflows need someone watching. With a separate monthly agreement, that’s me.",
          items: [
            { title: "Monitoring", description: "Failed steps are noticed and followed up." },
            { title: "Maintenance", description: "Connections are updated when your tools change." },
            { title: "Improvement", description: "We adjust the rules as we learn from daily use." },
          ],
        }}
      />
      <Engagement service={service} title={<>One workflow <span>is enough to begin.</span></>} />
      <QuestionsAndNext service={service} related={[
        { slug: "custom-software", reason: "When the work needs its own application" },
        { slug: "web-development", reason: "When enquiries start on your website" },
      ]} />
    </ServiceShell>
  );
}
