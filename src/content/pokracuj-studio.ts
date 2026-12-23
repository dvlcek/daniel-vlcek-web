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
  scope: "Responsive Website, Enquiry Workflow, Analytics & SEO",
  liveUrl: "https://pokracuj.sk/",
  hook: ["See the studio", "before you step inside."],
  introduction: "People knew Pokračuj Studio from Instagram, but it had no website of its own. I designed, wrote and built one page where musicians can look around, check prices and ask for a session.",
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
  editorial: {
    angle: "web-development",
    glance: {
      before: "An established recording studio that people knew mainly from Instagram.",
      built: "A one-page website with its texts, an enquiry form, analytics and technical SEO.",
      now: "The site is live. Each request reaches the studio by email, sorted by purpose.",
    },
    before: {
      heading: ["Instagram showed the studio.", "It had no page of its own."],
      paragraphs: [
        "The studio had built its presence on Instagram. It still needed one place where a musician could find the services, the prices and a way to get in touch.",
        "The studio needed something too: a way to organise requests, and to see how people use the site.",
      ],
    },
    decision: {
      heading: ["Let the room", "do the talking."],
      items: [
        { title: "Start with the studio’s own identity", description: "The logo, colours and photography came from the studio. I built the design around them instead of inventing a new look." },
        { title: "One page, in the order people ask", description: "First the space, then the services and prices, then the way to get in touch." },
        { title: "Words and layout together", description: "I wrote the texts while designing the page, so the tone and the order hold together from top to bottom." },
      ],
    },
    path: {
      heading: ["From curious", "to getting in touch."],
      intro: "Three things a musician wants to do before recording anywhere.",
      steps: [
        { title: "Look around", description: "See the space and examples of the studio’s work, on a phone or a computer." },
        { title: "Check the price", description: "Find the right recording or production service and what it costs." },
        { title: "Ask or request", description: "Send a question or ask for a session, on the same page." },
      ],
    },
    control: {
      heading: ["A question and a session", "aren’t the same thing."],
      paragraphs: ["The form asks what the message is about. The studio can go through requests by purpose instead of reading one long list."],
      branch: {
        from: "Website enquiry",
        options: [
          { title: "General question", description: "Saved for the studio to follow up." },
          { title: "Session request", description: "Saved with the other booking enquiries." },
        ],
        note: "The studio gets an email for either one.",
      },
    },
    change: {
      heading: ["What the studio has now", "that it didn’t before."],
      columns: ["Before", "Now"],
      rows: [
        { before: "Instagram was the main place to find the studio online.", after: "The studio has a website of its own to send people to." },
        { before: "There was no dedicated place for services and prices.", after: "Both are on one page, next to the contact form." },
        { before: "Requests needed organising.", after: "Each one arrives with a category and an email notification." },
      ],
      basis: "This compares how things work, based on the brief and the live site. No enquiry numbers are claimed here.",
    },
    fit: [
      "People know you from social media, but you have no page of your own to send them to.",
      "Customers keep asking about the same prices and details.",
      "Every message lands in one pile, whatever it’s about.",
    ],
    relatedSlugs: ["mini-sklady", "ai-automation-systems"],
  },
};
