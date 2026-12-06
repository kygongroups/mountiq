import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  ArrowRight,
  Clock,
  CalendarDays,
  Bus,
  Phone,
  MessageCircle,
  BookOpen,
  Blocks,
  Palette,
  Smile,
  Sprout,
  CheckCircle2,
} from "lucide-react";
import {
  ADMISSIONS_OPEN_POSTER,
  DAY_CARE_INFO,
  EARLY_YEARS_STREAMS,
  LEARNING_METHODOLOGY_PILLARS,
  SCHOOL_INFO,
  TRANSPORT_INFO,
} from "@/data/school";
import { ACCENT_STYLES, SectionHeading } from "@/components/ThemeHelpers";
import { Reveal, InteractiveCard } from "@/components/MotionPrimitives";

function DayCareClockIllustration() {
  return (
    <svg
      viewBox="0 0 140 140"
      aria-hidden="true"
      className="h-24 w-24 shrink-0 drop-shadow-md sm:h-28 sm:w-28"
    >
      <circle cx="70" cy="70" r="62" fill="#FDE68A" stroke="#F59E0B" strokeWidth="4" />
      <circle cx="70" cy="70" r="50" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="3.5" />
      <circle cx="70" cy="28" r="4" fill="#EC4899" />
      <circle cx="112" cy="70" r="4" fill="#10B981" />
      <circle cx="70" cy="112" r="4" fill="#3B82F6" />
      <circle cx="28" cy="70" r="4" fill="#F97316" />
      {/* 9 AM to 7 PM arc */}
      <path
        d="M 32 70 A 38 38 0 1 1 50 103"
        fill="none"
        stroke="#F472B6"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.45"
      />
      {/* Clock hands */}
      <line x1="70" y1="70" x2="40" y2="70" stroke="#1E1B4B" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="70" y1="70" x2="70" y2="36" stroke="#EC4899" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="70" cy="70" r="6" fill="#F59E0B" stroke="#1E1B4B" strokeWidth="2.5" />
    </svg>
  );
}

function SchoolBusIllustration() {
  return (
    <svg
      viewBox="0 0 280 150"
      aria-hidden="true"
      className="h-auto w-full max-w-[260px] drop-shadow-md"
    >
      {/* Road */}
      <rect x="10" y="128" width="260" height="8" rx="4" fill="#CBD5E1" />
      {/* Bus body */}
      <rect x="26" y="34" width="218" height="82" rx="18" fill="#FACC15" stroke="#1E1B4B" strokeWidth="4" />
      {/* Roof stripe */}
      <rect x="40" y="26" width="140" height="10" rx="5" fill="#F97316" stroke="#1E1B4B" strokeWidth="3" />
      {/* Windows */}
      <rect x="42" y="48" width="38" height="30" rx="6" fill="#E0F2FE" stroke="#1E1B4B" strokeWidth="3" />
      <rect x="88" y="48" width="38" height="30" rx="6" fill="#E0F2FE" stroke="#1E1B4B" strokeWidth="3" />
      <rect x="134" y="48" width="38" height="30" rx="6" fill="#E0F2FE" stroke="#1E1B4B" strokeWidth="3" />
      <path d="M180 48 H218 C226 48 232 54 232 62 V78 H180 Z" fill="#BAE6FD" stroke="#1E1B4B" strokeWidth="3" />
      {/* Smiling kids silhouettes in windows */}
      <circle cx="61" cy="66" r="8" fill="#FDBA74" />
      <circle cx="107" cy="66" r="8" fill="#F9A8D4" />
      <circle cx="153" cy="66" r="8" fill="#93C5FD" />
      {/* Stripe */}
      <rect x="28" y="88" width="214" height="10" fill="#1E1B4B" />
      {/* Headlight */}
      <circle cx="242" cy="100" r="6" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="2.5" />
      {/* Wheels */}
      <circle cx="74" cy="118" r="16" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
      <circle cx="74" cy="118" r="7" fill="#E2E8F0" />
      <circle cx="198" cy="118" r="16" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
      <circle cx="198" cy="118" r="7" fill="#E2E8F0" />
    </svg>
  );
}

const METHODOLOGY_ICONS = [BookOpen, Blocks, Palette, Smile, Sprout];

