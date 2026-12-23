import type { EditorialProject } from "./projects";

export const miniSklady: EditorialProject = {
  slug: "mini-sklady",
  name: "Mini Sklady",
  classification: "Web Development · Business Automation",
  services: ["Web Development", "Custom Software", "Business Automation"],
  ownership: "client",
  developmentStatus: "live",
  status: "published",
  approvals: { classification: true, role: true, claims: true, media: true },
  role: "Development & Ongoing Management",
  industry: "Self-storage",
  scope: "Website, Custom Software & Automation",
  liveUrl: "https://miniskladyslovensko.sk/",
  hook: ["Rent a storage unit", "without calling anyone."],
  introduction: "Mini Sklady rents out storage units through one system that I built and still look after. Customers reserve online, payments repeat every month and the access code arrives on its own.",
  summary: "Customers reserve storage online. The platform handles monthly billing, invoices and access instructions.",
  description: "Customers reserve a unit and choose a start date online. The platform links their reservation to recurring billing, invoicing and digital access. The team manages availability, agreements and payment exceptions in one place.",
  seo: {
    title: "Mini Sklady — Self-Storage Platform Case Study",
    description: "See how Mini Sklady connects online storage reservations, recurring payments, automated invoicing and rental operations in one live platform.",
  },
  media: [{
    src: "/images/work/mini-sklady.webp",
    alt: "Mini Sklady homepage showing a corridor of orange self-storage units",
    caption: "The public Mini Sklady website, where customers explore storage options and start a reservation.",
    width: 1800, height: 923, approved: true,
  }],
  editorial: {
    angle: "custom-software",
    glance: {
      before: "An idea for a storage business, and no systems behind it.",
      built: "A website, online payments, invoicing, access codes and an admin platform that work as one.",
      now: "The platform is live. The routine runs by itself and the owners step in for the exceptions.",
    },
    before: {
      heading: ["They asked for a website.", "The business needed more."],
      paragraphs: [
        "The owners wanted a site where people could rent storage space. Behind it, there was no customer management system and no established way of working.",
        "A website alone would have collected reservations and left the rest to a person: send the invoice, check the payment, pass on the access code. Then do it again next month.",
      ],
    },
    decision: {
      heading: ["Build the whole rental,", "not just the form."],
      items: [
        { title: "Each step starts the next", description: "Reservation, payment, invoice and access were designed as one process. Nobody has to carry information between them." },
        { title: "Reserve first, pay when it starts", description: "Customers need no account and pay no rent on the day they reserve. Billing begins on the start date they choose." },
        { title: "Owners handle exceptions", description: "Failed payments and cancellations follow a defined process, so the daily routine takes less of the team’s time." },
      ],
    },
    path: {
      heading: ["One rental,", "from first click to open door."],
      intro: "The customer sees the first three steps. The owners see the fourth.",
      steps: [
        { title: "Reserve", description: "Compare the units, choose a start date and reserve online." },
        { title: "Pay", description: "Billing starts on the first rental day and repeats every month. Invoices go out automatically." },
        { title: "Get in", description: "Once the payment is confirmed, the access code and instructions arrive." },
        { title: "Stay in control", description: "Units, contracts, invoices and payments are in one place." },
      ],
    },
    parts: {
      heading: ["What’s working", "behind the door."],
      // The homepage lists these titles.
      items: [
        { title: "Online reservations", description: "Customers check availability and reserve their start date." },
        { title: "Recurring payments", description: "Monthly billing follows the rental until it’s cancelled." },
        { title: "Automated invoicing", description: "Invoices are created and sent when payments are processed." },
        { title: "Digital access", description: "Codes are generated once the rental begins and payment is confirmed." },
        { title: "Business management", description: "Owners see occupancy, customers, contracts and payment status." },
        { title: "Lifecycle automation", description: "Customer messages, payment issues and cancellations are handled as part of the rental." },
      ],
    },
    control: {
      heading: ["What if", "a payment fails?"],
      paragraphs: [
        "A system has to cope with the days that don’t go to plan, too. Here, access depends on the payment, and both outcomes have a next step.",
      ],
      branch: {
        from: "First rental payment",
        options: [
          { title: "Payment confirmed", description: "The invoice and the access instructions are sent." },
          { title: "Payment failed", description: "The defined process for payment issues starts." },
        ],
      },
    },
    change: {
      heading: ["What nobody has to do", "by hand."],
      columns: ["Without the platform", "With it"],
      rows: [
        { before: "Answer each enquiry and check which unit is free.", after: "Customers see what’s available and reserve it themselves." },
        { before: "Write an invoice for every customer, every month.", after: "Invoices are sent automatically when payments are processed." },
        { before: "Arrange how each new customer gets in.", after: "The access code arrives once the payment is confirmed." },
        { before: "Look for contracts and payments in different places.", after: "The owners open one admin platform." },
      ],
      basis: "The business started with this platform, so the left column is what the same work would take by hand. The right column is how the live platform works. No time or revenue figures are claimed here.",
    },
    after: {
      heading: ["It’s live.", "The work goes on."],
      paragraphs: ["I look after the hosting, maintenance and technical support, and keep improving the platform as the business grows."],
    },
    fit: [
      "Customers book, rent or subscribe, and someone finishes the job by hand.",
      "You’re starting something new and want the operation built in from day one.",
      "Bookings, invoices and customer records live in different places.",
    ],
    relatedSlugs: ["ai-automation-systems", "pokracuj-studio"],
  },
};
