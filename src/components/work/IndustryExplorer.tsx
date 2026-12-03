"use client";

import { useId, useState, type KeyboardEvent } from "react";
import { BriefcaseBusiness, Building2, Hotel, Stethoscope } from "lucide-react";
import { Container } from "@/components/ui/Container";
import styles from "./IndustryExplorer.module.css";
import portfolio from "./Portfolio.module.css";

const industries = [
  {
    name: "Hotels & Hospitality",
    icon: Hotel,
    heading: "Less administration. Better guest experiences.",
    applications: [
      "Multilingual guest communication",
      "Reservation inquiries and availability checks",
      "Pre-arrival information",
      "Guest feedback analysis",
      "Occupancy and seasonal performance analysis",
      "Identification of weaker business months",
    ],
    value: "More time for guests and better utilization of available capacity.",
  },
  {
    name: "Real Estate",
    icon: Building2,
    heading: "Turn more inquiries into opportunities.",
    applications: [
      "Centralized property inquiries",
      "Lead qualification",
      "Property matching",
      "Viewing coordination",
      "Follow-up workflows",
      "Sales opportunity reporting",
    ],
    value: "Faster responses and fewer missed opportunities.",
  },
  {
    name: "Dental Clinics",
    icon: Stethoscope,
    heading: "More time for patients.",
    applications: [
      "Appointment inquiry management",
      "Automated appointment reminders",
      "Scheduling gap identification",
      "Administrative communication",
      "Operational capacity insights",
    ],
    value: "Reduced administrative workload and better appointment utilization.",
  },
  {
    name: "Business Services",
    icon: BriefcaseBusiness,
    heading: "Make everyday operations more efficient.",
    applications: [
      "Email classification and routing",
      "Document and invoice processing",
      "Customer onboarding",
      "Internal approvals",
      "Data synchronization",
      "Business reporting and performance analysis",
    ],
    value: "Less manual administration and more capacity for valuable business activities.",
  },
];

export function IndustryExplorer() {
  const id = useId();
  const [selected, setSelected] = useState(0);

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = industries.length - 1;
    let next: number;
    switch (event.key) {
      case "ArrowUp": next = index === 0 ? last : index - 1; break;
      case "ArrowDown": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    event.currentTarget.ownerDocument.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <section id="industry-explorer" aria-labelledby="industry-explorer-heading" className={portfolio.editorialSection}>
      <Container>
        <div className={portfolio.split}>
          <div>
            <p className={`eyebrow ${portfolio.accent}`}>Industry explorer</p>
            <h2 id="industry-explorer-heading" className="section-heading intro-gap">Different businesses. Endless opportunities for automation.</h2>
          </div>
          <p className={`section-copy ${portfolio.muted}`}>The same principles can be adapted to your industry, your processes and the way your business operates.</p>
        </div>
        <div className={styles.explorer}>
          <div role="tablist" aria-label="Industries" aria-orientation="vertical" className={styles.tabs}>
            {industries.map(({ name, icon: Icon }, index) => (
              <button
                key={name}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-controls={`${id}-panel-${index}`}
                aria-selected={selected === index}
                tabIndex={selected === index ? 0 : -1}
                className={styles.tab}
                onClick={() => setSelected(index)}
                onKeyDown={event => navigate(event, index)}
              >
                <Icon size={19} aria-hidden="true" />
                <span>{name}</span>
              </button>
            ))}
          </div>
          <div className={styles.panels}>
            {industries.map(({ name, heading, applications, value }, index) => (
              <div
                key={name}
                role="tabpanel"
                id={`${id}-panel-${index}`}
                aria-labelledby={`${id}-tab-${index}`}
                hidden={selected !== index}
                tabIndex={0}
                className={styles.panel}
              >
                <p className={`eyebrow ${portfolio.accent}`}>Potential applications</p>
                <h3 className="card-title intro-gap">{heading}</h3>
                <ul role="list" className={`body-copy ${styles.applications}`}>
                  {applications.map(application => <li key={application}>{application}</li>)}
                </ul>
                <p className={`body-copy ${styles.value}`}><strong>Business value</strong> {value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={`${portfolio.split} ${styles.positioning}`}>
          <h3 className="card-title">Built around the way you work.</h3>
          <div className={`body-copy ${portfolio.muted} ${portfolio.paragraphs}`}>
            <p>Each system is developed around your requirements, with workflows, integrations, business rules and AI capabilities tailored to your operations.</p>
            <p>With suitable business data, AI can help analyze performance over time, identify weaker months and surface recurring inefficiencies. Access controls govern the data, and your team reviews the findings and decides what action to take.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
