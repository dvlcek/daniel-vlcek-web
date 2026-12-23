import { getService } from "@/content/services";
import { BookingExchange, FrontDoorArt, OrderExchange, QuestionExchange } from "./art/WebsiteArt";
import { CaseStudy, Engagement, Partnership, QuestionsAndNext, Section, ServiceHero, ServiceShell } from "./ServicePage";
import styles from "./ServicePage.module.css";

const visitorQuestions = [
  { question: "Am I in the right place?", answer: "The first screen says what you do and who it’s for, in words your customers use." },
  { question: "Can I trust them?", answer: "Your real work, people and answers come before any big promises, in a design that looks like you." },
  { question: "Is this going to be difficult?", answer: "Pages load quickly, work on a phone and never leave people searching for the next step." },
  { question: "What do I do now?", answer: "Book, buy or ask. One clear action, and it reaches the right person in your company." },
];

const exchanges = [
  { title: "They book", description: "The appointment appears in your calendar.", Artwork: BookingExchange },
  { title: "They buy", description: "Payment, stock and invoice follow the order.", Artwork: OrderExchange },
  { title: "They ask", description: "The question is saved and someone gets the task.", Artwork: QuestionExchange },
];

const deliverables = [
  { title: "Custom-coded websites", description: "Designed and built for your company, not adapted from a template." },
  { title: "Online stores", description: "Products, checkout and payments, planned around how you sell and deliver." },
  { title: "Booking and reservations", description: "Customers choose a time or a date without calling you first." },
  { title: "Redesign and modernisation", description: "Keep what works on your current site and rebuild what holds it back." },
  { title: "Design and user experience", description: "Clear pages, considered details and the same quality on every screen." },
  { title: "Speed and technical SEO", description: "A fast site with a structure that people and search engines understand." },
];

export function WebsitesPage() {
  const service = getService("web-development");
  return (
    <ServiceShell>
      <ServiceHero
        service={service}
        title={<>The front door <span>to your business.</span></>}
        lead="I design and code websites and online stores that make your offer clear, let customers book, buy or ask, and pass every request on to your team."
        art={<FrontDoorArt />}
      />

      <Section id="problems" pattern="services" title={<>Four questions <span>every visitor asks.</span></>}
        intro="If your website doesn’t answer them, people leave without telling you why.">
        <dl className={styles.questions}>
          {visitorQuestions.map(({ question, answer }) => (
            <div key={question} data-marketing-reveal="detail"><dt>“{question}”</dt><dd>{answer}</dd></div>
          ))}
        </dl>
      </Section>

      <Section id="solution" tone="dark" title={<>What happens <span>behind the button.</span></>}
        intro="Above the line is what your customer sees. Below it, what your team gets. I can connect the site to your CRM, calendar, payments and other tools that allow it.">
        <ul className={styles.exchanges} role="list">
          {exchanges.map(({ title, description, Artwork }) => (
            <li key={title}><Artwork /><h3>{title}</h3><p>{description}</p></li>
          ))}
        </ul>
      </Section>

      <Section id="scope" title={<>What I design <span>and build for you.</span></>}>
        <dl className={`${styles.grid} ${styles.gridWide}`}>
          {deliverables.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.description}</dd></div>)}
        </dl>
      </Section>

      <CaseStudy slug="pokracuj-studio" title="A recording studio gets its own place online."
        points={["The studio, its services and prices on one page", "Questions and session requests kept apart", "An email to the studio for each enquiry", "Analytics that show how visitors use the site"]} />

      <Partnership
        service={service}
        layout="column"
        title={<>From first idea <span>to a site that keeps improving.</span></>}
        after={{
          title: "After launch",
          text: "A website is never quite finished. If you’d like ongoing care, we agree it separately.",
          items: [
            { title: "Maintenance", description: "Updates and fixes, so the site stays fast and secure." },
            { title: "Improvements", description: "Changes based on how visitors really use it." },
            { title: "The next connection", description: "CRM, automation or a client portal, when you need it." },
          ],
        }}
      />
      <Engagement service={service} title={<>A new site, <span>or one better part.</span></>} />
      <QuestionsAndNext service={service} related={[
        { slug: "automation-ai", reason: "Follow up on enquiries automatically" },
        { slug: "custom-software", reason: "Give customers a portal of their own" },
      ]} />
    </ServiceShell>
  );
}
