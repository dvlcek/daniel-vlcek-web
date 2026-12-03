type WorkOverview = {
  discipline: string;
  headline: string;
  description: string;
  pillars?: { title: string; description: string }[];
  cta: string;
  layout?: "featured" | "platform";
};

export const workOverview: Partial<Record<string, WorkOverview>> = {
  "mini-sklady": {
    discipline: "Web Development / Business Automation",
    headline: "From online reservation to digital access.",
    description: "A connected system bringing storage reservations, recurring billing and customer access into one digital experience.",
    cta: "Explore the system",
    layout: "featured",
  },
  "pokracuj-studio": {
    discipline: "Web Development / Creative Direction",
    headline: "A website built around recording enquiries.",
    description: "An established recording studio gained its own website and a dedicated channel for customer inquiries and booking requests, with analytics to track website activity.",
    cta: "View case study",
  },
  "ai-automation-systems": {
    discipline: "AI / Business Automation",
    headline: "From research to qualified leads in the CRM.",
    description: "VLKO Ventures’ internal system organizes research, applies consistent qualification rules and lets staff approve opportunities before they enter the CRM.",
    cta: "Explore the workflow",
  },
  "intelligent-business-platform": {
    discipline: "Custom Software / Business Systems",
    headline: "Your entire business. Connected.",
    description: "A custom platform that brings customer records, project delivery and client updates together in one workspace.",
    pillars: [
      { title: "Time", description: "Reduce repetitive administrative work." },
      { title: "Control", description: "Maintain visibility across business operations." },
      { title: "Intelligence", description: "Use connected information to support decisions." },
      { title: "Growth", description: "Build a digital foundation that can evolve with the business." },
    ],
    cta: "Discover the platform",
    layout: "platform",
  },
};

export const workServiceLinks = [
  {
    title: "Websites & digital experiences",
    description: "Help customers find you, understand your services and get in touch.",
    href: "/services/web-development",
  },
  {
    title: "Business platforms & custom software",
    description: "Keep customers, projects and responsibilities in one system built around your team.",
    href: "/services/custom-software",
  },
  {
    title: "AI & business automation",
    description: "Automate routine steps so your team can spend more time on work that needs them.",
    href: "/services/automation-ai",
  },
];
