"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  GALLERY_IMAGES,
  type ActivityCategory,
  type GalleryMediaItem,
} from "@/data/media";

const CATEGORIES: ActivityCategory[] = [
  "All",
  "Classroom & Sensory",
  "Theme Days",
  "Cultural Celebrations",
  "Events & Awards",
];

export function PhotoGallery({
  showFilters = true,
  limit,
}: {
  showFilters?: boolean;
  limit?: number;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<ActivityCategory>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReduced = useReducedMotion();

  const filteredItems: GalleryMediaItem[] = (
    selectedCategory === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((item) => item.category === selectedCategory)
  ).slice(0, limit ?? GALLERY_IMAGES.length);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") showPrev();
      if (event.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    activeIndex !== null ? filteredItems[activeIndex] ?? null : null;

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter activities by category"
          className="mb-8 flex flex-wrap items-center justify-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-extrabold transition ${
                  active
                    ? "bg-indigo-950 text-white shadow-md"
                    : "border border-amber-200 bg-white text-slate-700 hover:bg-amber-50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {/* Responsive Masonry-inspired Column Grid */}
      <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
        {filteredItems.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            whileHover={prefersReduced ? undefined : { y: -4 }}
            className="group soft-card-shadow relative block w-full break-inside-avoid overflow-hidden rounded-[1.75rem] border border-amber-200/70 bg-white text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
          >
            <div className="relative w-full overflow-hidden bg-amber-50">
              <Image
                src={item.src}
                alt={item.alt}
                width={900}
                height={
                  item.aspect === "landscape"
                    ? 600
                    : item.aspect === "portrait"
                      ? 1100
                      : 900
                }
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-indigo-950 opacity-0 shadow-sm transition group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" />
              </div>
            </div>
            <div className="p-4 sm:p-5">
              <span className="inline-block rounded-full bg-pink-100 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-pink-800">
                {item.category}
              </span>
              <h3 className="mt-2 font-[family-name:var(--font-fredoka)] text-lg font-bold text-indigo-950">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {item.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-indigo-950/85 p-3 backdrop-blur-sm sm:p-6"
            onClick={closeLightbox}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-amber-100 px-4 py-3 sm:px-6">
                <div className="min-w-0">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-pink-600">
                    {activeItem.category}
                  </p>
                  <h3 className="truncate font-[family-name:var(--font-fredoka)] text-lg font-bold text-indigo-950">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close image preview"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-amber-100 text-indigo-950 transition hover:bg-amber-200"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-slate-950 p-2 sm:p-4">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  width={1200}
                  height={1200}
                  className="max-h-[62vh] w-auto rounded-xl object-contain"
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous photo"
                      className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-indigo-950 shadow-lg transition hover:bg-white sm:left-4"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next photo"
                      className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-indigo-950 shadow-lg transition hover:bg-white sm:right-4"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="border-t border-amber-100 bg-[#FFFDF7] px-4 py-3 text-sm text-slate-700 sm:px-6">
                <p>{activeItem.caption}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
