import type { EditorialProject } from "./projects";

// Check every capability against the public pricing page (vlkofinance.sk/cennik) before moving it out of `after`.
export const vlkoFinance: EditorialProject = {
  slug: "vlko-finance",
  name: "VLKO Finance",
  classification: "SaaS Product · Business Finance",
  services: ["Custom Software", "SaaS", "Automation & AI"],
  ownership: "independent",
  developmentStatus: "live",
  status: "published",
  approvals: { classification: true, role: true, claims: true, media: true },
  role: "Product, Design & Development",
  industry: "Invoicing & business finance",
  scope: "SaaS platform, billing plans & AI",
  liveUrl: "https://vlkofinance.sk/",
  hook: ["The client says yes.", "The invoice is ready."],
  introduction: "VLKO Finance is my own product for Slovak freelancers and small companies. It connects quotes, invoices, expenses and the monthly handover to the accountant, and anyone can open an account today.",
  summary: "My own invoicing and finance product for Slovak freelancers and small companies, live at vlkofinance.sk.",
  description: "Clients accept a quote online and it becomes an invoice without retyping. Owners follow payments, expenses and cash flow, and hand the accountant one package. The product is live in Slovakia and still growing.",
  seo: {
    title: "VLKO Finance — SaaS Product Case Study",
    description: "How I designed and built VLKO Finance, a live invoicing and finance product connecting quotes, invoices, expenses and accountant handover.",
  },
  media: [{
    src: "/images/work/vlko-finance-product.webp",
    alt: "VLKO Finance in Slovak: the financial overview, with a quote the client can accept in front of it",
    caption: "The owner’s financial overview and the quote a client accepts online. The company and figures are made up.",
    width: 1800, height: 923, approved: true,
  }],
  editorial: {
    angle: "custom-software",
    glance: {
      before: "Quotes, invoices, receipts and bank statements, each kept in a different place.",
      built: "One product that follows a job from the quote to the payment and the accountant.",
      now: "Live in Slovakia with a free plan, and growing towards a finance platform for more markets.",
    },
    before: {
      heading: ["The work is done.", "The paperwork isn’t."],
      paragraphs: [
        "A small business writes a quote in one place, the invoice in another and looks for the payment in the bank. At the end of the month, somebody collects the receipts for the accountant.",
        "None of it is difficult. It just means entering the same details again, and never being quite sure how much of the money in the account is yours to spend.",
      ],
    },
    decision: {
      heading: ["Follow the job,", "not the document."],
      items: [
        { title: "A quote is where the invoice starts", description: "The client, items and prices carry over, so nobody types them twice." },
        { title: "Estimates are called estimates", description: "The overview keeps recorded payments apart from estimated tax and reserves. People make decisions based on these numbers." },
        { title: "AI prepares, the owner confirms", description: "The assistant can draft an invoice from one sentence. It’s issued only after a person has checked it." },
      ],
    },
    path: {
      heading: ["One job,", "from quote to paid."],
      intro: "The client sees the first two steps. The rest stays with the business.",
      steps: [
        { title: "Send the quote", description: "The client gets a link and opens it on a phone or computer." },
        { title: "Get a yes", description: "They accept online, and the business is told by email." },
        { title: "Issue the invoice", description: "Details carry over from the quote. A number, PDF and payment QR code are added." },
        { title: "Close the month", description: "Payments and receipts are matched, and the accountant gets one package." },
      ],
    },
    parts: {
      heading: ["What’s inside", "today."],
      items: [
        { title: "Invoicing", description: "Invoices, corrections, PDF and QR payments, sent by email in four languages." },
        { title: "Online quotes", description: "Clients accept or decline on a page made for them, without an account." },
        { title: "Expenses and receipts", description: "Suppliers, due dates and partial payments, with the documents in a private archive." },
        { title: "Financial overview", description: "Cash flow, overdue invoices and an estimate of what’s free to spend." },
        { title: "Bank statement check", description: "Upload a statement to see which payments have no document yet." },
        { title: "Accountant package", description: "Original documents and tables in one download, by month or by year." },
      ],
    },
    control: {
      heading: ["What if a receipt", "is missing?"],
      paragraphs: ["The end of the month shouldn’t start with a search. An uploaded bank statement is compared with the invoices and expenses, and a person confirms each match."],
      branch: {
        from: "Payment on the statement",
        options: [
          { title: "Document found", description: "The owner confirms the match and the payment is recorded." },
          { title: "Document missing", description: "The owner adds it straight away or leaves that payment out." },
        ],
      },
    },
    change: {
      heading: ["What the product", "takes over."],
      columns: ["In separate tools", "In VLKO Finance"],
      rows: [
        { before: "Retype the accepted quote as an invoice.", after: "The invoice draft is created from the quote." },
        { before: "Ask whether the client has seen the offer.", after: "Their answer arrives by email and shows in the app." },
        { before: "Search the bank for payments without a receipt.", after: "The statement check lists them." },
        { before: "Send the accountant files one by one.", after: "One package holds the whole month." },
      ],
      basis: "The right column describes features of the public product. Some belong to paid plans. No time savings or customer numbers are claimed here.",
    },
    after: {
      heading: ["Live today.", "Built to go further."],
      paragraphs: [
        "I run the product as well as build it, from hosting and security to billing plans and the rules of invoicing in Slovakia. What users need decides what I build next.",
        "The direction is finance that mostly looks after itself: recurring invoices that go out on their own and reminders that follow late payments. The Czech market comes next, with Austria to follow. Each country gets its own rules on the same foundation.",
      ],
    },
    fit: [
      "You have an idea for a software product and need someone to take it from the first sketch to paying plans.",
      "Your team types the same details into quotes, invoices and spreadsheets.",
      "You need software that has to follow the rules of your country or industry.",
    ],
    relatedSlugs: ["vlko-business-os", "mini-sklady"],
  },
};
