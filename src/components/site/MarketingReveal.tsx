"use client";

import { useEffect, type RefObject } from "react";
import { isMarketingPath } from "./page-transition";

/* One motion language with the hero: content settles into place and comes into
   focus. Expo ease-out, starting from an already-legible state. */
const ease = "cubic-bezier(.16, 1, .3, 1)";
const presets = {
  heading: { y: 22, opacity: .22, blur: 6, duration: 950 },
  subheading: { y: 12, opacity: .35, blur: 3, duration: 760 },
  intro: { y: 14, opacity: .25, blur: 3, duration: 820 },
  value: { y: 16, opacity: .25, blur: 0, duration: 780 },
  service: { y: 26, opacity: .2, blur: 0, duration: 980 },
  project: { y: 26, opacity: .2, blur: 0, duration: 980 },
  portrait: { y: 18, opacity: .3, blur: 4, duration: 1100 },
  step: { y: 14, opacity: .25, blur: 0, duration: 760 },
  detail: { y: 8, opacity: .35, blur: 0, duration: 600 },
  closing: { y: 22, opacity: .22, blur: 6, duration: 950 },
  footer: { y: 0, opacity: .5, blur: 0, duration: 700 },
} as const;
/** Elements that enter together cascade in reading order. */
const STAGGER_MS = 80;
const STAGGER_MAX = 5;
type Preset = keyof typeof presets;
const marked = "[data-marketing-reveal]";
/** A hover colour transition under the pointer must not cancel an entrance. */
const paintOnly = (animation: Animation) => typeof CSSTransition !== "undefined" &&
  animation instanceof CSSTransition && /color$/.test(animation.transitionProperty);
const excluded = 'form, dialog, [role="dialog"], [role="alertdialog"], [role="listbox"], [role="tablist"], [role="tabpanel"], details, nav, #booking, [data-motion="off"], [inert], [hidden], [aria-hidden="true"]';

/** Legacy section markers are retained for compatibility, but no longer create observers. */
export function MarketingReveal() { return null; }

