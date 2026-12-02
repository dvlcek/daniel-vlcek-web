"use client";

import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { createPageTransition, isMarketingPath } from "./page-transition";
import { MarketingSiteMotion } from "./MarketingReveal";
import styles from "./MarketingPageTransition.module.css";

const subscribe = () => () => {};

export function MarketingPageTransition() {
  const pathname = usePathname();
  // A dynamic work 404 can resolve a different pathname during hydration.
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  return hydrated && pathname && isMarketingPath(pathname) ? <MarketingMotion pathname={pathname} /> : null;
}

function MarketingMotion({ pathname }: { pathname: string }) {
  const cover = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const previous = useRef<string | null>(null);
  const controller = useRef<ReturnType<typeof createPageTransition> | null>(null);

  useLayoutEffect(() => {
    if (!cover.current || !mark.current || typeof Element.prototype.getAnimations !== "function" ||
        typeof Element.prototype.animate !== "function") return;
    const instance = createPageTransition(cover.current, mark.current);
    controller.current = instance;
    return () => { instance.dispose(); controller.current = null; previous.current = null; };
  }, []);

  useLayoutEffect(() => {
    if (previous.current !== null) controller.current?.commit(previous.current, pathname);
    previous.current = pathname;
  }, [pathname]);

  return (
    <>
      <div ref={cover} className={styles.cover} aria-hidden="true">
        <span ref={mark} className={styles.mark} />
      </div>
      <MarketingSiteMotion pathname={pathname} coverRef={cover} />
    </>
  );
}
