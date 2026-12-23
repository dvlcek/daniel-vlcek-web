import Image from "next/image";
import Link from "@/components/site/MarketingLink";
import { DrawOnEnter } from "@/components/drawings/DrawOnEnter";
import type { ServiceSlug } from "@/content/services";
import styles from "./ServiceArtwork.module.css";

/* Covers are rendered from tools/service-covers. Each one shows something Daniel built, and the caption links to it. */
const artwork = {
  "custom-software": {
    src: "/images/services/business-dashboard.webp",
    alt: "A business dashboard with projects, sales pipeline, automation runs and servers, and the client’s view of one project on a phone",
    caption: <>Based on <Link href="/work/vlko-business-os">VLKO Business OS</Link>, with example data</>,
  },
  "automation-ai": {
    src: "/images/services/ai-workflow.webp",
    alt: "Emails, web forms, documents and calls flow into one AI step. Clear cases update the CRM, draft a reply and assign a task. A missing deadline waits for a person to decide",
    caption: <>Example workflow. See one I built: <Link href="/work/ai-automation-systems">Lead Intelligence</Link></>,
  },
  "web-development": {
    src: "/images/services/online-store.webp",
    alt: "A website on a laptop and a phone, with an online order being paid and confirmed",
    caption: <>Example design. Live client sites: <Link href="/work/mini-sklady">Mini Sklady</Link> and <Link href="/work/pokracuj-studio">Pokračuj Studio</Link></>,
  },
} satisfies Record<ServiceSlug, { src: string; alt: string; caption: React.ReactNode }>;

/* Light runs along the connections drawn in ai-workflow. Coordinates match tools/service-covers/covers.html. */
const pulses = [
  ...["M256 114C323 114 323 240 390 240", "M256 258C323 258 323 290 390 290", "M256 402C323 402 323 335 390 335", "M256 546C323 546 323 385 390 385"]
    .map((path, index) => ({ path, delay: index * 180 })),
  ...["M650 240C748 240 748 114 846 114", "M650 295C748 295 748 238 846 238", "M650 345C748 345 748 362 846 362"]
    .map((path, index) => ({ path, delay: 1100 + index * 180 })),
  { path: "M520 468V530", delay: 1300 },
  { path: "M712 686C779 686 779 620 846 620", delay: 2000 },
];

function WorkflowPulses() {
  return (
    <DrawOnEnter>
      <svg className={styles.pulses} viewBox="0 0 1200 800" fill="none" aria-hidden="true" focusable="false">
        {pulses.map(({ path, delay }) => (
          <path key={path} d={path} pathLength="1" style={{ "--pulse-delay": `${delay}ms` } as React.CSSProperties} />
        ))}
      </svg>
    </DrawOnEnter>
  );
}

export function ServiceArtwork({ service }: { service: ServiceSlug }) {
  const { src, alt, caption } = artwork[service];

  return (
    <figure className={styles.artwork} data-service-artwork={service}>
      <div className={styles.frame}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1280px) 670px, (min-width: 1024px) 55vw, calc(100vw - 40px)"
          className={styles.image}
        />
        {service === "automation-ai" ? <WorkflowPulses /> : null}
      </div>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}