export function AdmissionsHighlightSection() {
  return (
    <section
      id="admissions-open"
      className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-amber-50/70 to-sky-50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            accent="pink"
            eyebrow="Admissions Open · Mount IQ International Pre-School"
            title="Play Group, Nursery, LKG, UKG & Day Care"
            subtitle="Begin your child's bright learning journey at No. 69, Eashwari Nagar Extension, Selaiyur. Choose the right early-years stage or flexible Day Care."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left: 5 Streams + CTA */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {EARLY_YEARS_STREAMS.map((stream, idx) => {
                const styles = ACCENT_STYLES[stream.accent];
                return (
                  <Reveal key={stream.name} delay={idx * 0.05}>
                    <InteractiveCard
                      className={`soft-card-shadow flex h-full flex-col justify-between rounded-3xl border ${styles.border} bg-white p-5 ${
                        idx === 4 ? "sm:col-span-2" : ""
                      }`}
                    >
                      <div>
                        <span
                          className={`inline-block rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${styles.badge}`}
                        >
                          {stream.age}
                        </span>
                        <h3 className="mt-2.5 font-[family-name:var(--font-fredoka)] text-xl font-bold text-indigo-950">
                          {stream.name}
                        </h3>
                        <p className="mt-1 text-sm text-slate-600">
                          {stream.detail}
                        </p>
                      </div>
                    </InteractiveCard>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/admissions"
                className="soft-pill-shadow inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-7 py-3.5 text-base font-extrabold text-white transition hover:brightness-105"
              >
                <Sparkles className="h-4 w-4" />
                Enquire Now
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SCHOOL_INFO.phones[0].href}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-indigo-200 bg-white px-6 py-3 text-sm font-extrabold text-indigo-950 transition hover:bg-sky-50"
              >
                <Phone className="h-4 w-4 text-emerald-600" />
                Call {SCHOOL_INFO.phones[0].display}
              </a>
              <a
                href={SCHOOL_INFO.phones[0].whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-emerald-600 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Official Admissions Open Poster */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="soft-card-shadow mx-auto max-w-sm overflow-hidden rounded-[2rem] border-4 border-white bg-white p-2 sm:p-3">
              <Image
                src={ADMISSIONS_OPEN_POSTER.src}
                alt={ADMISSIONS_OPEN_POSTER.alt}
                width={ADMISSIONS_OPEN_POSTER.width}
                height={ADMISSIONS_OPEN_POSTER.height}
                sizes="(max-width: 1024px) 100vw, 384px"
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function DayCareAndTransportSection() {
  return (
    <section id="daycare-transport" className="py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {/* 2. DAY CARE SECTION */}
        <Reveal>
          <div
            id="daycare"
            className="soft-card-shadow flex h-full flex-col justify-between rounded-[2rem] border-2 border-amber-200 bg-gradient-to-br from-amber-50 via-white to-pink-50/60 p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink-800">
                  <Clock className="h-3.5 w-3.5" />
                  {DAY_CARE_INFO.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-200/80 px-3 py-1 text-xs font-extrabold text-amber-950">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {DAY_CARE_INFO.operatingDays}
                </span>
              </div>

              <div className="mt-6 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <DayCareClockIllustration />
                <div>
                  <h2 className="font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950 sm:text-3xl">
                    {DAY_CARE_INFO.title}
                  </h2>
                  <p className="mt-2 inline-block rounded-2xl bg-indigo-950 px-4 py-1.5 text-sm font-extrabold text-amber-300 shadow-sm sm:text-base">
                    {DAY_CARE_INFO.operatingHours}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                {DAY_CARE_INFO.description}
              </p>

              <ul className="mt-4 space-y-2 text-xs font-bold text-slate-700 sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  Operating Days: {DAY_CARE_INFO.operatingDays}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  Operating Hours: {DAY_CARE_INFO.operatingHours} (Flexible drop-off &amp; pick-up)
                </li>
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-indigo-950 px-6 py-2.5 text-sm font-extrabold text-white transition hover:bg-indigo-900"
              >
                Enquire About Day Care
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SCHOOL_INFO.phones[0].href}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-amber-300 bg-white px-5 py-2.5 text-sm font-extrabold text-indigo-950 transition hover:bg-amber-50"
              >
                <Phone className="h-4 w-4 text-emerald-600" />
                97909 09715
              </a>
            </div>
          </div>
        </Reveal>

        {/* 3. TRANSPORTATION SECTION */}
        <Reveal delay={0.08}>
          <div
            id="transportation"
            className="soft-card-shadow flex h-full flex-col justify-between rounded-[2rem] border-2 border-sky-200 bg-gradient-to-br from-sky-50 via-white to-amber-50/60 p-6 sm:p-8"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-900">
                <Bus className="h-3.5 w-3.5" />
                School Bus Facility Available
              </span>

              <h2 className="mt-4 font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950 sm:text-3xl">
                {TRANSPORT_INFO.title}
              </h2>

              <div className="my-5 flex justify-center rounded-3xl border border-sky-100 bg-white/80 p-4">
                <SchoolBusIllustration />
              </div>

              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                {TRANSPORT_INFO.description}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/admissions"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-6 py-2.5 text-sm font-extrabold text-indigo-950 shadow-sm transition hover:brightness-105"
              >
                <Bus className="h-4 w-4" />
                Enquire About Transport
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SCHOOL_INFO.phones[0].whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp for Routes
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LearningMethodologySection() {
  return (
    <section
      id="methodology"
      className="bg-gradient-to-b from-emerald-50/50 via-[#FFFDF7] to-sky-50/50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            accent="mint"
            eyebrow="Learning Methodology"
            title="How Children Learn, Play & Grow at Mount IQ"
            subtitle="Five child-centered pillars guiding every classroom day at Mount IQ International Pre-School, Selaiyur."
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {LEARNING_METHODOLOGY_PILLARS.map((pillar, idx) => {
            const Icon = METHODOLOGY_ICONS[idx % METHODOLOGY_ICONS.length];
            const styles = ACCENT_STYLES[pillar.accent];
            return (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <InteractiveCard
                  className={`soft-card-shadow flex h-full flex-col rounded-[1.75rem] border ${styles.border} bg-white p-5 text-center sm:text-left`}
                >
                  <div
                    className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl sm:mx-0 ${styles.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-fredoka)] text-lg font-bold text-indigo-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </InteractiveCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
