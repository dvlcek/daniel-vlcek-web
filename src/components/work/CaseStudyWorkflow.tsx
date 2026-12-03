import {
  CalendarDays, ClipboardCheck, CreditCard, Database, FileCheck,
  FileText, Globe, KeyRound, LayoutGrid, ListChecks, Mail, PackageCheck, Search,
  SlidersHorizontal, UserRound, Workflow,
} from "lucide-react";
import styles from "./Portfolio.module.css";

const workflowIcons = {
  "mini-sklady": [Search, CalendarDays, CreditCard, KeyRound, SlidersHorizontal, PackageCheck],
  "pokracuj-studio": [Globe, LayoutGrid, Mail],
  "ai-automation-systems": [Search, FileText, ListChecks, ClipboardCheck, Database],
  "intelligent-business-platform": [Mail, Search, ListChecks, UserRound, FileText, CalendarDays, PackageCheck],
  financeos: [UserRound, FileCheck, CreditCard, LayoutGrid],
} as const;

export function CaseStudyWorkflow({ slug, label, steps }: {
  slug: string;
  label: string;
  steps: readonly { title: string; description: string }[];
}) {
  const icons = workflowIcons[slug as keyof typeof workflowIcons];
  return (
    <ol className={styles.lifecycleSteps} aria-label={label} role="list">
      {steps.map((step, index) => {
        const Icon = icons?.[index] ?? Workflow;
        return (
          <li key={step.title}>
            <div className={styles.workflowTrack} aria-hidden="true">
              <span className={styles.workflowIcon}><Icon size={20} strokeWidth={1.7} /></span>
            </div>
            <div className={styles.workflowText}>
              <h3 className="card-title card-title--small">{step.title}</h3>
              <p className={`body-copy ${styles.muted}`}>{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
