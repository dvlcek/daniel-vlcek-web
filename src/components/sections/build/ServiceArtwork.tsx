import Image from "next/image";
import type { ServiceSlug } from "@/content/services";
import styles from "./ServiceArtwork.module.css";

const artwork = {
  "web-development": {
    src: "/images/services/web.webp",
    alt: "Website designs shown on desktop, laptop and phone",
  },
  "custom-software": {
    src: "/images/services/business-build.webp",
    alt: "Illustration of a business dashboard with sales and operations views",
  },
  "automation-ai": {
    src: "/images/services/ai-build.webp",
    alt: "Illustration of connected tools and business automation workflows",
  },
} satisfies Record<ServiceSlug, { src: string; alt: string }>;

export function ServiceArtwork({ service }: { service: ServiceSlug }) {
  const { src, alt } = artwork[service];

  return (
    <figure className={styles.artwork} data-service-artwork={service}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1280px) 384px, (min-width: 768px) 33vw, (min-width: 640px) calc(100vw - 66px), calc(100vw - 42px)"
        className={styles.image}
      />
    </figure>
  );
}
