"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Phone } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  STUDIO_INFO,
  WHATSAPP_MESSAGES,
  getWhatsAppUrl,
} from "@/data/studioData";

type NavLink = { label: string; href: string };
type NavGroup = { label: string; children: NavLink[] };
type NavItem = NavLink | NavGroup;

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Studio", href: "/studio" },
  {
    label: "Props",
    children: [
      { label: "Backdrops", href: "/backdrops" },
      { label: "Props", href: "/props" },
      { label: "Podcast", href: "/podcast" },
    ],
  },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const isGroup = (item: NavItem): item is NavGroup => "children" in item;

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IN: [number, number, number, number] = [0.4, 0, 1, 1];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative flex h-5 w-6 flex-col items-center justify-center">
      <motion.span
        animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }}
        transition={{ duration: 0.25, ease: EASE_OUT }}
        className="absolute h-[1.5px] w-5 bg-current"
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0.4 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.18, ease: EASE_OUT }}
        className="absolute h-[1.5px] w-5 bg-current"
      />
      <motion.span
        animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }}
        transition={{ duration: 0.25, ease: EASE_OUT }}
        className="absolute h-[1.5px] w-5 bg-current"
      />
    </span>
  );
}

function NavDropdown({
  group,
  pathname,
}: {
  group: NavGroup;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const active = group.children.some((c) => c.href === pathname);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`font-tech relative flex items-center gap-1 py-1 text-[11px] uppercase tracking-[0.14em] transition-colors duration-150 ${
          active || open
            ? "text-[#F5F5F5]"
            : "text-[#C0C0C0] hover:text-[#F5F5F5]"
        }`}
      >
        {group.label}
        <ChevronDown
          className={`h-3 w-3 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
        {active && (
          <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#E10600]" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: EASE_OUT } }}
            exit={{ opacity: 0, y: -4, transition: { duration: 0.12, ease: EASE_IN } }}
            className="absolute left-1/2 top-full -translate-x-1/2 pt-3"
          >
            <div className="min-w-[170px] border border-[#474746] bg-[#1C1C1C] py-2 shadow-xl shadow-black/40">
              {group.children.map((child) => {
                const childActive = pathname === child.href;
                return (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={() => setOpen(false)}
                    aria-current={childActive ? "page" : undefined}
                    className={`font-tech flex items-center gap-2 px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] transition-colors duration-150 ${
                      childActive
                        ? "text-[#F5F5F5]"
                        : "text-[#C0C0C0] hover:bg-[#262626] hover:text-[#F5F5F5]"
                    }`}
                  >
                    <span
                      className={`h-[2px] w-2 ${
                        childActive ? "bg-[#E10600]" : "bg-[#474746]"
                      }`}
                    />
                    {child.label}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const solidHeader = !isHome || scrolled;

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={`fixed inset-x-0 top-0 z-40 h-16 transition-colors duration-200 sm:h-20 ${
          solidHeader
            ? "border-b border-[#474746] bg-[#1C1C1C] text-[#F5F5F5]"
            : "bg-gradient-to-b from-[#1C1C1C]/90 via-[#1C1C1C]/45 to-transparent text-[#F5F5F5]"
        }`}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
          {/* Brand Wordmark */}
          <Link
            href="/"
            className="flex flex-col justify-center leading-none"
            aria-label="Air Studios Rental Space Home"
          >
            <span className="font-editorial text-lg font-bold tracking-[-0.02em] text-[#F5F5F5] sm:text-xl">
              AIR STUDIOS
            </span>
            <span className="font-tech mt-1 text-[9px] uppercase tracking-[0.18em] text-[#C0C0C0]">
              SALEM // RENTAL SPACE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {NAV_ITEMS.map((route) => {
              if (isGroup(route)) {
                return (
                  <NavDropdown
                    key={route.label}
                    group={route}
                    pathname={pathname}
                  />
                );
              }
              const active = pathname === route.href;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  aria-current={active ? "page" : undefined}
                  className={`font-tech relative py-1 text-[11px] uppercase tracking-[0.14em] transition-colors duration-150 ${
                    active
                      ? "text-[#F5F5F5]"
                      : "text-[#C0C0C0] hover:text-[#F5F5F5]"
                  }`}
                >
                  {route.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#E10600]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right CTA & Animated Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 bg-[#E10600] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors duration-150 hover:bg-[#B80500] sm:inline-flex"
            >
              <span>Book Your Slot</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={mobileOpen}
              className="relative z-50 inline-flex h-10 w-10 items-center justify-center text-[#F5F5F5] lg:hidden"
            >
              <HamburgerIcon open={mobileOpen} />
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: { duration: 0.25, ease: EASE_OUT },
            }}
            exit={{
              opacity: 0,
              transition: { duration: 0.22, delay: 0.08, ease: EASE_IN },
            }}
            className="fixed inset-0 z-50 bg-black/75 lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              key="mobile-nav-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: "100%" }}
              animate={{
                x: 0,
                transition: { duration: 0.4, ease: EASE_OUT },
              }}
              exit={{
                x: "100%",
                transition: { duration: 0.26, delay: 0.05, ease: EASE_IN },
              }}
              onClick={(e) => e.stopPropagation()}
              className="fixed inset-0 flex flex-col justify-between overflow-y-auto bg-[#1C1C1C] px-5 pb-6 pt-0 text-[#F5F5F5]"
            >
              <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#474746]">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex flex-col justify-center leading-none"
                >
                  <span className="font-editorial text-lg font-bold tracking-[-0.02em]">
                    AIR STUDIOS
                  </span>
                  <span className="font-tech mt-1 text-[9px] uppercase tracking-[0.18em] text-[#C0C0C0]">
                    MARAVANERI, SALEM
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center border border-[#474746] text-[#F5F5F5] transition-colors hover:border-[#E10600] hover:text-[#E10600]"
                >
                  <HamburgerIcon open={true} />
                </button>
              </div>

              <nav
                aria-label="Mobile Navigation Links"
                className="my-auto flex flex-col gap-2 py-6"
              >
                {NAV_ITEMS.map((route, idx) => {
                  if (isGroup(route)) {
                    return (
                      <motion.div
                        key={route.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          transition: {
                            duration: 0.28,
                            delay: 0.14 + idx * 0.055,
                            ease: EASE_OUT,
                          },
                        }}
                        exit={{
                          opacity: 0,
                          y: -4,
                          transition: { duration: 0.14, ease: EASE_IN },
                        }}
                        className="border-b border-[#474746]/70 pb-3"
                      >
                        <div className="flex items-baseline justify-between font-editorial text-2xl font-semibold tracking-[-0.01em] text-[#F5F5F5] sm:text-3xl">
                          <span>{route.label}</span>
                          <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#C0C0C0]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-col gap-1.5 border-l border-[#474746] pl-4">
                          {route.children.map((child) => {
                            const childActive = pathname === child.href;
                            return (
                              <Link
                                key={child.href}
                                href={child.href}
                                onClick={() => setMobileOpen(false)}
                                aria-current={childActive ? "page" : undefined}
                                className={`font-editorial text-lg font-medium transition-colors sm:text-xl ${
                                  childActive
                                    ? "text-[#E10600]"
                                    : "text-[#C0C0C0] hover:text-[#F5F5F5]"
                                }`}
                              >
                                {child.label}
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    );
                  }
                  const active = pathname === route.href;
                  return (
                    <motion.div
                      key={route.href}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.28,
                          delay: 0.14 + idx * 0.055,
                          ease: EASE_OUT,
                        },
                      }}
                      exit={{
                        opacity: 0,
                        y: -4,
                        transition: { duration: 0.14, ease: EASE_IN },
                      }}
                    >
                      <Link
                        href={route.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-baseline justify-between border-b border-[#474746]/70 pb-3 font-editorial text-2xl font-semibold tracking-[-0.01em] transition-colors sm:text-3xl ${
                          active
                            ? "text-[#E10600]"
                            : "text-[#F5F5F5] hover:text-[#C0C0C0]"
                        }`}
                      >
                        <span>{route.label}</span>
                        <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#C0C0C0]">
                          {active ? "ACTIVE" : String(idx + 1).padStart(2, "0")}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.25,
                    delay: 0.14 + NAV_ITEMS.length * 0.055,
                    ease: EASE_OUT,
                  },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.14, ease: EASE_IN },
                }}
                className="shrink-0 space-y-3 border-t border-[#474746] pt-5"
              >
                <a
                  href={getWhatsAppUrl(WHATSAPP_MESSAGES.general)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 bg-[#E10600] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#B80500]"
                >
                  <span>Book Your Slot on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={STUDIO_INFO.phoneHref}
                  className="flex w-full items-center justify-center gap-2 border border-[#474746] px-5 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#F5F5F5] transition-colors hover:border-[#C0C0C0]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#E10600]" />
                  <span>{STUDIO_INFO.phoneDisplay}</span>
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
