type Detail = { title: string; description: string };

export type Service = {
  slug: string;
  name: string;
  summary: string;
  /** Short list shared by the homepage and the services overview. */
  capabilities: readonly [string, string, string, string];
  linkLabel: string;
  startingPrice: string;
  /* The fields below appear only on the service's own page. */
  boundary: string;
  process: readonly Detail[];
  engagements: readonly Detail[];
  faqs: readonly { question: string; answer: string }[];
};

export const services = [
  {
    slug: "custom-software",
    startingPrice: "Projects from €7,500.",
    name: "Custom Software & Business Systems",
    capabilities: ["Web & mobile applications", "Internal platforms & CRM systems", "Client portals & SaaS products", "Dashboards, APIs & integrations"],
    linkLabel: "Explore custom software",
    summary: "Simplify daily work and see where things stand. I build custom software around how your team manages customers, projects and operations.",
    boundary: "If your current tools only need to talk to each other, automation may be the better start, and I’ll say so. Moving old data, third-party licences and support after launch are agreed separately.",
    process: [
      { title: "See how you work", description: "We go through a real job from start to finish, including the exceptions nobody wrote down." },
      { title: "Choose the first version", description: "We pick the part that helps your team most and agree what it needs to do." },
      { title: "Build it with your team", description: "You try working versions on realistic examples, so problems show up early." },
      { title: "Launch and hand over", description: "We check everything we agreed, and I show your team how to use and run it." },
    ],
    engagements: [
      { title: "Discovery and scoping", description: "Map how you work and find out whether custom software is worth it before you commit to building." },
      { title: "A new system", description: "Build a focused application, or extend a suitable one you already have." },
      { title: "System integration", description: "Connect your software to the services around it, where their access and APIs allow it." },
    ],
    faqs: [
      { question: "Should we use an existing tool instead?", answer: "Sometimes, yes, and that’s the first thing we check. Custom software makes sense when your way of working is worth owning and maintaining a system of your own." },
      { question: "Can you build a CRM, booking system or portal?", answer: "Yes. The scope depends on who will use it, your rules, who may see what and which systems it connects to." },
      { question: "Do you build mobile apps?", answer: "Yes, when an app is the right tool. Many internal systems work well in the browser on any device. A mobile app makes sense for device features, offline use or distribution through the app stores." },
      { question: "Can our existing data be moved?", answer: "Usually, once we’ve looked at the data, its quality and your permission to use it. We agree the import rules and checks before anything is moved." },
      { question: "Will we depend on you forever?", answer: "The aim is that you don’t have to. You get a clear structure, a documented setup and rules written down in plain terms, so the system fits the team that will run it." },
      { question: "What happens after delivery?", answer: "Handover is part of every project. If you’d like me to look after the software afterwards, we agree maintenance, hosting and further development in a separate support agreement." },
    ],
  },
  {
    slug: "automation-ai",
    startingPrice: "Implementation from €2,500. Optional managed automation from €500/month.",
    name: "Automation & AI",
    capabilities: ["Business process automation", "System & API integrations", "Document & data processing", "AI workflows with human review"],
    linkLabel: "Explore automation & AI",
    summary: "Reduce routine work and make handoffs easier. I connect your tools and use automation or AI where it fits the process.",
    boundary: "Automation connects the tools you have. If the work needs an application of its own, custom software may fit better. We agree provider costs, access and usage limits up front, and sensitive data reaches an AI provider only after its use and storage have been reviewed.",
    process: [
      { title: "Find the right first task", description: "We look at where the hours go, how often exceptions happen and who is responsible for the result." },
      { title: "Set the rules", description: "We agree what may run alone, what needs approval and what happens when a step fails." },
      { title: "Build and test", description: "I build the workflow and test it on agreed examples without exposing your real customer data." },
      { title: "Go live carefully", description: "We check results, access and recovery before more of your work depends on it." },
    ],
    engagements: [
      { title: "Discovery and scoping", description: "Look at one process, see what can be automated and decide whether AI adds anything useful." },
      { title: "One workflow", description: "Build a single workflow with agreed inputs, results, checks and exceptions." },
      { title: "Integration project", description: "Connect selected tools without changing how the rest of the company works." },
    ],
    faqs: [
      { question: "How do you decide when to use AI?", answer: "I start with the task. If clear rules can handle it, a simple connection between tools is cheaper and more predictable. AI is useful for less structured work, such as reading documents, when the results can be checked." },
      { question: "Can you connect the tools we already use?", answer: "Often, but I check before I promise. It depends on what each tool allows, your account permissions, usage limits and the data that needs to move." },
      { question: "What stays under human control?", answer: "Whatever you decide should. Unsure results, sensitive changes and important decisions can wait for approval before anything continues. AI can be wrong, so the workflow is built with that in mind." },
      { question: "What about confidential information?", answer: "We agree which data is needed, who can access it and which providers would receive it. Their storage and processing terms are reviewed before any confidential information is used." },
      { question: "What happens if something fails?", answer: "We plan for it from the start: what is retried, what is flagged and who takes over. Monitoring and ongoing care are available as managed automation, agreed separately." },
    ],
  },
  {
    slug: "web-development",
    startingPrice: "Projects from €2,500.",
    name: "Websites & E-commerce",
    capabilities: ["Custom-coded websites", "E-commerce & online booking", "Redesign & modernisation", "Performance & technical SEO"],
    linkLabel: "Explore websites & e-commerce",
    summary: "Help customers find you, understand your offer and take the next step. I build websites and online stores around that journey.",
    boundary: "If the bigger problem is inside the company, custom software may be the better start. Writing, photography, product data, integrations and hosting are included only when we agree them in the scope.",
    process: [
      { title: "Understand your customers", description: "Who they are, what they ask before they buy and where your current site loses them." },
      { title: "Agree the direction", description: "What the site should say first, how it should feel and which journeys matter most." },
      { title: "Design and build", description: "You review real pages on a phone and a computer, including forms and checkout." },
      { title: "Launch", description: "We check what we agreed, settle who looks after what and put the site live." },
    ],
    engagements: [
      { title: "Discovery and scoping", description: "Review your audience, offer and current site, and set priorities before a larger build." },
      { title: "A new website or store", description: "Build from the ground up, or redesign an agreed part of what you have." },
      { title: "One improvement", description: "Add booking or payments, connect your CRM, or fix a specific problem on your current site." },
    ],
    faqs: [
      { question: "Can you improve our existing website?", answer: "Yes. I review the current code, platform and your goals first. That shows whether a focused improvement is enough or a rebuild makes more sense." },
      { question: "Do you build online stores?", answer: "Yes. We plan the catalogue, checkout, payments, delivery and platform around your business, then agree the scope." },
      { question: "Is SEO included?", answer: "The technical side can be: clear structure, page descriptions, links search engines can follow and good performance. Keyword research, ongoing content and campaigns need their own scope. Nobody can honestly guarantee rankings." },
      { question: "Who provides the texts and photos?", answer: "We agree that before the build. You provide or approve the facts, the final wording and any images you have the right to publish." },
      { question: "How are cost and timing decided?", answer: "By the number of pages, the functions, how ready your content is and what needs connecting. After the first call I know what to scope, and you get the price and timeline in a proposal." },
    ],
  },
] as const satisfies readonly Service[];

export type ServiceSlug = (typeof services)[number]["slug"];

export function getService(slug: ServiceSlug) {
  const service = services.find(item => item.slug === slug);
  if (!service) throw new Error(`Unknown service: ${slug}`);
  return service;
}

export const enquiryWorkflowExample = {
  id: "workflow-example",
  steps: [
    { title: "It arrives", description: "The enquiry goes into one queue with the original message attached." },
    { title: "AI prepares it", description: "It pulls out the details, suggests a category and drafts a reply. Anything unclear is flagged." },
    { title: "You send it", description: "Someone on your team checks the details, edits the draft and approves it." },
  ],
} as const;
