import Image from "next/image";
import styles from "./DanielPortrait.module.css";

export function DanielPortrait({ priority = false }: { priority?: boolean }) {
  return (
    <figure className={styles.profile} data-marketing-reveal="portrait">
      <div className={styles.portrait}>
        <Image
          src="/images/about/daniel-portrait-dark.png"
          alt="Portrait of Daniel VLKO"
          fill
          sizes="(max-width: 459px) calc(100vw - 40px), 420px"
          preload={priority}
          className={styles.image}
        />
      </div>
      <figcaption className={styles.identity}>
        <p>Daniel VLKO</p>
        <p>Founder, VLKO Ventures <span aria-hidden="true">·</span> Vienna, Austria</p>
      </figcaption>
    </figure>
  );
}
