"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, Sparkles, MessageCircle } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SCHOOL_INFO } from "@/data/school";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/facilities", label: "Facilities" },
  { href: "/activities", label: "Activities" },
  { href: "/videos", label: "Video Gallery" },
  { href: "/admissions", label: "Admissions" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* 1. Admission Announcement Bar */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-700 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 text-xs font-semibold sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <p className="truncate">
              Admissions Open · Montessori Pre-School &amp; Annamalai Academy ·
              Selaiyur, Chennai
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <a
              href={SCHOOL_INFO.phones[0].href}
              className="hidden items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold transition hover:bg-white/25 sm:inline-flex"
            >
              <Phone className="h-3 w-3" />
              {SCHOOL_INFO.phones[0].display}
            </a>
            <Link
              href="/admissions"
              className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-950 transition hover:bg-amber-200"
            >
              Enquire Now
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Responsive Navbar */}
      <nav
        aria-label="Primary Navigation"
        className="border-b border-amber-200/70 bg-[#FFFDF7]/95 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Logo & Brand Name */}
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
          >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-amber-300 bg-white shadow-sm sm:h-12 sm:w-12">
              <Image
                src="/brand/mount-iq-logo.png"
                alt="Mount IQ International Pre-School Logo"
                fill
                sizes="48px"
                className="object-cover"
                priority
              />
            </div>
            <div className="min-w-0">
              <span className="block truncate font-[family-name:var(--font-fredoka)] text-base font-bold leading-tight text-indigo-950 sm:text-lg">
                Mount IQ
              </span>
              <span className="block truncate text-[11px] font-bold tracking-wide text-pink-600 sm:text-xs">
                International Pre-School
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3.5 py-2 text-sm font-bold transition ${
                    isActive
                      ? "bg-amber-200/80 text-indigo-950"
                      : "text-slate-700 hover:bg-sky-50 hover:text-indigo-950"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <Link
              href="/admissions"
              className="hidden min-h-[44px] items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-5 py-2 text-sm font-extrabold text-white shadow-md shadow-pink-500/20 transition hover:brightness-105 sm:inline-flex"
            >
              Admission Enquiry
            </Link>

            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-200 bg-amber-50 text-indigo-950 transition hover:bg-amber-100 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.24 }}
              className="overflow-hidden border-t border-amber-200/70 bg-[#FFFDF7] lg:hidden"
            >
              <div className="space-y-1 px-4 pt-3 pb-5">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`flex min-h-[44px] items-center rounded-2xl px-4 py-2.5 text-base font-bold transition ${
                        isActive
                          ? "bg-amber-200/80 text-indigo-950"
                          : "text-slate-700 hover:bg-sky-50"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}

                <div className="mt-4 grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                  <a
                    href={SCHOOL_INFO.phones[0].href}
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-sky-200 bg-sky-50 px-4 text-sm font-extrabold text-sky-900"
                  >
                    <Phone className="h-4 w-4" />
                    Call {SCHOOL_INFO.phones[0].display}
                  </a>
                  <a
                    href={SCHOOL_INFO.phones[0].whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-emerald-500 px-4 text-sm font-extrabold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
