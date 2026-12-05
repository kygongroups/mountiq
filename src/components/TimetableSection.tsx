"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Clock,
  CalendarDays,
  Maximize2,
  Download,
  X,
  ZoomIn,
  ZoomOut,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TIMETABLE_MEDIA } from "@/data/media";

function PlayfulClockIllustration() {
  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className="h-20 w-20 shrink-0 drop-shadow-sm sm:h-24 sm:w-24"
    >
      {/* Outer pastel sun ring */}
      <circle cx="60" cy="60" r="54" fill="#FEF08A" stroke="#F59E0B" strokeWidth="4" />
      <circle cx="60" cy="60" r="44" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3" />
      {/* Clock hour dots */}
      <circle cx="60" cy="24" r="3.5" fill="#EC4899" />
      <circle cx="96" cy="60" r="3.5" fill="#10B981" />
      <circle cx="60" cy="96" r="3.5" fill="#3B82F6" />
      <circle cx="24" cy="60" r="3.5" fill="#F97316" />
      {/* Clock hands (9:30 start) */}
      <line
        x1="60"
        y1="60"
        x2="40"
        y2="46"
        stroke="#1E1B4B"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <line
        x1="60"
        y1="60"
        x2="60"
        y2="86"
        stroke="#EC4899"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="60" cy="60" r="5.5" fill="#F59E0B" stroke="#1E1B4B" strokeWidth="2.5" />
      {/* Little bell ears */}
      <path d="M22 24 C16 14, 28 8, 36 16" fill="#F472B6" stroke="#1E1B4B" strokeWidth="2.5" />
      <path d="M98 24 C104 14, 92 8, 84 16" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="2.5" />
    </svg>
  );
}

export function TimetableSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const prefersReduced = useReducedMotion();

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setZoomed(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeModal]);

  return (
    <section
      id="timetable"
      className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-yellow-50/80 to-sky-50 py-16 sm:py-20"
    >
      {/* Subtle decorative blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full bg-sky-200/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-amber-200/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading, Illustration, Info & Actions */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300 bg-white/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-900 shadow-sm">
              <CalendarDays className="h-3.5 w-3.5 text-pink-600" />
              Daily Timetable · 2026–2027
            </div>

            <div className="mt-5 flex items-start gap-4">
              <PlayfulClockIllustration />
              <div>
                <h2 className="font-[family-name:var(--font-fredoka)] text-3xl font-bold leading-tight text-indigo-950 sm:text-4xl">
                  Your Child&apos;s Day, Beautifully Planned
                </h2>
              </div>
            </div>

            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              Explore our daily schedule and see how every moment is filled with
              learning, play and discovery.
            </p>

            {/* Quick Parent Highlights Card */}
            <div className="mt-6 rounded-3xl border border-sky-200 bg-white/90 p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-extrabold text-indigo-950">
                <Clock className="h-4 w-4 text-sky-600" />
                <span>Balanced Morning Routine (9:30 AM – 1:00 PM)</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Tap the schedule card to open a crisp, full-screen zoomable view,
                or download a copy to keep handy at home.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="soft-pill-shadow inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-950 to-indigo-800 px-6 py-3.5 text-sm font-extrabold text-white transition hover:brightness-110 sm:text-base"
              >
                <Maximize2 className="h-4 w-4" />
                View Full Timetable
              </button>

              <a
                href={TIMETABLE_MEDIA.src}
                download={TIMETABLE_MEDIA.downloadFilename}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-amber-400 bg-white px-6 py-3.5 text-sm font-extrabold text-indigo-950 shadow-sm transition hover:bg-amber-50 sm:text-base"
              >
                <Download className="h-4 w-4 text-pink-600" />
                Download Timetable
              </a>
            </div>
          </div>

          {/* Right Column: Official Timetable Image Card */}
          <div className="lg:col-span-7">
            <div className="soft-card-shadow overflow-hidden rounded-[2rem] border-4 border-white bg-white p-2 sm:p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-2 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-extrabold text-sky-900">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  Official Academic Year 2026–2027 Schedule
                </span>
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="inline-flex items-center gap-1 text-xs font-extrabold text-pink-600 hover:text-pink-700"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  Tap to Enlarge
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Open full-screen daily timetable"
                className="group relative block w-full overflow-hidden rounded-2xl border border-amber-100 bg-amber-50/30 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
              >
                <Image
                  src={TIMETABLE_MEDIA.src}
                  alt={TIMETABLE_MEDIA.alt}
                  width={TIMETABLE_MEDIA.width}
                  height={TIMETABLE_MEDIA.height}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="h-auto w-full object-contain transition duration-300 group-hover:scale-[1.01]"
                />
                <div className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-indigo-950/85 px-3.5 py-1.5 text-xs font-extrabold text-white shadow-lg backdrop-blur-sm">
                  <Maximize2 className="h-3.5 w-3.5" />
                  Full Screen
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Zoomable & Scrollable Lightbox */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={TIMETABLE_MEDIA.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/85 p-2 backdrop-blur-sm sm:p-6"
            onClick={closeModal}
          >
            <div
              className="relative flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-pink-600">
                    Academic Year 2026–2027
                  </p>
                  <h3 className="truncate font-[family-name:var(--font-fredoka)] text-base font-bold text-indigo-950 sm:text-lg">
                    Mount IQ Daily Class Schedule
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-3.5 text-xs font-extrabold text-indigo-950 transition hover:bg-sky-100"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="h-4 w-4" />
                        Fit Screen
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-4 w-4" />
                        Zoom In
                      </>
                    )}
                  </button>

                  <a
                    href={TIMETABLE_MEDIA.src}
                    download={TIMETABLE_MEDIA.downloadFilename}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-amber-300 px-3.5 text-xs font-extrabold text-indigo-950 transition hover:bg-amber-400"
                  >
                    <Download className="h-4 w-4" />
                    <span className="hidden sm:inline">Download</span>
                  </a>

                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close timetable preview"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-indigo-950 transition hover:bg-slate-200"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Scrollable / Zoomable Image Viewport */}
              <div className="flex-1 overflow-auto bg-slate-900/95 p-2 sm:p-4">
                <div
                  className={`mx-auto flex justify-center ${
                    zoomed ? "w-[820px] sm:w-[980px]" : "w-full max-w-2xl"
                  }`}
                >
                  <Image
                    src={TIMETABLE_MEDIA.src}
                    alt={TIMETABLE_MEDIA.alt}
                    width={TIMETABLE_MEDIA.width}
                    height={TIMETABLE_MEDIA.height}
                    priority
                    className="h-auto w-full rounded-xl bg-white object-contain shadow-xl"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

