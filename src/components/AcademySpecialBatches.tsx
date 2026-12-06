import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  Users,
  Sun,
  Shield,
  Sparkles,
  HeartPulse,
} from "lucide-react";
import {
  ANNAMALAI_POSTER_MEDIA,
  SPECIAL_ACADEMY_BATCHES,
} from "@/data/school";
import { ACCENT_STYLES, SectionHeading } from "@/components/ThemeHelpers";
import { Reveal, InteractiveCard } from "@/components/MotionPrimitives";

const BATCH_ICONS = [Shield, Sparkles, HeartPulse, Sun];

export function AcademySpecialBatches() {
  return (
    <section
      id="martial-arts-tuition"
      className="bg-gradient-to-br from-sky-50/80 via-[#FFFDF7] to-amber-50/70 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            accent="sky"
            eyebrow="Annamalai Academy · Learn · Practice · Excel"
            title="Karate, Silambam, Yoga & Early Morning Subject Tuition"
            subtitle="Separate batches for Kids & Adults in Karate, Silambam, and Yoga — plus Early Morning Subject Tuition for 5th to 12th Standard (All Subjects & Individual Subject available)."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Official Poster Card */}
          <Reveal className="lg:col-span-5">
            <div className="soft-card-shadow overflow-hidden rounded-[2rem] border-4 border-white bg-white p-2 sm:p-3">
              <Image
                src={ANNAMALAI_POSTER_MEDIA.src}
                alt={ANNAMALAI_POSTER_MEDIA.alt}
                width={ANNAMALAI_POSTER_MEDIA.width}
                height={ANNAMALAI_POSTER_MEDIA.height}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </Reveal>

          {/* 4 Separate Categorized Cards: Karate, Silambam, Yoga, Early Morning Tuition */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {SPECIAL_ACADEMY_BATCHES.map((item, idx) => {
              const Icon = BATCH_ICONS[idx % BATCH_ICONS.length];
              const styles = ACCENT_STYLES[item.accent];
              return (
                <Reveal key={item.id} delay={idx * 0.06}>
                  <InteractiveCard
                    className={`soft-card-shadow flex h-full flex-col justify-between rounded-[1.75rem] border ${styles.border} bg-white p-5 sm:p-6`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${styles.badge}`}
                        >
                          {item.categoryBadge}
                        </span>
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${styles.iconBg}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>

                      <h3 className="mt-3 font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950">
                        {item.title}
                      </h3>

                      <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-extrabold text-pink-600">
                        <Users className="h-3.5 w-3.5" />
                        {item.audience}
                      </p>

                      <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3 text-xs font-bold text-slate-700">
                        {item.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5">
                      <Link
                        href="/admissions"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-indigo-950 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-indigo-900"
                      >
                        Join {item.title}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
