import type { EditorialProject } from "./projects";

const overview = "VLKO Ventures built Lead Intelligence to capture source evidence, qualify opportunities and give staff a clear review step before approved leads reach the CRM.";

export const aiAutomationSystems: EditorialProject = {
  slug: "ai-automation-systems",
  name: "Lead Intelligence",
  hook: ["Software sorts the leads.", "A person decides."],
  introduction: "I built Lead Intelligence for my own company, VLKO Ventures. It gathers the evidence about a possible client, scores it by the same rules every time and waits for a person to approve it.",
  summary: overview,
  description: "How VLKO Ventures built Lead Intelligence to turn research and source evidence into qualified opportunities that staff can review and carry into their CRM.",
  classification: "VLKO Ventures · Internal project",
  ownership: "independent",
  developmentStatus: "internal",
  status: "published",
  approvals: { classification: true, role: true, claims: true, media: true },
  role: "Workflow design and development",
  industry: "Business services",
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
  seo: {
    title: "Lead Intelligence — AI & Automation Case Study",
    description: "How VLKO Ventures built an internal workflow for evidence-led research, lead qualification, human review and CRM handoff.",
  },
  editorial: {
    angle: "automation-ai",
    glance: {
      before: "Research, notes and CRM entries, all done by hand in different tools.",
      built: "One intake, clear scoring rules, a check for repeats and a review queue connected to the CRM.",
      now: "An internal tool, shown to work with made-up records. Live research sources still have to be validated.",
    },
    before: {
      heading: ["The same facts,", "copied again and again."],
      paragraphs: [
        "Finding a possible client meant opening sources, writing notes, comparing them with earlier ones and typing the useful parts into the CRM.",
        "Some leads were a published request. Others were only a hunch. Once both were a line in the notes, it took another round of research to tell them apart.",
      ],
    },
    decision: {
      heading: ["Every score", "has to explain itself."],
      items: [
        { title: "Evidence counts more than a guess", description: "A documented request scores higher than an assumed need, and the reviewer sees why." },
        { title: "A repeat updates the same record", description: "The tool checks both the company and the opportunity. A second, different opportunity still gets a record of its own." },
        { title: "Nothing enters the CRM by itself", description: "Approval is a deliberate step. A weak lead stays in the queue until someone has looked at it." },
      ],
    },
    path: {
      heading: ["One lead,", "from source to CRM."],
      intro: "The software does the first two steps. A person does the third, and the fourth follows.",
      steps: [
        { title: "Collect", description: "The request is saved with its source, date and what was actually said." },
        { title: "Score", description: "The same rules apply every time. Repeats are caught here." },
        { title: "Decide", description: "A person opens the source, checks the fit and approves it or leaves it in review." },
        { title: "Hand over", description: "Approval creates the lead in the CRM with its context attached." },
      ],
    },
    control: {
      heading: ["What stays", "with people."],
      paragraphs: ["The score puts the queue in order. It never makes the decision. The person reviewing can correct the assessment before anything moves on."],
      branch: {
        from: "Opportunity in review",
        options: [
          { title: "Keep in review", description: "Check the evidence again or change the assessment." },
          { title: "Approve for the CRM", description: "The lead is created, or linked to an existing one." },
        ],
      },
    },
    change: {
      heading: ["What changes", "in the daily work."],
      columns: ["By hand", "With the tool"],
      rows: [
        { before: "Copy details from sources into notes.", after: "Each record keeps its source, date and facts." },
        { before: "Judge every lead a little differently.", after: "The same rules apply, with the reasons visible." },
        { before: "Research the same opportunity twice.", after: "A repeat updates the record that’s already there." },
        { before: "Type the lead into the CRM again.", after: "Approval creates it, with the context attached." },
      ],
      basis: "Checked in local tests with synthetic records: intake, scoring, approval and a repeated submission. No time savings are claimed here.",
    },
    after: {
      heading: ["What’s still", "ahead."],
      paragraphs: ["Live research sources and scheduled runs still have to be validated where they’ll be used. Until then, I call this an internal tool and not a finished product."],
    },
    fit: [
      "Your team copies details from emails, forms or documents into another system.",
      "Two people would judge the same request differently.",
      "You’d like AI to help, but the final decision has to stay with someone.",
    ],
    relatedSlugs: ["mini-sklady", "pokracuj-studio"],
  },
};
