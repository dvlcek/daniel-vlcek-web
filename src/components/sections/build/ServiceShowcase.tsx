import { ArrowRight } from "lucide-react";
import Link from "@/components/site/MarketingLink";
import type { ServiceSlug } from "@/content/services";
import { ServiceArtwork } from "./ServiceArtwork";
import styles from "./WhatIBuild.module.css";

const services = [
  {
    id: "web-development",
    title: "Websites & Digital Experiences",
    description: "I build websites where customers can understand your offer, get in touch, book or buy.",
    capabilities: [
      "Business websites & redesigns",
      "Campaign landing pages",
      "Online stores & checkout",
      "Enquiry forms & online booking",
    ],
    link: "Explore websites",
  },
  {
    id: "custom-software",
    title: "Business Platforms & Custom Software",
    description: "I build software around how your team manages customers, projects and day-to-day operations.",
    capabilities: [
      "CRM systems for leads & customers",
      "Client portals for approvals & files",
      "Admin tools for projects & tasks",
      "Dashboards for operations & reporting",
    ],
    link: "Explore software",
  },
  {
    id: "automation-ai",
    title: "AI & Business Automation",
    description: "I connect the tools you already use and automate the manual steps between them.",
    capabilities: [
      "Data sync between your tools",
      "Lead routing & CRM follow-ups",
      "Data extraction from documents",
      "AI-drafted replies for human review",
    ],
    link: "Explore automation",
  },
] as const satisfies readonly {
  id: ServiceSlug;
  title: string;
  description: string;
  capabilities: readonly string[];
  link: string;
}[];

export function ServiceShowcase() {
  return (
    <div className={styles.showcase}>
      {services.map((service, index) => (
        <article
          key={service.id}
          className={styles.service}
          aria-labelledby={`home-${service.id}`}
          data-marketing-reveal="service"
          data-marketing-reveal-delay={index * 90}
        >
          <ServiceArtwork service={service.id} />
          <div className={styles.serviceBody}>
            <h3 id={`home-${service.id}`} className={styles.serviceTitle}>{service.title}</h3>
            <p className={styles.description}>{service.description}</p>
            <ul className={styles.capabilities} role="list">
              {service.capabilities.map(capability => <li key={capability}>{capability}</li>)}
            </ul>
            <Link href={`/services/${service.id}`} className={styles.detailLink}>
              {service.link}<ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
