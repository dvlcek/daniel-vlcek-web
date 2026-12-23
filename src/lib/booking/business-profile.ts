export const bookingCompanySizes = ["solo", "2-10", "11-50", "51-200", "201-plus"] as const;
export const bookingInterests = ["website", "software", "automation", "integrations", "strategy"] as const;
export const bookingBriefMaxLength = 500;

export type BookingCompanySize = typeof bookingCompanySizes[number];
export type BookingInterest = typeof bookingInterests[number];

export const bookingProfileLabels = {
  en: {
    size: { solo: "Just me", "2-10": "2–10 people", "11-50": "11–50 people", "51-200": "51–200 people", "201-plus": "201+ people" },
    interest: { website: "Website", software: "Business software", automation: "Workflow automation", integrations: "Connecting tools", strategy: "Digital strategy" },
  },
  sk: {
    size: { solo: "Pracujem samostatne", "2-10": "2–10 ľudí", "11-50": "11–50 ľudí", "51-200": "51–200 ľudí", "201-plus": "201+ ľudí" },
    interest: { website: "Web", software: "Firemný softvér", automation: "Automatizácia procesov", integrations: "Prepojenie nástrojov", strategy: "Digitálna stratégia" },
  },
} satisfies Record<"en" | "sk", { size: Record<BookingCompanySize, string>; interest: Record<BookingInterest, string> }>;
