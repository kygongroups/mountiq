import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Compass,
  Heart,
  Sparkles,
  Target,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { SCHOOL_INFO, PHILOSOPHY_PILLARS } from "@/data/school";
import {
  ACCENT_STYLES,
  PageHeroBanner,
  SectionHeading,
} from "@/components/ThemeHelpers";
import { Reveal, InteractiveCard } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Mount IQ International Pre-School in Selaiyur, Chennai — our Montessori philosophy, vision, mission, child development approach, and welcoming learning environment.",
};

const DEVELOPMENT_PILLARS = [
  {
    title: "Cognitive & Sensory Foundations",
    description:
      "Through Shapes Day, colour-cup sorting, abacus exploration, and phonics readiness, children grasp early maths, observation, and language naturally.",
    accent: "yellow" as const,
  },
  {
    title: "Social, Cultural & Emotional Growth",
    description:
      "Celebrating Onam, Janmashtami, Independence Day, and Gandhi Jayanthi together nurtures empathy, gratitude, teamwork, and confidence.",
    accent: "pink" as const,
  },
  {
    title: "Creative & Physical Expression",
    description:
      "Handprint painting, costume parades, flower-petal garlands, keyboard music, yoga, and terrace karate build fine and gross motor coordination.",
    accent: "mint" as const,
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHeroBanner
        accent="yellow"
        eyebrow="About Mount IQ"
        title="Nurturing Curious Minds with Joy, Care & Purpose"
        description="Located in Selaiyur, Chennai, Mount IQ International Pre-School combines the Montessori Method of Education with warm cultural grounding and holistic skill enrichment through Annamalai Academy Classes."
      />

      {/* School Introduction + Authentic Photos */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <span className="inline-block rounded-full bg-pink-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-pink-800">
              Our Story · Selaiyur
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-fredoka)] text-3xl font-bold text-indigo-950 sm:text-4xl">
              Learn · Play · Grow in a Safe Neighbourhood Campus
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              At <strong className="text-indigo-950">{SCHOOL_INFO.name}</strong>
              , early childhood is treated with warmth, patience, and wonder.
              Guided by the{" "}
              <strong className="text-indigo-950">
                {SCHOOL_INFO.methodology}
              </strong>
              , our teachers sit side-by-side with young learners—encouraging
              them to touch, sort, speak, paint, celebrate, and ask questions.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Alongside our Montessori preschool foundation, our campus hosts{" "}
              <strong className="text-indigo-950">
                {SCHOOL_INFO.sisterAcademy}
              </strong>{" "}
              and{" "}
              <strong className="text-indigo-950">
                Annamalai Extra Curricular Centre
              </strong>
              —offering Abacus, Vedic Maths, Phonics, Languages, Music, Dance,
              Drawing, Yoga, Karate, LKG–12th subject tuition, and Educator
              Training Courses.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/programs"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-indigo-950 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-indigo-900"
              >
                Explore Programs <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/admissions"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-pink-300 bg-pink-50 px-6 py-3 text-sm font-extrabold text-pink-900 transition hover:bg-pink-100"
              >
                Book a Campus Visit
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="soft-card-shadow overflow-hidden rounded-3xl border-2 border-amber-100 bg-white">
                <Image
                  src="/images/celebrations/gandhi-jayanthi-charkha-tribute.jpeg"
                  alt="Uniformed Mount IQ students during Gandhi Jayanthi tribute with handmade charkha"
                  width={700}
                  height={700}
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="soft-card-shadow mt-6 overflow-hidden rounded-3xl border-2 border-sky-100 bg-white">
                <Image
                  src="/images/activities/onam-marigold-petal-sorting.jpeg"
                  alt="Children sitting together sorting marigold petals in the Montessori classroom"
                  width={700}
                  height={900}
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="soft-card-shadow col-span-2 overflow-hidden rounded-3xl border-2 border-emerald-100 bg-white">
                <Image
                  src="/images/events/first-year-annual-celebration-awards.jpeg"
                  alt="Mount IQ International Pre-School and Annamalai Academy 1st Year Annual Celebration"
                  width={1200}
                  height={700}
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-sky-50/60 py-14 sm:py-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="soft-card-shadow flex h-full flex-col rounded-[2rem] border border-sky-200 bg-white p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-sky-900">
                <Compass className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950">
                Our Vision
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To build a joyful, trusted Montessori learning community in
                Selaiyur where every young child feels cherished, develops
                curiosity and strong foundational values, and steps into
                primary schooling with confidence.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="soft-card-shadow flex h-full flex-col rounded-[2rem] border border-pink-200 bg-white p-7 sm:p-9">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-pink-900">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-4 font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950">
                Our Mission
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                To deliver hands-on Montessori early education alongside
                creative theme celebrations, safe CCTV-monitored classrooms, and
                well-rounded extra-curricular enrichment—so children truly{" "}
                <strong className="text-indigo-950">Learn · Play · Grow</strong>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Educational Philosophy & Child Development */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              accent="mint"
              eyebrow="Child Development Approach"
              title="Balanced Growth Across Mind, Heart & Hands"
              subtitle="Every activity inside Mount IQ is designed to engage little hands, spark curiosity, and celebrate each child's individuality."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DEVELOPMENT_PILLARS.map((item, idx) => {
              const styles = ACCENT_STYLES[item.accent];
              return (
                <Reveal key={item.title} delay={idx * 0.08}>
                  <InteractiveCard
                    className={`soft-card-shadow flex h-full flex-col rounded-[2rem] border ${styles.border} bg-white p-7`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${styles.iconBg}`}
                    >
                      {idx === 0 ? (
                        <Sparkles className="h-6 w-6" />
                      ) : idx === 1 ? (
                        <Heart className="h-6 w-6" />
                      ) : (
                        <ShieldCheck className="h-6 w-6" />
                      )}
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-fredoka)] text-xl font-bold text-indigo-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>

          {/* Philosophy Summary */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-3xl border border-amber-200/70 bg-amber-50/50 p-5"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <h4 className="font-[family-name:var(--font-fredoka)] text-base font-bold text-indigo-950">
                      {pillar.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
