import type { EditorialProject } from "./projects";

export const pokracujStudio: EditorialProject = {
  slug: "pokracuj-studio",
  name: "Pokračuj Studio",
  classification: "Web Development · Digital Experience",
  services: ["Creative Direction", "Web Development", "Enquiry Management"],
  ownership: "client",
  developmentStatus: "live",
  status: "published",
  approvals: { classification: true, role: true, claims: true, media: true },
  role: "Creative Direction, Design, Copywriting & Development",
  industry: "Music & Recording",
  projectType: "Custom Website",
  scope: "Responsive Website, Enquiry Workflow, Analytics & SEO",
  liveUrl: "https://pokracuj.sk/",
  headline: "A studio website built around recording enquiries.",
  introduction: "Musicians can explore the studio, check prices and request a session on one page. The studio receives an email when an enquiry comes in and can review requests by category.",
  summary: "Musicians can see the recording space, explore production services and discover the studio’s work before getting in touch.",
  description: "Prospective clients can see the Bratislava recording space, explore recording and production services, and find examples of the studio’s work. Studio photography gives visitors a sense of the space before they make an enquiry.",
  seo: {
    title: "Pokračuj Studio — Web Design & Enquiry Management",
    description: "How a Slovak recording studio extended its Instagram presence with a branded website, structured booking enquiries and automated email notifications.",
  },
  media: [{
    src: "/images/work/pokracuj-studio.webp",
    alt: "Pokračuj Studio homepage featuring the recording studio’s mixing desk",
    caption: "The homepage uses photography supplied by Pokračuj Studio to introduce the recording space.",
    width: 1800, height: 923, approved: true,
  }],
  relatedServices: [{ title: "Web development", href: "/services/web-development" }],
  editorial: {
    sections: [
      {
        id: "starting-point",
        label: "The starting point",
        navDescription: "Why the studio needed its own website.",
        heading: "Instagram introduced the studio.",
        paragraphs: [
          "Pokračuj Studio is an established Slovak recording studio. It had built its online presence primarily through Instagram and needed a dedicated place for visitors to find services, pricing and contact information.",
          "The brief was to extend the studio’s existing identity to the web and give visitors a direct way to ask a question or request a session. The studio also needed a way to organise those requests and see how visitors used the site.",
        ],
      },
      {
        id: "creative-direction",
        label: "Creative direction",
        navDescription: "How the studio’s identity shaped the site.",
        heading: "The studio’s existing brand set the direction.",
        paragraphs: [
          "The studio supplied its logo, brand colours, photography and pricing information. I led the creative concept, UI and UX design, copywriting and technical implementation.",
          "Typography and spacing make the service information easy to scan, while the studio’s photography carries the atmosphere of the recording space. I developed the copy alongside the layout so the tone and order stayed consistent throughout the page.",
        ],
      },
      {
        id: "digital-experience",
        label: "The visitor experience",
        navDescription: "From exploring the space to making an enquiry.",
        heading: "One page from studio discovery to enquiry.",
        paragraphs: [
          "The single-page layout follows the order in which prospective clients need information. They can see the studio, explore its services, check pricing and get in touch from the same page. The layout adapts to desktop and mobile screens.",
        ],
        workflow: [
          { title: "Discover the studio", description: "See the space and get a feel for the studio through its photography and creative work." },
          { title: "Explore services", description: "Find the relevant recording or production service and check the pricing." },
          { title: "Get in touch", description: "Submit a general question or request a recording session through the site." },
        ],
      },
      {
        id: "enquiry-management",
        label: "Behind the website",
        navDescription: "Where questions and session requests go.",
        heading: "Each enquiry has a category and a place to go.",
        paragraphs: [
          "The enquiry form distinguishes general questions from session requests. The studio can review submissions grouped by purpose in one place.",
        ],
      },
      {
        id: "search-and-analytics",
        label: "Search and analytics",
        navDescription: "How visitors find the site and what the studio can see.",
        heading: "A destination beyond social media.",
        paragraphs: [
          "The website gives the studio a dedicated destination for visitors arriving from Instagram, search or a direct link. Search optimisation was part of the build to support discoverability.",
          "Integrated website analytics give the studio visibility into traffic and how visitors use the site.",
        ],
      },
      {
        id: "outcome",
        label: "The outcome",
        navDescription: "A live website and a structured enquiry process.",
        heading: "A branded website with a clearer enquiry workflow.",
        paragraphs: [
          "Pokračuj Studio now has a public website where musicians can learn about the space, see prices and send a request. The studio receives those requests through a structured process alongside its existing channels.",
        ],
      },
    ],
    relatedSlugs: ["mini-sklady", "ai-automation-systems"],
    cta: {
      heading: "Need a website that helps you handle enquiries?",
      subheading: "Connect your brand to the way you work.",
      description: "Tell me what customers need to do on your site and what should happen once they get in touch.",
      primary: "Book a discovery call",
      secondary: "Explore more projects",
    },
  },
};
