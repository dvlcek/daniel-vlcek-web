import Link from "@/components/site/MarketingLink";
import Image from "next/image";

import { HeroBackground } from "@/components/sections/hero/HeroBackground";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";
import styles from "./Hero.module.css";

/* =========================================================
   TECHNOLOGY LOGOS
   Only technologies confirmed in Daniel's delivered or
   operated work (owner confirmation, 2026-12-20).
========================================================= */

const technologies = [
  {
    name: "Google",
    src: "/images/brands/google-wordmark.svg",
    width: 76,
    height: 25,
    imageClassName: "h-[20px] sm:h-[22px]",
  },
  {
    name: "OpenAI",
    src: "/images/brands/openai-wordmark.svg",
    width: 1604,
    height: 718,
    imageClassName: "h-[45px] sm:h-[50px]",
  },
  {
    name: "Stripe",
    src: "/images/brands/stripe-wordmark.svg",
    width: 468,
    height: 223,
    imageClassName: "h-[29px] sm:h-[32px]",
  },
  {
    name: "AWS",
    src: "/images/brands/aws-wordmark.svg",
    width: 128,
    height: 128,
    imageClassName: "h-[40px] sm:h-[45px]",
  },
  {
    name: "Hetzner",
    src: "/images/brands/hetzner-wordmark.svg",
    width: 181,
    height: 22,
    imageClassName: "h-[12px] sm:h-[13px]",
  },
  {
    name: "n8n",
    src: "/images/brands/n8n-logo-white.svg",
    width: 296,
    height: 80,
    imageClassName: "h-[23px] sm:h-[26px]",
  },
] as const;

type HeroProps = {
  workHref?: string;
};

/* =========================================================
   HERO
========================================================= */

export function Hero({
  workHref = "/#work",
}: HeroProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="
        relative
        isolate
        flex
        md:min-h-[100svh]
        flex-col
        overflow-hidden
        bg-[#020609]
        text-white
      "
    >
      <HeroBackground />

      {/* ==================================================
          MAIN CONTENT
      ================================================== */}

      <Container
        className="
          relative
          z-10
          flex
          flex-1
          flex-col
          justify-center
        "
      >
        <div
          className={`
            ${styles.content}
            mx-auto
            w-full
            max-w-[960px]
            pb-[clamp(2.5rem,5svh,4rem)]
            pt-[clamp(7.5rem,15svh,10rem)]
            text-center
          `}
        >
          {/* Positioning */}

          <p
            className={`
              ${styles.eyebrow}
              eyebrow
              mb-6
              text-white/75
              sm:mb-7
            `}
          >
            {siteConfig.focus}
          </p>

          {/* Headline */}

          <h1
            id="hero-heading"
            className={`display-heading text-balance ${styles.heading}`}
          >
            I build software that
            <br className="hidden md:block" />
            {" "}
            <span className="text-[var(--marketing-accent)]">
              does the work for you.
            </span>
          </h1>

          {/* Supporting copy */}

          <p
            className={`
              ${styles.copy}
              section-copy
              intro-gap
              mx-auto
              max-w-[650px]
              text-pretty
              text-white/80
            `}
            style={{
              textShadow:
                "0 3px 16px rgba(0,0,0,0.82)",
            }}
          >
            Custom apps, websites, automation and AI, built around how your business works. I design it, build it and keep improving it as you grow.
          </p>

          {/* Primary actions */}

          <div
            className={`
              ${styles.actions}
              action-gap
              flex
              flex-col
              items-center
              justify-center
              gap-3
              sm:flex-row
            `}
          >
            <Link
              href="/contact"
              data-contact-source="hero"
              className="
                button-primary
                button-accent
                button-size
                button-text
                group
                inline-flex
                items-center
                justify-center
                rounded-full
                bg-[var(--marketing-accent)]
              "
            >
              <span>Book a strategy call</span>

              <span
                aria-hidden="true"
                className="button-arrow"
              >
                →
              </span>
            </Link>

            <Link
              href={workHref}
              className="
                button-secondary
                marketing-acrylic
                button-size
                button-text
                inline-flex
                items-center
                justify-center
                rounded-full
                hover:text-white
              "
            >
              View my work
            </Link>
          </div>

          <p className={styles.note}>Free 30-minute call. No obligation.</p>
        </div>
      </Container>

      {/* ==================================================
          TECHNOLOGY STRIP
      ================================================== */}

      <div
        className={`
          ${styles.technology}
          relative
          z-20
          mt-auto
          pb-7
          pt-6
          sm:pb-8
        `}
      >
        {/* Background transition */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-x-0
            bottom-0
            h-[230px]
            bg-gradient-to-t
            from-[#020609]
            via-[#020609]/70
            to-transparent
          "
        />

        <Container className="relative">
          <div className={styles.technologyInner}>

            {/* Label */}

            <p
              className={`
                ${styles.technologyLabel}
                eyebrow
                mb-5
                text-center
                text-white/60
                sm:mb-6
              `}
            >
              Technologies I build with
            </p>

            {/* Technology logos */}

            <ul
              aria-label="Technologies I build with"
              className={`
                ${styles.logos}
                mx-auto
                flex
                max-w-[860px]
                flex-wrap
                items-center
                justify-center
                gap-x-9
                gap-y-4
                sm:gap-x-8
                lg:gap-x-12
                lg:flex-nowrap
                lg:justify-between
              `}
            >
              {technologies.map((technology) => (
                <li
                  key={technology.name}
                  className="
                    flex
                    h-[52px]
                    min-w-[78px]
                    items-center
                    justify-center
                    sm:min-w-[90px]
                  "
                >
                  <Image
                    src={technology.src}
                    alt={technology.name}
                    width={technology.width}
                    height={technology.height}
                    unoptimized
                    draggable={false}
                    loading="eager"
                    decoding="async"
                    className={`
                      block
                      w-auto
                      max-w-[118px]
                      select-none
                      object-contain
                      opacity-[0.62]
                      ${technology.imageClassName}
                    `}
                    style={{
                      filter: "brightness(0) invert(1)",
                    }}
                  />
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </div>
    </section>
  );
}
