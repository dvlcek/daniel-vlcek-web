import type { EditorialProject } from "./projects";

/*
 * The copy describes the system and its direction, so routine releases need no edits.
 * `now` and `basis` state the status: update them after the hosted launch. Move mailboxes and server checks from `after` to `parts` once connected.
 */
export const vlkoBusinessOs: EditorialProject = {
  slug: "vlko-business-os",
  name: "VLKO Business OS",
  classification: "Custom Software · Business System",
  services: ["Custom Software", "Client Portal", "Automation & AI"],
  ownership: "independent",
  developmentStatus: "in-development",
  status: "published",
  approvals: { classification: true, role: true, claims: true, media: true },
  role: "System Design & Development",
  industry: "Software & automation services",
  scope: "CRM, projects, client portal, automation & AI",
  hook: ["My whole business,", "in one place."],
  introduction: "I built this system around how my own company works. Leads, clients, projects, documents and servers are connected, and every client gets a portal of their own. I can build the same idea around your company.",
  summary: "The system I built for my own company: leads, clients, projects, automations and a client portal in one place.",
  description: "One connected system for the owner and a separate portal for each client. An enquiry becomes a client and a project without being entered again, and the owner starts the day with a list of what needs attention.",
  seo: {
    title: "VLKO Business OS — Custom Business System Case Study",
    description: "See the business system I built for my own company: leads, clients, projects, automations, AI assistance and a client portal in one place.",
  },
  media: [{
    src: "/images/work/vlko-business-os-cover.webp",
    alt: "VLKO Business OS: the owner’s overview of projects and priorities, with the client portal on a phone in front of it",
    caption: "The owner’s overview and the same project in the client’s portal. Companies and people are made up.",
    width: 1800, height: 923, approved: true,
  }, {
    src: "/images/work/vlko-business-os-projects.webp",
    alt: "Three client projects drawn as lines with milestones, today’s date, the next step and a status",
    caption: "Each line is a project at its real dates. The next step and any blocked work stand beside it. Made-up sample data.",
    width: 1500, height: 536, approved: true,
  }],
  editorial: {
    angle: "custom-software",
    glance: {
      before: "Leads, projects, client messages and servers, each in a different tool.",
      built: "One system for me and a portal for every client, both working from the same records.",
      now: "The core works end to end. It’s in active development as the operating system of my own company.",
    },
    before: {
      heading: ["I was the link", "between my own tools."],
      paragraphs: [
        "A booking in the calendar, notes in one app, tasks in another, code on GitHub and automations in n8n. Each tool did its job, and I carried the information between them.",
        "That works with a few clients. With more, the question “where do we stand?” takes longer to answer every week, for me and for the client.",
      ],
    },
    decision: {
      heading: ["Start with the question", "of the day."],
      items: [
        { title: "What needs me comes first", description: "The day opens with blocked work, late replies and client requests. Charts can wait." },
        { title: "Clients see their own side", description: "They get progress, documents and messages. Internal notes stay internal." },
        { title: "AI prepares, people decide", description: "Assistants collect and summarise. Prices, promises and approvals stay with a person." },
      ],
    },
    path: {
      heading: ["One client,", "from first call to delivery."],
      intro: "The same record moves through all four steps. Nothing is entered again.",
      steps: [
        { title: "Book a call", description: "The booking on the website creates the lead and an invitation to the portal." },
        { title: "Prepare", description: "An AI assistant asks the client about their needs. They check the summary before I read it." },
        { title: "Build", description: "Milestones, tasks and code changes belong to one project, with the next step visible." },
        { title: "Deliver", description: "The client follows progress, approves documents and writes to me in the portal." },
      ],
    },
    parts: {
      heading: ["What’s connected", "inside."],
      items: [
        { title: "Leads and clients", description: "Every enquiry keeps its history, from research and the first call to the finished project." },
        { title: "Projects and products", description: "Client work and my own products share one view of milestones, tasks and blockers." },
        { title: "Client portal", description: "Progress, documents, approvals, text and voice messages, separate for each client." },
        { title: "AI for both sides", description: "One assistant prepares the client for the first meeting. Another answers my questions from the system’s own records." },
        { title: "Automations and code", description: "n8n workflows and their runs are visible in the system, and GitHub changes are linked to the project." },
        { title: "Servers and websites", description: "A register of servers, domains and backups shows what each project runs on and what expires soon." },
      ],
    },
    control: {
      heading: ["What if the client", "wants a person?"],
      paragraphs: ["The client always knows when an AI is writing. The conversation stays in one place, whoever answers, and I can take over at any point."],
      branch: {
        from: "Message from a client",
        options: [
          { title: "The assistant continues", description: "It asks one question at a time and prepares the summary." },
          { title: "I take over", description: "The assistant stops, and I answer with the whole conversation in front of me." },
        ],
      },
    },
    change: {
      heading: ["What one system", "changes."],
      columns: ["Separate tools", "One system"],
      rows: [
        { before: "Collect notes from three places before a call.", after: "The meeting preparation is on the client’s record." },
        { before: "Write each client a separate update.", after: "Clients open the portal and see the progress." },
        { before: "Remember who is waiting for a reply.", after: "Unanswered messages are at the top of the day." },
        { before: "Work out which project a server belongs to.", after: "The register shows what depends on it." },
      ],
      basis: "Based on the working system with made-up clients. The AI assistants have been tested with prepared conversations. No time savings are claimed here.",
    },
    after: {
      heading: ["One system,", "designed to grow."],
      paragraphs: [
        "The goal is a business brain that knows the whole company. The next modules bring in mailboxes, so invoices and client emails find the right record, and live checks of servers and websites. Each one joins the same foundation, so nothing has to be rebuilt.",
        "Yours would grow the same way. We start with the part that slows you down most and add the rest when your company is ready for it.",
      ],
    },
    fit: [
      "You’re the only one who knows where every job stands.",
      "Your clients ask for updates that somebody has to put together by hand.",
      "You pay for several tools and still copy information between them.",
    ],
    relatedSlugs: ["vlko-finance", "ai-automation-systems"],
  },
};
