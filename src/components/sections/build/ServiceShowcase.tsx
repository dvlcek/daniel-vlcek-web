import { ArrowRight } from "lucide-react";
import Link from "@/components/site/MarketingLink";
import { services, type ServiceSlug } from "@/content/services";
import { ServiceArtwork } from "./ServiceArtwork";
import styles from "./WhatIBuild.module.css";

/* Homepage copy. Names, capabilities and links come from the shared service content. */
const descriptions = {
  "custom-software": "Give your team one clear place to manage customers, projects and daily operations.",
  "automation-ai": "Let routine steps run in the background, so people can focus on work that needs them.",
  "web-development": "Show visitors what you offer and make it easy to get in touch, book or buy.",
} satisfies Record<ServiceSlug, string>;

export function ServiceShowcase() {
  return (
    <div className={styles.showcase}>
      {services.map(service => (
        <article
          key={service.slug}
          className={styles.service}
          aria-labelledby={`home-${service.slug}`}
          data-marketing-reveal="service"
          data-marketing-reveal-delay="0"
        >
          <ServiceArtwork service={service.slug} />
          <div className={styles.serviceBody}>
            <h3 id={`home-${service.slug}`} className={styles.serviceTitle}>{service.name}</h3>
            <p className={styles.description}>{descriptions[service.slug]}</p>
            <ul className={styles.capabilities} role="list">
              {service.capabilities.map(capability => <li key={capability}>{capability}</li>)}
            </ul>
            <Link href={`/services/${service.slug}`} className={styles.detailLink}>
              {service.linkLabel}<ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
