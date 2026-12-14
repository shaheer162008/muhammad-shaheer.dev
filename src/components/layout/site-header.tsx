"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { mainNavLinks, siteConfig } from "@/data/site";
import { EASE_OUT } from "@/components/motion/motion-provider";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { PillLink } from "@/components/ui/button";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
  MenuIcon,
} from "@/components/ui/icons";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md"
          : "border-b border-[var(--border)]/40 bg-[var(--bg)]/80 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="inline-flex min-h-[48px] items-center font-display text-[18px] font-bold tracking-[-0.03em] text-[var(--text)] transition-opacity hover:opacity-90"
        >
          <span>{siteConfig.brandLeft}</span>
          <span className="text-[var(--accent)]">{siteConfig.brandRight}</span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {mainNavLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                data-active={isActive}
                className={`nav-link-underline inline-flex min-h-[48px] items-center text-[14px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--text)]"
                    : "text-[var(--text-body)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          <PillLink href="/contact" variant="primary" className="ml-2 px-5">
            <span>Hire me</span>
            <ArrowUpRightIcon className="h-4 w-4" />
          </PillLink>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-12 w-12 items-center justify-center bg-transparent text-[var(--text)] transition-colors hover:text-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] md:hidden"
        >
          {mobileOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="overflow-hidden border-t border-[var(--border)] bg-[var(--bg)] md:hidden"
          >
            <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-5 py-4 sm:px-8">
              {mainNavLinks.map((item, idx) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: idx * 0.035,
                      ease: EASE_OUT,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl px-3 text-[16px] font-medium transition-colors ${
                        isActive
                          ? "bg-[var(--surface)] text-[var(--accent)]"
                          : "text-[var(--text-label)] hover:bg-[var(--surface)] hover:text-[var(--text)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <ArrowRightIcon className="h-4 w-4 text-[var(--accent)]" />
                      ) : null}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="pt-3">
                <PillLink
                  href="/contact"
                  variant="primary"
                  magnetic={false}
                  className="w-full"
                >
                  <span onClick={() => setMobileOpen(false)}>Hire me</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </PillLink>
              </div>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      {/* Scroll progress indicator flush underneath the navbar */}
      <ScrollProgress />
    </header>
  );
}
