import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight, Sparkles, Phone } from "lucide-react";
import {
  PROGRAMS,
  ACADEMY_CLASS_TAGS,
  SCHOOL_INFO,
} from "@/data/school";
import {
  ACCENT_STYLES,
  PageHeroBanner,
  SectionHeading,
} from "@/components/ThemeHelpers";
import { Reveal, InteractiveCard } from "@/components/MotionPrimitives";
import { AcademySpecialBatches } from "@/components/AcademySpecialBatches";

export const metadata: Metadata = {
  title: "Programs & Academy Classes",
  description:
    "Explore Mount IQ Montessori Pre-School, Annamalai Academy Classes (Abacus, Vedic Maths, Phonics, Dance, Music, Yoga, Karate), Subject Tuition (LKG to 12th), and Teacher Training Courses in Selaiyur.",
};

export default function ProgramsPage() {
  return (
    <div>
      <PageHeroBanner
        accent="pink"
        eyebrow="Verified Programs"
        title="Montessori Preschool & Annamalai Academy Programs"
        description="Every program listed here is verified from Mount IQ International Pre-School and Annamalai Academy Classes materials at our Selaiyur, Chennai campus."
      />

      {/* Program Cards */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {PROGRAMS.map((program, idx) => {
              const styles = ACCENT_STYLES[program.accent];
              return (
                <Reveal key={program.id} delay={idx * 0.06}>
                  <InteractiveCard
                    className={`soft-card-shadow flex h-full flex-col overflow-hidden rounded-[2rem] border ${styles.border} bg-white sm:flex-row`}
                  >
                    <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden bg-amber-50 sm:aspect-auto sm:w-56">
                      <Image
                        src={program.imageSrc}
                        alt={program.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 240px"
                        className="object-cover"
                      />
                      <span
                        className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-extrabold shadow-sm ${styles.badge}`}
                      >
                        {program.badge}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-pink-600">
                          {program.ageOrLevel}
                        </p>
                        <h2 className="mt-1.5 font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950">
                          {program.title}
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-600">
                          {program.description}
                        </p>
                        <ul className="mt-4 space-y-1.5 text-xs font-bold text-slate-700">
                          {program.highlights.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 pt-3">
                        <Link
                          href="/admissions"
                          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-indigo-950 px-5 py-2 text-xs font-extrabold text-white transition hover:bg-indigo-900"
                        >
                          Enquire About This Program
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Separate Karate, Silambam, Yoga (Kids & Adults) & Early Morning Tuition */}
      <AcademySpecialBatches />

      {/* Complete Verified Annamalai Academy Classes Matrix */}
      <section className="bg-sky-50/70 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              accent="sky"
              eyebrow="Annamalai Academy Classes"
              title="Complete List of Co-Curricular & Academic Classes"
              subtitle="Verified directly from the official Annamalai Academy Classes flyer at Mount IQ International Pre-School, Selaiyur."
            />
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {ACADEMY_CLASS_TAGS.map((tag, index) => {
                const accents = [
                  "bg-amber-100 text-amber-950 border-amber-200",
                  "bg-sky-100 text-sky-950 border-sky-200",
                  "bg-emerald-100 text-emerald-950 border-emerald-200",
                  "bg-pink-100 text-pink-950 border-pink-200",
                  "bg-orange-100 text-orange-950 border-orange-200",
                ];
                return (
                  <span
                    key={tag}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-extrabold shadow-xs ${
                      accents[index % accents.length]
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    {tag}
                  </span>
                );
              })}
            </div>
          </Reveal>

          <div className="mt-12 rounded-[2rem] border border-amber-200 bg-white p-6 text-center shadow-sm sm:p-8">
            <h3 className="font-[family-name:var(--font-fredoka)] text-xl font-bold text-indigo-950">
              Need Age-Group Placement or Batch Timing Details?
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600">
              Call our Selaiyur admissions desk to confirm current Montessori
              batch age-group placement, academy timings, or Teacher Training
              schedules.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {SCHOOL_INFO.phones.map((phone) => (
                <a
                  key={phone.display}
                  href={phone.href}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-extrabold text-white transition hover:bg-emerald-700"
                >
                  <Phone className="h-4 w-4" />
                  {phone.display}
                </a>
              ))}
              <Link
                href="/admissions"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-indigo-950 px-6 py-2.5 text-sm font-extrabold text-white transition hover:bg-indigo-900"
              >
                Submit Enquiry Form
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
