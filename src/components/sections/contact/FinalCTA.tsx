import Image from "next/image";
import Link from "@/components/site/MarketingLink";
import { ArrowRight } from "lucide-react";

import { MarketingReveal } from "@/components/site/MarketingReveal";
import { Container } from "@/components/ui/Container";
import styles from "./FinalCTA.module.css";

export function FinalCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="closing-heading"
      className={styles.section}
    >
      <MarketingReveal />
      <Container className={styles.container}>
        <div className={styles.layout}>
          <div className={styles.content} data-marketing-reveal="closing">

            <h2
              id="closing-heading"
              className={`section-heading ${styles.heading}`}
            >
              Let&apos;s talk about{" "}
              <span>what you need.</span>
            </h2>

            <p className={styles.description}>
              Tell me what you want to build or what keeps slowing your team
              down. We&apos;ll use the call to work out where to start.
            </p>

            <div className={styles.actions}>
              <Link
                href="/contact#booking"
                data-contact-source="final-cta"
                className={styles.primary}
              >
                <span>Book a free 30-minute call</span>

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
