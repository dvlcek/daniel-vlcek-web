import { getService } from "./services";

type WorkOverview = {
  ownership: string;
  discipline: string;
  description: string;
  /** What happens in practice, condensed from the approved case study. */
  steps?: { title: string; description: string }[];
  cta: string;
  layout?: "featured" | "platform";
};

export const workOverview: Partial<Record<string, WorkOverview>> = {
  "mini-sklady": {
    ownership: "Client project",
    discipline: "Self-storage · Live platform",
    description: "The owners started with a business idea and no systems at all. Now customers rent online and the monthly routine runs on its own, with one admin system behind it.",
    steps: [
      { title: "Reserve", description: "The customer picks a unit and a start date online, without an account." },
      { title: "Pay", description: "Billing starts on the first rental day and repeats every month." },
      { title: "Get in", description: "Once the payment is confirmed, the access code arrives." },
      { title: "Stay in control", description: "The owner sees units, contracts and payments in one place." },
    ],
    cta: "Explore the system",
    layout: "featured",
  },
  "pokracuj-studio": {
    ownership: "Client project",
    discipline: "Recording studio · Live website",
    description: "The studio was known on Instagram but had no website of its own. Now musicians can look around, check prices and request a session on one page. Each request reaches the studio sorted by purpose.",
    cta: "View case study",
    layout: "featured",
  },
  "vlko-finance": {
    ownership: "My own product",
    discipline: "Invoicing & finance · Live in Slovakia",
    description: "I designed it, built it and run it. A client accepts a quote online, the quote becomes an invoice, and at the end of the month the accountant gets one package.",
    steps: [
      { title: "Quote", description: "The client opens a link and accepts the offer online." },
      { title: "Invoice", description: "The details carry over. Nobody types them again." },
      { title: "Payment", description: "The owner sees what’s paid and what’s overdue." },
      { title: "Accountant", description: "Documents and tables leave in one download." },
    ],
    cta: "See how I built it",
    layout: "featured",
  },
  "vlko-business-os": {
    ownership: "My own system",
    discipline: "VLKO Ventures · In active development",
    description: "I built it around how my own company works: leads, clients, projects, automations and a portal for every client. It’s also the clearest example of what I can build around yours.",
    cta: "Look inside",
  },
  "ai-automation-systems": {
    ownership: "Internal tool",
    discipline: "VLKO Ventures · AI & automation",
    description: "I built this for my own business. It collects the evidence, scores every opportunity by the same rules and catches repeats. Nothing enters the CRM until someone approves it.",
    cta: "Explore the workflow",
  },
  "intelligent-business-platform": {
    ownership: "Demonstration build",
    discipline: "Custom business system",
    description: "This one shows what a system for your own company could look like: every job moves from first enquiry to delivery without leaving the workspace.",
    cta: "Discover the platform",
    layout: "platform",
  },
};

export const workServiceLinks = ([
  { slug: "custom-software", description: "Keep customers, projects and responsibilities in one system built around your team." },
  { slug: "automation-ai", description: "Automate routine steps so your team can spend more time on work that needs them." },
  { slug: "web-development", description: "Help customers find you, understand your services and get in touch." },
] as const).map(({ slug, description }) => ({ title: getService(slug).name, description, href: `/services/${slug}` }));
