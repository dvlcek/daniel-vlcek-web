import type { EditorialProject } from "./projects";

export const platformHighlights = [
  { title: "Turn enquiries into projects", description: "Track leads in the CRM and link qualified clients to their projects." },
  { title: "Keep delivery on track", description: "Assign tasks and owners, set deadlines and track milestones." },
  { title: "Spot what needs attention", description: "See active projects, upcoming deadlines and recent activity in one overview." },
  { title: "Give clients their own space", description: "Share updates and deliverables in the client portal, and let clients submit requests." },
] satisfies NonNullable<EditorialProject["editorial"]["sections"][number]["capabilities"]>;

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
  projectType: "Custom Business System Demonstration",
  scope: "CRM, project delivery & client collaboration",
  headline: "Your entire business. Connected.",
  introduction: "A custom-built business platform designed around your operations, bringing people, processes, data and intelligence together in one connected system.",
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
  relatedServices: [
    { title: "Custom software development", href: "/services/custom-software" },
    { title: "Automation & API integrations", href: "/services/automation-ai" },
  ],
  editorial: {
    sections: [
      {
        id: "connected-foundation",
        label: "Project overview",
        navDescription: "What the connected workspace brings together.",
        heading: "Bring customer work and daily operations together.",
        paragraphs: [
          "The Intelligent Business Platform is an independently developed demonstration. It shows how one workspace can connect information that often lives in an inbox, a sales tool, a task list and separate client updates.",
          "Each client engagement is a custom development project. The demonstration shows how the pieces can work together, and each implementation takes shape around the company’s own processes, visual identity and business goals.",
        ],
        capabilities: platformHighlights,
      },
      {
        id: "business-challenge",
        label: "The challenge",
        navDescription: "Where separate tools create extra work.",
        heading: "Disjointed tools make it harder to see what’s happening.",
        paragraphs: [
          "When enquiries, project work and customer updates live in different tools, people spend time copying information and tracking down answers. Follow-ups can be missed, and internal communication depends on someone passing the latest information along.",
          "As the company grows, manually assembled reports make it harder to get a current view of performance. Owners need to know which work is on track, which decisions are outstanding and who is responsible for the next step.",
        ],
      },
      {
        id: "command-center",
        label: "The solution",
        navDescription: "How the shared client record supports delivery and updates.",
        heading: "Give teams a shared view of the work.",
        paragraphs: [
          "The demonstration connects leads and client records to projects, assigned tasks, deadlines and milestones. An operational overview shows active work and recent activity. Through the client portal, teams can share updates and deliverables, and clients can submit requests.",
          "An individual implementation can extend that foundation with business analytics, internal approvals, workflow automation or AI assistance. Existing business tools can be integrated where their data and workflows are useful. The combination is scoped to the company.",
        ],
      },
      {
        id: "intelligent-crm",
        label: "Connected business workflow",
        navDescription: "Follow a customer enquiry through delivery.",
        heading: "Follow an enquiry through delivery.",
        paragraphs: [
          "Take a services firm that receives a redesign enquiry. Sales records the request and qualifies the lead. Once the work is agreed, delivery can see the same customer context when it sets milestones and assigns tasks. Staff own those decisions, and the client has one place to follow progress.",
        ],
        workflow: [
          { title: "Customer enquiry", description: "A potential customer gets in touch with a request." },
          { title: "Lead management", description: "Record the enquiry, review the fit and track the follow-up in the CRM." },
          { title: "Client", description: "Link a qualified lead to a client record and carry its context forward." },
          { title: "Project", description: "Connect the agreed work and milestones to that client." },
          { title: "Tasks and responsibilities", description: "Assign owners and deadlines so the team knows what to do next." },
          { title: "Client communication", description: "Share updates and deliverables in the portal and receive client requests there." },
          { title: "Business overview", description: "Review active projects, upcoming deadlines and recent activity in one place." },
        ],
      },
      {
        id: "business-intelligence",
        label: "Intelligent business management",
        navDescription: "Options for reporting, analysis and AI assistance.",
        heading: "Understand your business. Improve what matters.",
        paragraphs: [
          "Tailored AI integrations can analyse historical performance, highlight weaker months and seasonal patterns, and help a team investigate recurring bottlenecks. Reports and recommendations can draw on the company’s own information, processes and objectives, giving decision-makers context for planning.",
          "An assistant could answer employee questions using approved internal guidance or prepare a report for review. Selected repetitive steps can be automated where the rules, exceptions and review points are clear.",
          "These are options for a custom implementation. Their usefulness depends on data quality, access permissions and human oversight of consequential outputs.",
        ],
        checklist: [
          "Compare historical performance and identify seasonal changes",
          "Investigate recurring delays, customer trends and operational bottlenecks",
          "Prepare reports, monitor selected indicators and suggest improvements",
          "Support planning with relevant, permission-scoped company knowledge",
          "Assist employees and automate selected repetitive workflows",
        ],
      },
      {
        id: "business-value",
        label: "Business value",
        navDescription: "Where connected information could save time.",
        heading: "Where a custom system can make a difference.",
        paragraphs: [
          "Start with a workflow that costs the team time or leaves decisions waiting on missing information. Agree what a better process would look like before deciding which capabilities to build.",
        ],
        outcomes: [
          { title: "Time", description: "Reuse information already captured and reduce routine copying, handoffs and reporting work." },
          { title: "Control", description: "See the status of customer work, who owns the next step and which deadlines need attention." },
          { title: "Intelligence", description: "Use connected information to investigate patterns and make decisions with more context." },
          { title: "Growth", description: "Add new teams, workflows or integrations as the business has a defined need for them." },
        ],
      },
      {
        id: "tailored-implementation",
        label: "Customization",
        navDescription: "How the system can fit a company’s actual processes.",
        heading: "Your business. Your processes. Your system.",
        paragraphs: [
          "Every company needs a different combination of capabilities. I design and develop each system around the work people do, the customer experience they want to provide and the way the company plans to grow.",
          "We agree on the design, workflows, modules and integrations before building. Each client receives a system developed for their requirements through an individually scoped custom software project.",
        ],
        checklist: [
          "Company branding and visual identity",
          "Internal processes, employee roles and permissions",
          "Customer journeys and department-specific requirements",
          "Existing software integrations and custom business modules",
          "Automation requirements and AI-powered functionality",
        ],
      },
      {
        id: "platform-outcome",
        label: "Outcome",
        navDescription: "What the current demonstration supports.",
        heading: "A working demonstration of connected business management.",
        paragraphs: [
          "The current build demonstrates linked customer records, project delivery, task ownership, an operational overview and client collaboration. These workflows show how a system can keep customer context available from the first enquiry through the work that follows.",
        ],
      },
    ],
    relatedSlugs: ["mini-sklady"],
    cta: {
      heading: "Build a system that works the way your business does.",
      description: "Bring one workflow that is slowing your team down and tell me which tools you use today. In a 30-minute strategy call, we’ll map where time is lost and identify a first step worth scoping.",
      primary: "Book a discovery call",
      secondary: "Explore more projects",
    },
  },
};
