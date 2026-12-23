import { Container } from "@/components/ui/Container";
import { DroppedEnquiry, RepeatedEntry, SplitRecord } from "./BusinessValueArtwork";
import { BusinessValueVisual } from "./BusinessValueVisual";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import patternStyles from "@/components/pages/IntelligentSystemsPattern.module.css";
import styles from "./BusinessValue.module.css";

const points = [
  {
    title: "Your customer data is scattered.",
    description: "Some of it is in spreadsheets, some in emails and some in people’s heads. Bring it together in one place.",
    Artwork: SplitRecord,
  },
  {
    title: "The same data gets typed again.",
    description: "Your team copies orders into invoices, then invoices into reports. With connected tools, you enter it once.",
    Artwork: RepeatedEntry,
  },
  {
    title: "New enquiries get lost.",
    description: "Nobody replies in time, and the customer goes elsewhere. A simple workflow sends each one to the right person.",
    Artwork: DroppedEnquiry,
  },
] as const;

export function BusinessValue() {
  return (
    <section id="business-value" aria-labelledby="business-value-heading" className={`${styles.section} ${patternStyles.surfaceDark}`}>
      <IntelligentSystemsPattern placement="services" tone="dark" fade="in" />
      <Container className={styles.container}>
        <header data-marketing-reveal="value">
          <h2 id="business-value-heading" className={styles.heading}>
            Your tools don’t talk. <span>Your company pays for it.</span>
          </h2>
        </header>
        <ul className={styles.points} role="list">
          {points.map(({ title, description, Artwork }) => (
            <li key={title} className={styles.panel} data-marketing-reveal="value">
              <BusinessValueVisual><Artwork /></BusinessValueVisual>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.description}>{description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
