import type { EditorialProject } from "./projects";

const introduction = "VLKO Ventures built Lead Intelligence to capture source evidence, qualify opportunities and give staff a clear review step before approved leads reach the CRM.";

export const aiAutomationSystems: EditorialProject = {
  slug: "ai-automation-systems",
  name: "AI & Automation Systems",
  headline: "From research and qualification to a reviewed CRM handoff.",
  introduction,
  summary: introduction,
  description: "How VLKO Ventures built Lead Intelligence to turn research and source evidence into qualified opportunities that staff can review and carry into their CRM.",
  classification: "VLKO Ventures · Internal project",
  ownership: "independent",
  developmentStatus: "internal",
  status: "published",
  approvals: { classification: true, role: true, claims: true, media: true },
  role: "Workflow design and development",
  industry: "Business services",
  projectType: "Lead Intelligence",
  scope: "Research, qualification and CRM",
  services: ["Lead Intelligence", "VLKO Ventures internal project"],
  media: [{
    src: "/images/work/ai-automation-systems.png",
    alt: "Illustration of automation connecting business tools and workflows",
    caption: "Concept illustration of connected automation.",
    width: 1536,
    height: 1024,
    approved: true,
  }],
  relatedServices: [{ title: "Automation & applied AI", href: "/services/automation-ai" }],
  seo: {
    title: "AI & Automation Systems Case Study",
    description: "How VLKO Ventures built an internal workflow for evidence-led research, lead qualification, human review and CRM handoff.",
  },
  editorial: {
    sections: [
      {
        id: "project-overview",
        label: "Project overview",
        navDescription: "Why VLKO Ventures built Lead Intelligence.",
        heading: "Give every opportunity a clear next step.",
        paragraphs: [
          "VLKO Ventures built Lead Intelligence for its own business development. The team needed a repeatable way to find companies with a relevant business need, understand what made each opportunity worth pursuing, and decide what to do next.",
          "The project connects that work from the first source to the existing CRM. A team member can return to an opportunity and see what was observed, why it was prioritized and what still needs to be checked.",
        ],
      },
      {
        id: "challenge",
        label: "The challenge",
        navDescription: "Repeated research and fragmented notes.",
        heading: "The same information kept moving between tools.",
        paragraphs: [
          "Manual research meant opening original sources, pulling details into notes, comparing them with earlier findings and re-entering selected information in the CRM. When evidence and working notes lived in different tools, reconstructing the reason for a decision took another pass.",
          "Qualification also varied from one opportunity to the next. A published request for proposals gives the team more to act on than a general observation about a company. The workflow needed to preserve that difference and recognize when two research runs surfaced the same opportunity.",
        ],
      },
      {
        id: "solution",
        label: "The solution",
        navDescription: "How opportunities reach the review queue and CRM.",
        heading: "Connect research to the sales workflow.",
        paragraphs: [
          "Lead Intelligence turns research inputs into structured opportunity records with source references, observed facts, a proposed fit and a suggested next action. Staff can preview and import a structured research report or review records received through the automated intake.",
          "The system checks for repeat opportunities during intake and applies consistent qualification rules before placing records in a review queue. Staff check the original evidence, revise the assessment if needed and decide whether to promote the opportunity. An approved handoff creates or links a lead in the existing Business OS CRM.",
        ],
      },
      {
        id: "design-decisions",
        label: "Design decisions",
        navDescription: "How the workflow handles evidence, repeats and approvals.",
        heading: "Make the reason for every decision visible.",
        paragraphs: [
          "Every opportunity uses the same structure so the team can compare records across research runs. The workflow preserves source references and observation dates alongside suggested problems or solutions, giving the reviewer a clear place to verify the evidence.",
        ],
        capabilities: [
          { title: "Evidence guides qualification", description: "The scoring rules give a documented request more weight than an inferred need. Reviewers can see the reasons behind the order of the queue." },
          { title: "Repeats update the same record", description: "The system checks the company and the specific opportunity together. A repeated finding can update an existing record while a distinct opportunity at the same company can be reviewed on its own." },
          { title: "Staff control the CRM handoff", description: "The reviewer checks the source, confirms the fit and explicitly approves the move into the CRM. The handoff carries the opportunity and its context into the team's existing sales workflow." },
        ],
      },
      {
        id: "how-it-works",
        label: "How it works",
        navDescription: "A synthetic example from source document to CRM.",
        heading: "From a source document to a CRM lead.",
        paragraphs: [
          "In a documented local test, a synthetic logistics company issued a request for proposals for a shipment portal. Its brief described duplicate data entry in dispatch and billing. The example uses that test scenario with the company name and commercial details omitted.",
        ],
        workflow: [
          { title: "Research", description: "Capture the request and its source. The opportunity record includes dated evidence of an open request, the work it calls for and the process it describes." },
          { title: "Intelligent analysis", description: "Organize the evidence so it is easy to review. Here, duplicate entry is a documented problem, and sharing shipment records is a proposed way to address it." },
          { title: "Qualification", description: "Apply the same rules used for other opportunities. The explicit request and relevant integration work move the record up the queue. An identity check catches repeat submissions." },
          { title: "Human review", description: "A staff member checks the original brief, checks the fit and confirms the published submission route before choosing to approve the record." },
          { title: "CRM integration", description: "Approval creates a lead and logs the handoff in the existing CRM. The reviewer can then track the next action against that lead." },
        ],
      },
      {
        id: "business-impact",
        label: "Business impact",
        navDescription: "What the local workflow tests demonstrated.",
        heading: "Less re-entry. A clearer queue for review.",
        paragraphs: [
          "The repository records a local automation run that created source-linked discovery records and scored them. The review test confirmed that explicit staff approval created a CRM lead. A replay test confirmed that resubmitting the same intake did not create an extra record.",
          "The intake, scoring and CRM handoff were demonstrated with synthetic records. Live research providers and scheduled execution still require separate validation in the intended environment.",
        ],
        outcomes: [
          { title: "Fewer repeated steps", description: "Reusable intake and an internal CRM handoff can reduce repeated research, administration and the need to copy findings between tools." },
          { title: "More consistent prioritization", description: "Standard fields and evidence-based rules give staff a shared view of the queue, what supports each opportunity and where to focus their time." },
          { title: "A foundation for further automation", description: "The same review and handoff can support additional approved sources while keeping important decisions with staff." },
        ],
      },
    ],
    relatedSlugs: ["mini-sklady", "pokracuj-studio"],
    cta: {
      heading: "What could your business stop doing manually?",
      description: "Let's identify where your business loses time and design an intelligent automation system around your actual operations.",
      primary: "Book a discovery call",
      secondary: "Back to selected work",
    },
  },
};
