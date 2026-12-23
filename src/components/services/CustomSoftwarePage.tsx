import { getService } from "@/content/services";
import { LayersArt, OneOrderArt } from "./art/SystemArt";
import { CaseStudy, Engagement, Partnership, QuestionsAndNext, Section, ServiceHero, ServiceShell } from "./ServicePage";
import styles from "./ServicePage.module.css";

const changes = [
  { before: "The same customer is in three spreadsheets, and none of them agree.", after: "Each customer has one record that everyone works from." },
  { before: "Only one person knows how it’s really done.", after: "The steps are in the system, so anyone on the team can pick up a job." },
  { before: "The tool you bought fits most of the work. The rest happens around it.", after: "The software follows your process, including the unusual parts." },
];

const layers = [
  { title: "Where your team works", description: "Internal platforms, CRM and management systems for customers, jobs, bookings or stock." },
  { title: "What clients and staff can access", description: "Client portals, employee portals and mobile apps. Everyone sees only what they should." },
  { title: "What you steer by", description: "Dashboards and reports built on numbers you’ve defined, from the work itself." },
  { title: "What holds it together", description: "Shared data, custom APIs and connections to the tools you keep, such as accounting, payments or email." },
];

export function CustomSoftwarePage() {
  const service = getService("custom-software");
  return (
    <ServiceShell>
      <ServiceHero
        service={service}
        title={<>The system <span>your business runs on.</span></>}
        lead="I design, build and look after custom web and mobile applications for companies that have outgrown spreadsheets and off-the-shelf tools."
        art={<OneOrderArt />}
      />

      <Section id="problems" title={<>You’ve outgrown <span>the workarounds.</span></>} pattern="services">
        <table className={styles.changes}>
          <caption className="sr-only">Common problems and what changes with a system of your own</caption>
          <thead><tr><th scope="col">How it works now</th><th scope="col">With your own system</th></tr></thead>
          <tbody>
            {changes.map(({ before, after }) => <tr key={before} data-marketing-reveal="detail"><td>{before}</td><td>{after}</td></tr>)}
          </tbody>
        </table>
      </Section>

      <Section id="solution" tone="dark" title={<>One system. <span>Four layers.</span></>}
        intro="You don’t need all of it on day one. We start with the layer that helps most and build it so the others can follow.">
        <div className={styles.layers}>
          <LayersArt plateClass={index => styles[`plate${index + 1}`]} />
          <ol role="list">
            {layers.map((layer, index) => (
              <li key={layer.title}><span aria-hidden="true">{index + 1}</span><div><h3>{layer.title}</h3><p>{layer.description}</p></div></li>
            ))}
          </ol>
        </div>
        <p className={styles.aside}><strong>Building a product to sell?</strong> I also build SaaS platforms, with accounts, subscriptions and room to grow.</p>
      </Section>

      <Partnership
        service={service}
        layout="line"
        title={<>Launch day is <span>the middle, not the end.</span></>}
        after={{
          title: "Then I look after it with you.",
          text: "Your company changes, and the system should change with it. Support is a separate agreement, and it’s your choice.",
          items: [
            { title: "Hosting and maintenance", description: "Updates and day-to-day technical care." },
            { title: "New features", description: "The next improvement, when your team is ready for it." },
            { title: "One technical partner", description: "You talk to the person who built it." },
          ],
        }}
      />

      <CaseStudy slug="mini-sklady" title="A storage business that runs on one platform."
        points={["Customers reserve and pay online", "Monthly billing and invoices run automatically", "Access codes arrive once payment is confirmed", "The owner manages units, contracts and payments in one place"]} />

      <Engagement service={service} tone="light" title={<>Start with <span>one part.</span></>} />
      <QuestionsAndNext service={service} related={[
        { slug: "automation-ai", reason: "Let routine steps run inside your system" },
        { slug: "web-development", reason: "Bring bookings and enquiries straight into it" },
      ]} />
    </ServiceShell>
  );
}
