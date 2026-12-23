"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "@/components/site/MarketingLink";
import { usePathname } from "next/navigation";

import { BrandLogo } from "@/components/ui/BrandLogo";
import { Container } from "@/components/ui/Container";
import styles from "./HeaderNavigation.module.css";

const navigation = [
  { label: "Services", href: "/services", id: "services" },
  { label: "Work", href: "/#work", id: "work" },
  { label: "Process", href: "/#process", id: "process" },
  { label: "About", href: "/about", id: "about" },
];

function subscribeToScroll(onScroll: () => void) {
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

const isHeaderCompact = () => window.scrollY >= 32;
const isHeaderCompactOnServer = () => false;

export function HeaderNavigation({ workHref, launch = false, showBookingArrow = true }: {
  workHref: string;
  launch?: boolean;
  showBookingArrow?: boolean;
}) {
  const pathname = usePathname();
  const compact = useSyncExternalStore(subscribeToScroll, isHeaderCompact, isHeaderCompactOnServer);
  const items = launch
    ? [{ label: "Services", href: "/#services", id: "services" }]
    : navigation.map(item => item.id === "work" ? { ...item, href: workHref } : item);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const currentFor = (item: typeof navigation[number]): "page" | "location" | undefined => {
    if (pathname === item.href) return "page";
    if ((item.href === "/services" || item.href === "/work") && pathname.startsWith(`${item.href}/`)) return "location";
    if (pathname === "/" && item.href.startsWith("/#") && activeSection === item.id) return "location";
    return undefined;
  };

  useEffect(() => {
    if (!menuOpen) return;
    const dialog = menuRef.current;
    const menuButton = menuButtonRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    dialog.querySelector<HTMLAnchorElement>("a")?.focus();
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (desktop.matches) setMenuOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      menuButton?.focus({ preventScroll: true });
    };
  }, [menuOpen]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const intersectingSections = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const section = entry.target as HTMLElement;
          if (entry.isIntersecting) intersectingSections.add(section);
          else intersectingSections.delete(section);
        });

        const visibleSections = [...intersectingSections]
          .sort(
            (a, b) =>
              Math.abs(a.getBoundingClientRect().top) -
              Math.abs(b.getBoundingClientRect().top),
          );

        setActiveSection(visibleSections[0]?.id ?? null);
      },
      {
        rootMargin: "-30% 0px -60% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <header className={styles.header} data-compact={compact} data-home={pathname === "/" && !launch}>
      <Container>
        <div className={`${styles.bar} flex items-center justify-between text-white`}>
          {/* Brand */}
          <Link
            href="/"
            className="
              inline-flex min-h-11 min-w-0 items-center
              text-[13px]
              font-semibold
              uppercase
              tracking-[0.28em]
              text-white
              transition-opacity
              duration-200
              hover:opacity-75
              lg:justify-self-start
            "
          >
            <BrandLogo className="w-32 max-w-full sm:w-36" />
          </Link>

          {/* Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-9 lg:flex"
          >
            {items.map((item) => {
              const current = currentFor(item);
              const isActive = Boolean(current);

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={current}
                  className={`
                    ${styles.barLink}
                    group
                    relative
                    py-2
                    nav-text
                    transition-colors
                    duration-200
                    ${
                      isActive
                        ? "text-white"
                        : "text-white/65 hover:text-white"
                    }
                  `}
                >
                  {item.label}

                  <span
                    aria-hidden="true"
                    className={`
                      absolute
                      bottom-0
                      left-1/2
                      h-px
                      -translate-x-1/2
                      bg-[var(--accent)]
                      transition-[width,opacity]
                      duration-300
                      ease-out
                      ${
                        isActive
                          ? "w-full opacity-100"
                          : "w-0 opacity-70 group-hover:w-full group-hover:opacity-100"
                      }
                    `}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 lg:justify-self-end">
          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
            className={`${styles.menuButton} lg:hidden`}
          >
            <span aria-hidden="true" className={styles.menuIcon} />
          </button>
          {/* CTA */}
          <Link
            href="/contact" data-contact-source="header"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`${styles.barLink} ${styles.bookingLink} button-secondary
              group
              hidden lg:flex
              min-h-11
              items-center
              gap-2 sm:gap-4
              rounded-full
              border
              border-white/30
              px-3 sm:px-5
              button-text
              text-white
              hover:border-white/50
              hover:bg-white/[0.04]
              aria-[current=page]:border-[#FF8054]
              ${pathname === "/" ? "marketing-acrylic" : ""}
            `}
          >
            <span>Book a strategy call</span>

            {showBookingArrow && <span
              aria-hidden="true"
              className="button-arrow hidden sm:inline text-[var(--accent)]"
            >
              →
            </span>}
          </Link>
          </div>
        </div>
      </Container>
      <dialog
        ref={menuRef}
        id="mobile-navigation"
        aria-label="Mobile navigation"
        onCancel={(event) => { event.preventDefault(); setMenuOpen(false); }}
        onClose={() => setMenuOpen(false)}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const items = [...event.currentTarget.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
          const first = items[0];
          const last = items.at(-1);
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault(); last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault(); first?.focus();
          }
        }}
        onClick={(event) => { if (event.target === event.currentTarget) setMenuOpen(false); }}
        className={`${styles.menu} lg:hidden`}
      >
        <div className={styles.menuPanel}>
          <div className={styles.menuHeader}>
            <BrandLogo className="w-32 sm:w-36" />
            <button type="button" aria-label="Close menu" onClick={() => setMenuOpen(false)} className={styles.menuButton}>
              <span aria-hidden="true" className={`${styles.menuIcon} ${styles.closeIcon}`} />
            </button>
          </div>
          <nav aria-label="Mobile sections" className={styles.menuLinks}>
            {items.map((item) => (
              <Link key={item.id} href={item.href} aria-current={currentFor(item)} onClick={() => setMenuOpen(false)}>{item.label}</Link>
            ))}
            <Link href="/contact" data-contact-source="header" aria-current={pathname === "/contact" ? "page" : undefined} onClick={() => setMenuOpen(false)}>Book a strategy call</Link>
          </nav>
        </div>
      </dialog>
    </header>
  );
}
