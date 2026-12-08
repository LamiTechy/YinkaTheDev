"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Wordmark } from "@/components/Wordmark";
import { LagosClock } from "@/components/LagosClock";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import { getLenis, lockScroll, unlockScroll } from "@/lib/lenis";

const MENU_LINKS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.055, delayChildren: 0.08 },
  },
  exit: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
};

const item = {
  hidden: { y: 44, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: { y: 20, opacity: 0, transition: { duration: 0.3 } },
};

export function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      if (open) return;
      if (y > lastY + 6 && y > 140) setHidden(true);
      else if (y < lastY - 6 || y < 80) setHidden(false);
      lastY = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    if (open) {
      lockScroll();
      firstLinkRef.current?.focus({ preventScroll: true });
    } else {
      unlockScroll();
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  };

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
    unlockScroll();
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(href, { duration: 1.3, offset: -10, force: true });
    } else {
      document.querySelector(href)?.scrollIntoView({ block: "start" });
    }
    window.history.pushState(null, "", href);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 transition-transform duration-500 ease-out",
          open ? "z-[70]" : "z-50",
          hidden && !open && "-translate-y-full",
        )}
      >
        <div className="mx-auto max-w-[1500px] px-4 pt-3 md:px-8 md:pt-4">
          <div
            className={cn(
              "flex items-center justify-between gap-4 rounded-[6px] px-3 py-2.5 transition-colors duration-300 md:px-4",
              scrolled || open ? "glass-strong" : "border border-transparent",
            )}
          >
            <a
              href="#top"
              onClick={(event) => handleLinkClick(event, "#top")}
              className="rounded-[3px] py-1"
              aria-label={`${profile.brand} — back to top`}
            >
              <Wordmark className="text-[15px] md:text-[17px]" />
            </a>

            <div className="flex items-center gap-3 md:gap-5">
              <LagosClock className="hidden text-[11px] sm:inline" />

              <button
                ref={menuButtonRef}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="site-menu"
                className="group flex items-center gap-2 rounded-[4px] border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-ink transition-colors hover:border-accent/50 hover:text-accent"
              >
                {open ? "Close" : "Menu"}
                <span
                  className="flex h-2.5 w-2.5 flex-col justify-between"
                  aria-hidden
                >
                  <span
                    className={cn(
                      "h-px w-full bg-current transition-transform duration-300",
                      open && "translate-y-[5px] rotate-45",
                    )}
                  />
                  <span
                    className={cn(
                      "h-px w-full bg-current transition-transform duration-300",
                      open && "-translate-y-[5px] -rotate-45",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            className="fixed inset-0 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <button
              type="button"
              className="absolute inset-0 cursor-default bg-void/92 backdrop-blur-2xl"
              aria-label="Close menu"
              onClick={closeMenu}
              tabIndex={-1}
            />

            <motion.div
              className="relative flex h-full flex-col overflow-y-auto px-5 pb-8 pt-24 md:px-10 md:pt-28"
              variants={container}
              initial="hidden"
              animate="show"
              exit="exit"
            >
              <nav aria-label="Primary">
                <ul className="flex flex-col">
                  {MENU_LINKS.map((link, index) => (
                    <motion.li key={link.href} variants={item}>
                      <a
                        ref={index === 0 ? firstLinkRef : undefined}
                        href={link.href}
                        onClick={(event) => handleLinkClick(event, link.href)}
                        className="group flex items-baseline gap-4 border-b border-white/8 py-3.5 md:py-5"
                      >
                        <span className="font-mono text-[11px] text-accent">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-[clamp(2.1rem,8vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink transition-colors duration-300 group-hover:text-accent">
                          {link.label}
                        </span>
                        <span className="ml-auto font-mono text-xs text-ash transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent">
                          ↗
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                variants={item}
                className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-10"
              >
                <div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-mono text-sm text-ink underline decoration-accent decoration-1 underline-offset-4 hover:text-accent"
                  >
                    {profile.email}
                  </a>
                  <p className="mt-2 font-mono text-[11px] text-ash">
                    {profile.location}
                  </p>
                </div>

                <div className="flex flex-wrap gap-5">
                  {profile.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-mono text-[11px] text-ash underline decoration-white/20 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>

                <LagosClock className="text-[11px]" />
              </motion.div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
