/** Strategic identity: About, partnership messaging and email signatures. */
const role = "Business & Digital Transformation Partner";

/** What Daniel does, for search engines and structured data. */
const profession = "Software Developer & Automation Architect";

/** Public offer in the approved service order, shown above the homepage headline. */
const focus = "Software · Automation · Websites";

export const siteConfig = {
  name: "Daniel VLKO",

  title: "Daniel VLKO — Custom Software, Automation & AI",

  description:
    "I design, build and maintain custom software, automation and websites that help growing businesses reduce manual work and connect their tools.",

  shortDescription:
    "Custom software, automation and websites by Daniel VLKO.",

  url: "https://danielvlko.com",

  locale: "en_US",

  language: "en",

  role,

  profession,

  focus,

  services: [
    "Custom software development",
    "Web and mobile applications",
    "Business process automation",
    "API and system integrations",
    "AI-assisted workflows",
    "Websites and e-commerce",
  ],
} as const;

/** Presentation gate for public navigation on routes open during launch. */
export function isComingSoonEnabled() {
  return process.env.COMING_SOON_ENABLED !== "false";
}
