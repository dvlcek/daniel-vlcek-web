"use client";

import Image from "next/image";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";

/*
  The star layers are SVGs drawn in the photo's own
  coordinate space (4000×2250), so rendering them with the photo's
  object-fit keeps them registered to the planet at every viewport.
  Stars are omitted inside the planet's disc, which lets the night
  side read as a body that occludes the sky.
*/
const fitClassName = `
  select-none
  object-contain
  object-center
  md:object-cover
  md:object-[center_8%]
  md:scale-[0.98]
`;

const POINTER_SPRING = { stiffness: 38, damping: 18, mass: 0.9 };

export function HeroBackground() {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: backgroundRef,
    offset: ["start start", "end start"],
  });

  /* =========================================================
     EARTH SCROLL MOTION

     Ease the Earth forward and down as the hero leaves view.
  ========================================================= */

  const scale = useTransform(scrollYProgress, [0, 0.55, 1], [1, 1.06, 1.14]);
  const y = useTransform(scrollYProgress, [0, 0.55, 1], [-18, 14, 64]);
  const opacity = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.96, 0.66]);
  const blur = useTransform(
    scrollYProgress,
    [0, 0.72, 1],
    ["blur(0px)", "blur(0px)", "blur(3px)"],
  );

  /* =========================================================
     POINTER DEPTH

     The near planet drifts further than the distant stars,
     which gives the scene depth without moving the copy.
  ========================================================= */

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, POINTER_SPRING);
  const smoothY = useSpring(pointerY, POINTER_SPRING);

  const planetX = useTransform(smoothX, (v) => v * -16);
  const planetY = useTransform(smoothY, (v) => v * -10);
  const starsX = useTransform(smoothX, (v) => v * -5);
  const starsY = useTransform(smoothY, (v) => v * -3);

  useEffect(() => {
    if (reduceMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
        pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
      });
    };
    const onLeave = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion, pointerX, pointerY]);

  return (
    <div
      ref={backgroundRef}
      aria-hidden="true"
      className="
        pointer-events-none
        absolute
        inset-0
        overflow-hidden
        bg-black
      "
    >
      {/* =====================================================
          EARTH AND SKY
      ===================================================== */}
      <motion.div
        className="
          absolute
          inset-0
          will-change-transform
          motion-reduce:will-change-auto
          motion-reduce:[transform:translateY(-18px)]!
          motion-reduce:opacity-100!
          motion-reduce:filter-none!
        "
        style={{
          scale,
          y,
          opacity,
          filter: blur,
          transformOrigin: "50% 66%",
        }}
      >
        <div className={`${styles.scene} absolute inset-0`}>
          {/* Planet */}
          <motion.div
            className="absolute inset-0"
            style={{ x: planetX, y: planetY }}
          >
            <div className={`${styles.planet} ${styles.earth}`}>
              <Image
                src="/images/hero/pp.jpg"
                alt=""
                fill
                preload
                draggable={false}
                sizes="(max-width: 767px) 182vw, 100vw"
                className={fitClassName}
              />
            </div>
          </motion.div>
          {/* Sky: farther than the planet in depth, painted above the opaque photo */}
          <motion.div
            className="absolute inset-0"
            style={{ x: starsX, y: starsY }}
          >
            <div className={`${styles.planet} ${styles.stars}`}>
              <Image
                src="/images/hero/stars-field.svg"
                alt=""
                fill
                unoptimized
                draggable={false}
                className={fitClassName}
              />
              <Image
                src="/images/hero/stars-glint.svg"
                alt=""
                fill
                unoptimized
                draggable={false}
                className={`${fitClassName} ${styles.glint}`}
              />
            </div>
          </motion.div>

        </div>
      </motion.div>

      {/* =====================================================
          TOP DARKENING
      ===================================================== */}
      <div
        className="
          absolute
          inset-x-0
          top-0
          h-[32%]
        "
        style={{
          background: `
            linear-gradient(
              to bottom,
              rgba(2, 5, 8, 0.62) 0%,
              rgba(2, 5, 8, 0.26) 56%,
              transparent 100%
            )
          `,
        }}
      />

      {/* =====================================================
          DARK AURA BEHIND HERO COPY

          Lowers the contrast of Earth beneath the text.
      ===================================================== */}
      <div
        className={`
          ${styles.copyShade}
          absolute
          left-1/2
          top-[15%]
          h-[430px]
          w-[980px]
          max-w-[96vw]
          -translate-x-1/2
          rounded-full
          blur-[32px]
        `}
        style={{
          background: `
            radial-gradient(
              ellipse at center,
              rgba(1, 4, 7, 0.8) 0%,
              rgba(1, 4, 7, 0.58) 34%,
              rgba(1, 4, 7, 0.26) 58%,
              rgba(1, 4, 7, 0.08) 72%,
              transparent 82%
            )
          `,
        }}
      />

      {/* =====================================================
          EDGE VIGNETTE
      ===================================================== */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse at center,
              transparent 46%,
              rgba(0,0,0,0.14) 70%,
              rgba(0,0,0,0.42) 100%
            )
          `,
        }}
      />

      {/* =====================================================
          CINEMATIC HERO → NEXT SECTION FADE
      ===================================================== */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          h-[38vh]
        "
        style={{
          background: `
            linear-gradient(
              to bottom,
              rgba(3,7,11,0) 0%,
              rgba(3,7,11,0.03) 20%,
              rgba(3,7,11,0.10) 38%,
              rgba(3,7,11,0.32) 58%,
              rgba(3,7,11,0.70) 80%,
              #03070b 100%
            )
          `,
        }}
      />

      {/* =====================================================
          VERY SUBTLE BOTTOM BLUR
      ===================================================== */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          h-[14vh]
          backdrop-blur-[2px]
        "
        style={{
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black)",
          maskImage:
            "linear-gradient(to bottom, transparent, black)",
        }}
      />
    </div>
  );
}
