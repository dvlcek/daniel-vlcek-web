// Fill from the operator's confirmed registration and contracts, then review
// the notices before setting reviewed to true. The public brand is not a legal name.
export const legalDetails: {
  reviewed: boolean;
  jurisdiction: "SK" | "AT" | null;
  legalName: string | null;
  legalForm: string | null;
  address: string | null;
  residenceAddress: string | null;
  businessId: string | null;
  registrationNumber: string | null;
  registerAndCourt: string | null;
  taxId: string | null;
  vatId: string | null;
  vatRegistration: string | null;
  phone: string | null;
  supervisoryAuthority: string | null;
  chamber: string | null;
  professionalRules: string | null;
  retentionPolicy: string | null;
  hostingAndDatabase: string | null;
  transferSafeguards: string | null;
  registrySource: string | null;
  registryVerifiedAt: string | null;
  taxSource: string | null;
  vatSource: string | null;
} = {
  reviewed: true,
  jurisdiction: "SK",
  legalName: "VLKO Ventures s. r. o.",
  legalForm: "Spoločnosť s ručením obmedzeným",
  address: "Karpatské námestie 7770/10A\n831 06 Bratislava – mestská časť Rača\nSlovenská republika",
  residenceAddress: null,
  businessId: "57790647",
  registrationNumber: "Oddiel Sro, vložka č. 202436/B",
  registerAndCourt: "Obchodný register Mestského súdu Bratislava III",
  taxId: "2123125521",
  vatId: "SK2123125521",
  vatRegistration: "Registered under § 7a of the Slovak VAT Act since 24 August 2026.",
  phone: null,
  supervisoryAuthority: "Slovenská obchodná inšpekcia\nInšpektorát SOI pre Bratislavský kraj\nBajkalská 21/A, P. O. BOX č. 5\n820 07 Bratislava",
  chamber: null,
  professionalRules: null,
  retentionPolicy: "Appointments are deleted automatically 24 months after the call. Enquiry details stored with a booking are deleted automatically 12 months after the last activity, once no appointment is kept with them. If we start working together, project and accounting records are kept for as long as the contract and the law require. Messages sent through the contact form arrive as email and are not stored in the website database; emails and calendar entries are deleted by hand on the same schedule. Database backups are kept for up to 30 days.",
  hostingAndDatabase: "The website runs on Vercel, with its server functions in Frankfurt, Germany. Contact and appointment records are stored in a Neon PostgreSQL database in Frankfurt, Germany. The internal system used to manage enquiries runs on a Hetzner server in Germany and uses the same database. Resend sends website emails, Google Calendar and Google Meet handle appointments, and Apple iCloud Mail hosts the mailbox.",
  transferSafeguards: "Storing records in Germany does not mean that all processing stays in the EEA. Vercel, Neon, Resend, Google and Apple belong to groups based in the United States, so some data may be processed there or accessed from there. Where that happens, the transfer relies on safeguards such as the EU Standard Contractual Clauses in the data processing terms of Vercel and Resend. Contact the email above for details about a specific provider.",
  registrySource: "https://www.orsr.sk/vypis.asp?ID=771082&SID=2&P=0",
  registryVerifiedAt: "2026-10-03",
  taxSource: "https://report.financnasprava.sk/ds_dsrdp.zip",
  vatSource: "https://report.financnasprava.sk/ds_dphs.zip",
};

export const legalContactEmail = "hello@danielvlko.com";
