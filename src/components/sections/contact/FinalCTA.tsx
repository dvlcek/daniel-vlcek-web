import Image from "next/image";
import Link from "@/components/site/MarketingLink";
import { ArrowRight } from "lucide-react";

import { MarketingReveal } from "@/components/site/MarketingReveal";
import { Container } from "@/components/ui/Container";
import { IntelligentSystemsPattern } from "@/components/pages/IntelligentSystemsPattern";
import styles from "./FinalCTA.module.css";

export function FinalCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="closing-heading"
      className={styles.section}
    >
      <IntelligentSystemsPattern placement="faqLeft" tone="dark" fade="out" />
      <IntelligentSystemsPattern placement="faqRight" tone="dark" fade="out" />
      <MarketingReveal />
      <Container className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.content} data-marketing-reveal="closing">

            <h2
              id="closing-heading"
              className={`section-heading ${styles.heading}`}
            >
              Let’s fix what{" "}
              <span>slows you down.</span>
            </h2>

            <p className={styles.description}>
              Bring one problem your team faces every week, or an idea you want to
              build. Together we’ll find the best place to start.
            </p>

            <div className={styles.actions}>
              <Link
                href="/contact#booking"
                data-contact-source="final-cta"
                className={styles.primary}
              >
                <span>Book a strategy call</span>

                <ArrowRight
                  size={18}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </Link>

              <a
                href="mailto:hello@danielvlko.com"
                className={styles.email}
              >
                hello@danielvlko.com
              </a>
            </div>
            <p className={styles.note}>Free 30-minute call. No obligation.</p>

          </div>
        </div>
      </Container>

      <div
        className={styles.visual}
        aria-hidden="true"
      >
        <Image
          src="/images/hero/pp.jpg"
          alt=""
          fill
          sizes="(max-width: 767px) 100vw, 66vw"
          className={styles.image}
        />
      </div>
    </section>
  );
}