/** Mounted once in the persistent public page transition component. */
export function MarketingSiteMotion({ pathname, coverRef }: {
  pathname: string | null;
  coverRef: RefObject<HTMLDivElement | null>;
}) {
  useEffect(() => {
    if (!pathname || !isMarketingPath(pathname) || typeof IntersectionObserver === "undefined" ||
        typeof MutationObserver === "undefined" || typeof Element.prototype.animate !== "function" ||
        typeof Element.prototype.getAnimations !== "function") return;
    const completed = new WeakSet<HTMLElement>();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px)");
    const legal = /^\/(legal|privacy|cookies)(\/|$)/.test(pathname);
    const home = pathname === "/";
    const pending = new Map<HTMLElement, Preset>();
    const active = new Map<HTMLElement, Animation>();
    const waiting = new Map<HTMLElement, Preset>();
    let frame = 0;
    let observer: IntersectionObserver | null = null;
    const covered = () => coverRef.current?.dataset.active === "true";

    function blocked(el: HTMLElement) {
      return !el.isConnected || !!el.closest(excluded) ||
        (home && (!!el.closest('#hero, section[aria-labelledby="hero-heading"]') || (el.matches('h1')) ||
          (!!el.closest('#system') && !el.matches('h2'))));
    }
    function play(el: HTMLElement, key: Preset, stagger = 0) {
      if (completed.has(el)) return;
      pending.delete(el); waiting.delete(el); observer?.unobserve(el);
      completed.add(el);
      if (reduced.matches || document.hidden || blocked(el) || el.contains(document.activeElement)) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height || rect.bottom <= 0 || rect.top >= innerHeight) return;
      // Do not stack on another animation or change the geometry of interactive containers.
      for (let node: HTMLElement | null = el; node && node !== document.body; node = node.parentElement) {
        if (node.getAnimations().some(a => (a.playState === 'running' || a.pending) && !paintOnly(a))) return;
      }
      const style = getComputedStyle(el), opacity = Number(style.opacity);
      if (!Number.isFinite(opacity) || opacity <= 0 || style.visibility !== 'visible') return;
      const preset = presets[key];
      const y = mobile.matches ? Math.min(preset.y, 7) : preset.y;
      const canMove = y > 0 && style.transform === 'none' && (!style.translate || style.translate === 'none') &&
        style.position !== 'fixed' && style.position !== 'sticky';
      const canBlur = preset.blur > 0 && style.filter === 'none';
      const frames: Keyframe[] = [
        {
          opacity: opacity * preset.opacity,
          ...(canMove ? { translate: `0 ${y}px` } : {}),
          ...(canBlur ? { filter: `blur(${preset.blur}px)` } : {}),
        },
        { opacity, ...(canMove ? { translate: '0 0' } : {}), ...(canBlur ? { filter: 'blur(0px)' } : {}) },
      ];
      const isService = key === "service";
      // Explicit group delays win; otherwise use the batch cascade position.
      const explicit = el.dataset.marketingRevealDelay;
      const delay = isService && mobile.matches ? 0 : explicit !== undefined ? Number(explicit) || 0 : stagger * (mobile.matches ? STAGGER_MS / 2 : STAGGER_MS);
      const animation = el.animate(frames, {
        duration: mobile.matches ? Math.min(preset.duration, 720) : preset.duration,
        easing: ease,
        ...(delay ? { delay, fill: "backwards" } : {}),
      });
      active.set(el, animation);
      if (isService) {
        el.style.setProperty("--service-motion-delay", `${delay}ms`);
        el.setAttribute("data-service-revealing", "");
        observer?.observe(el);
      }
      const forget = () => {
        if (active.get(el) === animation) active.delete(el);
        if (isService) {
          observer?.unobserve(el);
          el.removeAttribute("data-service-revealing");
          el.style.removeProperty("--service-motion-delay");
        }
      };
      animation.onfinish = forget; animation.oncancel = forget;
    }
    function enter(el: HTMLElement, key: Preset, stagger = 0) {
      if (covered()) { observer?.unobserve(el); pending.delete(el); waiting.set(el, key); }
      else play(el, key, stagger);
    }
    function flush() {
      if (covered()) return;
      for (const [el, key] of waiting) play(el, key);
    }
    function register(el: HTMLElement, key: Preset) {
      if (blocked(el) || completed.has(el) || pending.has(el) || waiting.has(el)) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height || rect.bottom <= 0) return;
      if (rect.top < innerHeight) {
        // Initial visible content stays readable; only the page title gets an entrance.
        if (el.matches('h1') && !home) enter(el, key);
        else if (covered()) enter(el, key);
        else completed.add(el);
        return;
      }
      pending.set(el, key); observer?.observe(el);
    }
    function scan() {
      frame = 0;
      if (reduced.matches || document.hidden || !observer) return;
      for (const el of pending.keys()) if (!el.isConnected) { observer.unobserve(el); pending.delete(el); }
      for (const el of waiting.keys()) if (!el.isConnected) waiting.delete(el);
      for (const [el, animation] of active) if (!el.isConnected) animation.cancel();
      const roots = document.querySelectorAll<HTMLElement>('main, [role="main"]');
      for (const root of roots) {
        // Explicit groups retain their original motion presets. Intro/closing animate just the title.
        if (!legal) for (const el of root.querySelectorAll<HTMLElement>(marked)) {
          const key = el.dataset.marketingReveal as Preset;
          if (!Object.prototype.hasOwnProperty.call(presets, key) || el.parentElement?.closest(marked)) continue;
          const title = (key === 'intro' || key === 'closing') ? el.querySelector<HTMLElement>('h1,h2') : null;
          register(title ?? el, title ? 'heading' : key);
          if (title) for (const copy of el.querySelectorAll<HTMLElement>(':scope > p')) register(copy, 'intro');
        }
        for (const el of root.querySelectorAll<HTMLElement>(legal ? 'h1,h2' : 'h1,h2,h3,figure')) {
          const group = el.closest<HTMLElement>(marked);
          if (!legal && group && group !== el && !['intro','closing'].includes(group.dataset.marketingReveal ?? '')) continue;
          if (el.matches('figure') && el.querySelector(marked)) continue;
          register(el, el.matches('h1,h2') ? 'heading' : el.matches('h3') ? 'subheading' : 'project');
        }
      }
      const footer = document.querySelector<HTMLElement>('footer:not(main footer)');
      if (footer && !legal) register(footer, 'footer');
      flush();
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(scan); }
    function cancelAll() {
      if (frame) cancelAnimationFrame(frame); frame = 0;
      observer?.disconnect(); observer = null;
      pending.clear(); waiting.clear();
      for (const animation of active.values()) animation.cancel();
      active.clear();
    }
    function start() {
      cancelAll();
      if (reduced.matches || document.hidden) return;
      observer = new IntersectionObserver(entries => {
        const entering: { el: HTMLElement; key: Preset; top: number; left: number }[] = [];
        for (const entry of entries) {
          const el = entry.target as HTMLElement, key = pending.get(el);
          if (entry.isIntersecting && key) {
            entering.push({ el, key, top: Math.round(entry.boundingClientRect.top / 24), left: entry.boundingClientRect.left });
          }
          if (!entry.isIntersecting && el.hasAttribute("data-service-revealing")) active.get(el)?.cancel();
        }
        entering.sort((a, b) => a.top - b.top || a.left - b.left);
        entering.forEach(({ el, key }, index) => enter(el, key, Math.min(index, STAGGER_MAX)));
      }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
      schedule();
    }
    const changes = new MutationObserver(records => {
      if (records.some(r => [...r.addedNodes, ...r.removedNodes].some(n => n.nodeType === Node.ELEMENT_NODE))) schedule();
    });
    changes.observe(document.body, { childList: true, subtree: true });
    const coverChanges = new MutationObserver(flush);
    if (coverRef.current) coverChanges.observe(coverRef.current, { attributes: true, attributeFilter: ['data-active'] });
    function onInteraction(event: Event) {
      if (!(event.target instanceof Node)) return;
      for (const [el, animation] of active) if (el.contains(event.target)) animation.cancel();
    }
    start();
    reduced.addEventListener('change', start);
    document.addEventListener('visibilitychange', start);
    document.addEventListener('focusin', onInteraction);
    document.addEventListener('pointerdown', onInteraction, { passive: true });
    return () => {
      cancelAll(); changes.disconnect(); coverChanges.disconnect();
      reduced.removeEventListener('change', start);
      document.removeEventListener('visibilitychange', start);
      document.removeEventListener('focusin', onInteraction);
      document.removeEventListener('pointerdown', onInteraction);
    };
  }, [pathname, coverRef]);

  // Pointer light: [data-pointer-light] surfaces receive --pointer-x/--pointer-y.
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;
    let frame = 0;
    let last: PointerEvent | null = null;
    const update = () => {
      frame = 0;
      const target = last?.target;
      if (!last || !(target instanceof Element)) return;
      const surface = target.closest<HTMLElement>("[data-pointer-light]");
      if (!surface) return;
      const rect = surface.getBoundingClientRect();
      surface.style.setProperty("--pointer-x", `${last.clientX - rect.left}px`);
      surface.style.setProperty("--pointer-y", `${last.clientY - rect.top}px`);
    };
    const onMove = (event: PointerEvent) => {
      last = event;
      if (!frame) frame = requestAnimationFrame(update);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
