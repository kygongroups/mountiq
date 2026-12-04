import type { ReactNode } from "react";

export type AccentColor = "yellow" | "sky" | "mint" | "orange" | "pink";

export const ACCENT_STYLES: Record<
  AccentColor,
  {
    bg: string;
    bgSoft: string;
    border: string;
    badge: string;
    iconBg: string;
    text: string;
  }
> = {
  yellow: {
    bg: "bg-amber-100",
    bgSoft: "bg-amber-50/80",
    border: "border-amber-200/80",
    badge: "bg-amber-200/80 text-amber-950",
    iconBg: "bg-amber-300/60 text-amber-900",
    text: "text-amber-800",
  },
  sky: {
    bg: "bg-sky-100",
    bgSoft: "bg-sky-50/80",
    border: "border-sky-200/80",
    badge: "bg-sky-200/80 text-sky-950",
    iconBg: "bg-sky-200 text-sky-900",
    text: "text-sky-800",
  },
  mint: {
    bg: "bg-emerald-100",
    bgSoft: "bg-emerald-50/80",
    border: "border-emerald-200/80",
    badge: "bg-emerald-200/80 text-emerald-950",
    iconBg: "bg-emerald-200 text-emerald-900",
    text: "text-emerald-800",
  },
  orange: {
    bg: "bg-orange-100",
    bgSoft: "bg-orange-50/80",
    border: "border-orange-200/80",
    badge: "bg-orange-200/80 text-orange-950",
    iconBg: "bg-orange-200 text-orange-900",
    text: "text-orange-800",
  },
  pink: {
    bg: "bg-pink-100",
    bgSoft: "bg-pink-50/80",
    border: "border-pink-200/80",
    badge: "bg-pink-200/80 text-pink-950",
    iconBg: "bg-pink-200 text-pink-900",
    text: "text-pink-800",
  },
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  accent = "pink",
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  accent?: AccentColor;
}) {
  const styles = ACCENT_STYLES[accent];

  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-2xl text-center"
          : "max-w-2xl text-left"
      }
    >
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${styles.badge}`}
      >
        {eyebrow}
      </span>
      <h2 className="mt-3 text-3xl font-bold leading-tight text-indigo-950 sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-slate-600 sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PageHeroBanner({
  eyebrow,
  title,
  description,
  accent = "sky",
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  accent?: AccentColor;
  children?: ReactNode;
}) {
  const styles = ACCENT_STYLES[accent];
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/70 via-[#FFFDF7] to-[#FFFDF7] pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-pink-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-sky-200/35 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span
            className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider ${styles.badge}`}
          >
            {eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-indigo-950 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-6">{children}</div>}
        </div>
      </div>
    </section>
  );
}

export function WaveDivider({
  fillClass = "fill-[#FFFDF7]",
  flip = false,
}: {
  fillClass?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none ${flip ? "rotate-180" : ""}`}
    >
      <svg
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className="h-8 w-full sm:h-12"
      >
        <path
          d="M0,36 C240,72 480,0 720,36 C960,72 1200,0 1440,36 L1440,70 L0,70 Z"
          className={fillClass}
        />
      </svg>
    </div>
  );
}
