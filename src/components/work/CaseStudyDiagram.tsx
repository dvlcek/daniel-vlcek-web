import {
  CalendarDays, Check, CircleAlert, ClipboardCheck, CreditCard, Database, FolderKanban,
  Globe, Mail, MessageSquare, UsersRound, type LucideIcon,
} from "lucide-react";
import styles from "./Portfolio.module.css";

type DiagramBranch = { title: string; description: string; icon: LucideIcon };
type Diagram = {
  section: string;
  caption: string;
  root: string;
  icon: LucideIcon;
  branches: readonly [DiagramBranch, DiagramBranch];
  note?: string;
};

export const caseStudyDiagrams: Partial<Record<string, Diagram>> = {
  "mini-sklady": {
    section: "automation",
    caption: "Billing workflow",
    root: "First rental payment",
    icon: CreditCard,
    branches: [
      { title: "Payment confirmed", description: "Send the invoice and digital access instructions.", icon: Check },
      { title: "Payment failed", description: "Follow the defined process for payment issues.", icon: CircleAlert },
    ],
  },
  "pokracuj-studio": {
    section: "enquiry-management",
    caption: "Enquiry routing",
    root: "Website enquiry",
    icon: Globe,
    branches: [
      { title: "General question", description: "Record the question for the studio to follow up.", icon: MessageSquare },
      { title: "Session request", description: "Record the request in the booking enquiry category.", icon: CalendarDays },
    ],
    note: "The studio gets an email notification for either type.",
  },
  "ai-automation-systems": {
    section: "solution",
    caption: "CRM approval workflow",
    root: "Opportunity in staff review",
    icon: ClipboardCheck,
    branches: [
      { title: "Keep in review", description: "Check the original evidence or revise the assessment.", icon: ClipboardCheck },
      { title: "Approve for CRM", description: "Explicit approval creates or links a lead with its source context.", icon: Database },
    ],
  },
  "intelligent-business-platform": {
    section: "command-center",
    caption: "Connected operations",
    root: "Shared client record",
    icon: UsersRound,
    branches: [
      { title: "Delivery workspace", description: "Track milestones, task owners and deadlines.", icon: FolderKanban },
      { title: "Client portal", description: "Share progress and deliverables, and receive client requests.", icon: Mail },
    ],
  },
};

export function CaseStudyDiagram({ diagram }: { diagram: Diagram }) {
  const { caption, root, icon: RootIcon, branches, note } = diagram;
  return (
    <figure className={styles.diagram}>
      <figcaption className={`eyebrow ${styles.onDark}`}>{caption}</figcaption>
      <div className={styles.diagramRoot}>
        <RootIcon size={22} strokeWidth={1.6} aria-hidden="true" />
        <strong>{root}</strong>
      </div>
      <dl className={styles.diagramBranches}>
        {branches.map(({ title, description, icon: Icon }) => (
          <div key={title}>
            <dt><Icon size={18} strokeWidth={1.7} aria-hidden="true" />{title}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
      {note && <p className={styles.diagramNote}>{note}</p>}
    </figure>
  );
}
