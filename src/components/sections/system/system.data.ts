export const workflowEvents = [
  { title: "Website enquiry received", system: "Website", detail: "The website form captured the project, budget range, timeline and campaign source." },
  { title: "CRM record created", system: "CRM", detail: "Maya’s enquiry was linked to her existing contact and assigned to Web projects." },
  { title: "Follow-up drafted", system: "Inbox", detail: "A reply was prepared for review in the demo inbox." },
  { title: "Internal task generated", system: "Projects", detail: "A scoping task was added to the Web projects queue." },
  { title: "Reporting updated", system: "Analytics", detail: "The enquiry and one workflow execution were added to the reporting period." },
  { title: "Workflow completed", system: "VLKO Engine", detail: "All stages finished and the follow-up is ready for human review." },
] as const;

export const stages = { website: 1, crm: 2, draft: 3, task: 4, analytics: 5, complete: 6 } as const;

export const enquiry = {
  name: "Maya Reed",
  company: "Northline Studio",
  email: "maya@northline.example",
  project: "Website redesign",
  budget: "€5,000–€8,000",
  timeline: "Within 6 weeks",
  source: "Partner campaign",
  team: "Web projects",
  task: "Confirm page scope and availability",
};

export const existingLead = {
  name: "Noah Chen",
  company: "Cedarworks",
  email: "noah@cedarworks.example",
  project: "CRM integration",
  budget: "€9,000–€14,000",
  timeline: "Within 10 weeks",
  source: "Organic search",
  team: "Automation",
  task: "Review CRM and accounting tools",
};

export const projects = [
  {
    name: "Northline website",
    status: "Discovery",
    progress: 25,
    description: "Scope a redesign of the marketing site and connect the enquiry form to the sales workflow.",
    tasks: [
      { id: "northline-brief", label: "Review the website brief", due: "Day 3" },
      { id: "northline-scope", label: enquiry.task, due: "Day 5" },
    ],
  },
  {
    name: "Cedarworks CRM",
    status: "In delivery",
    progress: 60,
    description: "Connect customer records and map the handoff between sales and accounting.",
    tasks: [
      { id: "cedarworks-review", label: existingLead.task, due: "Day 4" },
      { id: "cedarworks-map", label: "Approve field mapping", due: "Day 7" },
    ],
  },
] as const;

export const analyticsPeriods = {
  "7 days": { enquiries: [4, 3, 5, 4, 7, 5, 6], converted: 8, runs: [5, 4, 6, 5, 8, 5, 7], savedMins: 240, unit: "Day" },
  "30 days": { enquiries: [23, 31, 28, 46], converted: 28, runs: [27, 38, 35, 56], savedMins: 936, unit: "Week" },
} as const;

export type View = "workflow" | "crm" | "inbox" | "projects" | "analytics" | "activity" | "website" | "automation";

export type DemoState = {
  reached: number;
  reviewed: boolean;
  tasksDone: readonly string[];
};

export type WorkspaceSelection = {
  lead: "northline" | "cedarworks";
  message: "enquiry" | "draft";
  project: number;
  period: keyof typeof analyticsPeriods;
  point: number | null;
  event: number | null;
};
