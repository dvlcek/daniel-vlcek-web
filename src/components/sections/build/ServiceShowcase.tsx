import { ArrowUpRight } from "lucide-react";
import Link from "@/components/site/MarketingLink";
import type { ServiceSlug } from "@/content/services";
import { ServiceArtwork } from "./ServiceArtwork";
import styles from "./WhatIBuild.module.css";

const services = [
  {
    id: "web-development",
    title: "Websites & Digital Experiences",
    description: "Custom websites designed to attract customers, strengthen your brand and turn visitors into enquiries.",
    capabilities: [
      "Custom websites & redesigns",
      "Landing pages & e-commerce",
      "Responsive, high-performance development",
      "SEO & analytics foundations",
    ],
    link: "Explore websites",
  },
  {
    id: "custom-software",
    title: "Business Platforms & Custom Software",
    description: "Bring your customers, operations and business processes together in one tailored digital system.",
    capabilities: [
      "Admin panels & CRM systems",
      "Client portals & booking systems",
      "Business dashboards & analytics",
      "Custom applications & integrations",
    ],
    link: "Explore business platforms",
  },
  {
    id: "automation-ai",
    title: "AI & Business Automation",
    description: "Automate repetitive work, connect your tools and give your team more time to focus on growing the business.",
    capabilities: [
      "Business process automation",
      "AI-powered workflows",
      "Connected tools & data",
      "Ongoing monitoring & optimization",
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
          <h3 id={`home-${service.id}`} className={styles.serviceTitle}>{service.title}</h3>
          <p className={styles.description}>{service.description}</p>
          <ul className={styles.capabilities} role="list">
            {service.capabilities.map(capability => <li key={capability}>{capability}</li>)}
          </ul>
          <Link href={`/services/${service.id}`} className={styles.detailLink}>
            {service.link}<ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}
