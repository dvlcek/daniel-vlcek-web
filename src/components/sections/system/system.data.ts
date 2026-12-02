export const workflowStages = [
  { id: "website", title: "Website", progress: "Receiving a website enquiry…" },
  { id: "crm", title: "CRM", progress: "Matching the contact and routing the enquiry…" },
  { id: "automation", title: "Automation", progress: "Drafting a reply and preparing a sales task…" },
  { id: "analytics", title: "Analytics", progress: "Updating totals by project and campaign…" },
] as const;

export const initialEnquiryCount = 128;
export const knownContactEmails = ["maya@northline.example"];

export const sampleEnquiries = [
  {
    name: "Maya Reed",
    email: "maya@northline.example",
    project: "Website redesign",
    budget: "€5,000–€8,000",
    timeline: "Within 6 weeks",
    source: "Partner campaign",
    team: "Web projects",
    task: "Confirm page scope and availability",
    projectCount: 18,
    sourceCount: 7,
  },
  {
    name: "Noah Chen",
    email: "noah@cedarworks.example",
    project: "CRM integration",
    budget: "€9,000–€14,000",
    timeline: "Within 10 weeks",
    source: "Organic search",
    team: "Automation",
    task: "Review CRM and accounting tools",
    projectCount: 11,
    sourceCount: 23,
  },
] as const;
