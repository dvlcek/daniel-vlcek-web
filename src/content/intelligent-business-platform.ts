import type { EditorialProject } from "./projects";

export const platformHighlights = [
  { title: "Turn enquiries into projects", description: "Track leads in the CRM and link qualified clients to their projects." },
  { title: "Keep delivery on track", description: "Assign tasks and owners, set deadlines and track milestones." },
  { title: "Spot what needs attention", description: "See active projects, upcoming deadlines and recent activity in one overview." },
  { title: "Give clients their own space", description: "Share updates and deliverables in the client portal, and let clients submit requests." },
] as const;

export const intelligentBusinessPlatform: EditorialProject = {
  slug: "intelligent-business-platform",
  name: "Intelligent Business Platform",
  classification: "Custom Software · Business Intelligence",
  services: ["Custom Software", "Business Intelligence", "Automation & AI"],
  ownership: "independent",
  developmentStatus: "in-development",
  status: "draft",
  approvals: { classification: true, role: true, claims: false, media: false },
  role: "Independent product design & development",
  industry: "Cross-industry business operations",
  scope: "CRM, project delivery & client collaboration",
  hook: ["Enquiries, projects and clients", "in one workspace."],
  introduction: "This is a demonstration I’m building to show what a system for your own company could look like. A job moves from the first enquiry to delivery, and everyone works from the same record.",
  summary: "See how a custom business system can connect enquiries, project delivery and client updates in one workspace.",
  description: "The platform connects qualified enquiries to client records and project delivery. Teams can assign work and track milestones, while clients can view progress, receive deliverables and submit requests in their own portal. The product is in development.",
  seo: {
    title: "Intelligent Business Platform — Custom Software & AI",
    description: "See how a tailored business system can connect customer management, project delivery and client communication, with options for automation and AI.",
  },
  media: [{
    src: "/images/work/business-os-concept.webp",
    alt: "Intelligent Business Platform dashboard design concept",
    caption: "Design concept with illustrative figures. Explore the workflow below to see what the current build demonstrates.",
    width: 1672,
    height: 941,
    approved: false,
  }],
  editorial: {
    angle: "custom-software",
    glance: {
      before: "A typical company with an inbox, a sales tool, a task list and separate client updates.",
      built: "A demonstration that links client records, projects, tasks and a client portal.",
      now: "In development. It’s an example to look through, not a product to buy.",
    },
    before: {
      heading: ["Everyone has a piece", "of the answer."],
      paragraphs: [
        "When enquiries, projects and client updates live in different tools, people spend time copying information and asking each other where things stand.",
        "The owner needs to know what’s on track, what’s waiting and who has the next step. Putting that together by hand gets harder as the company grows.",
      ],
    },
    decision: {
      heading: ["Start from the client,", "not from the department."],
      items: [
        { title: "One client record", description: "Sales, delivery and client updates all connect to it, so the context isn’t lost at the handover." },
        { title: "Clients get their own view", description: "They follow progress, receive the results and send requests without searching through emails." },
        { title: "An example, not a template", description: "Every real system is built around the company’s own steps, roles and look." },
      ],
    },
    path: {
      heading: ["One job,", "from enquiry to delivery."],
      intro: "An example: a services company receives a request for a redesign.",
      steps: [
        { title: "Enquiry", description: "The request is recorded and checked for fit." },
        { title: "Client", description: "A qualified lead becomes a client and keeps its history." },
        { title: "Project", description: "Milestones, tasks and responsible people are linked to that client." },
        { title: "Delivery", description: "The client follows progress and receives the results in the portal." },
      ],
    },
    parts: { heading: ["What the demonstration", "can show you."], items: platformHighlights },
    control: {
      heading: ["One record.", "Two points of view."],
      paragraphs: ["The team and the client look at the same job, but each sees only the part meant for them."],
      branch: {
        from: "Shared client record",
        options: [
          { title: "Team workspace", description: "Milestones, tasks, responsible people and deadlines." },
          { title: "Client portal", description: "Progress, deliverables and a place to send requests." },
        ],
      },
    },
    change: {
      heading: ["What one workspace", "would change."],
      columns: ["Separate tools", "One workspace"],
      rows: [
        { before: "Retype the enquiry when the project starts.", after: "The project begins with what sales already knows." },
        { before: "Ask around to find out what’s late.", after: "Deadlines and responsible people are on one overview." },
        { before: "Write each client a separate update.", after: "Clients see the progress in their portal." },
      ],
      basis: "This describes what the demonstration supports. It isn’t a client result.",
    },
    after: {
      heading: ["What could", "come next."],
      paragraphs: ["In a real project, the same foundation can grow with reports, automation, approvals or an AI assistant that answers from the company’s own information. Each of these is added only when the company has a use for it."],
    },
    fit: [
      "Information gets lost between sales and delivery.",
      "Clients keep asking how their project is going.",
      "You need a system shaped around your company, not another separate tool.",
    ],
    relatedSlugs: ["mini-sklady"],
  },
};
