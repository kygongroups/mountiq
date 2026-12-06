import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  HeartHandshake,
  BookOpen,
  Award,
  MapPin,
  Phone,
  MessageCircle,
  CheckCircle2,
  Star,
  Smile,
  Palette,
  Music,
  ExternalLink,
} from "lucide-react";
import {
  SCHOOL_INFO,
  TRUST_HIGHLIGHTS,
  PHILOSOPHY_PILLARS,
  WHY_CHOOSE_US,
  PROGRAMS,
  FACILITIES,
  PARENT_REFLECTIONS,
} from "@/data/school";
import { AGE_CRITERIA_MEDIA } from "@/data/media";
import {
  ACCENT_STYLES,
  SectionHeading,
  WaveDivider,
} from "@/components/ThemeHelpers";
import {
  HeroEntrance,
  Reveal,
  FloatingShape,
  InteractiveCard,
} from "@/components/MotionPrimitives";
import { TimetableSection } from "@/components/TimetableSection";
import { AcademySpecialBatches } from "@/components/AcademySpecialBatches";
import {
  AdmissionsHighlightSection,
  DayCareAndTransportSection,
  LearningMethodologySection,
} from "@/components/AdmissionsDayCareTransport";
import { PhotoGallery } from "@/components/PhotoGallery";
import { VideoGalleryGrid } from "@/components/VideoGalleryGrid";

const TRUST_ICONS = [BookOpen, ShieldCheck, Smile, Palette];
const PHILOSOPHY_ICONS = [Sparkles, Palette, Award, Music];
const WHY_ICONS = [HeartHandshake, ShieldCheck, Star, MapPin];

export default function HomePage() {
  const previewFacilities = FACILITIES.filter((f) => f.imageSrc).slice(0, 4);

  return (
    <div className="overflow-x-clip">
      {/* 3. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-[#FFFDF7] to-sky-50/70 pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24">
        {/* Decorative floating shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-pink-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl"
        />

        <FloatingShape
          duration={6}
          yOffset={8}
          className="pointer-events-none absolute top-14 left-6 hidden opacity-60 lg:block"
        >
          <div className="h-10 w-10 rounded-2xl bg-amber-300/70 rotate-12" />
        </FloatingShape>
        <FloatingShape
          duration={7}
          yOffset={10}
          className="pointer-events-none absolute bottom-16 right-12 hidden opacity-60 lg:block"
        >
          <div className="h-12 w-12 rounded-full bg-pink-300/60" />
        </FloatingShape>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Hero Copy */}
          <div className="lg:col-span-6">
            <HeroEntrance delay={0}>
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-100/90 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-950">
                <Sparkles className="h-3.5 w-3.5 text-pink-600" />
                {SCHOOL_INFO.methodology} · {SCHOOL_INFO.locationShort}
              </span>
            </HeroEntrance>

            <HeroEntrance delay={0.08}>
              <h1 className="mt-5 font-[family-name:var(--font-fredoka)] text-4xl font-bold leading-[1.12] text-indigo-950 sm:text-5xl lg:text-[3.4rem]">
                Where Little Minds Grow Into{" "}
                <span className="bg-gradient-to-r from-pink-600 via-orange-500 to-amber-500 bg-clip-text text-transparent">
                  Big Dreams
                </span>
              </h1>
            </HeroEntrance>

            <HeroEntrance delay={0.16}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
                Welcome to{" "}
                <strong className="font-extrabold text-indigo-950">
                  {SCHOOL_INFO.name}
                </strong>{" "}
                in Selaiyur, Chennai — a warm, CCTV-monitored Montessori learning
                space where joyful play, hands-on discovery, cultural values,
                and{" "}
                <strong className="font-bold text-indigo-950">
                  {SCHOOL_INFO.sisterAcademy}
                </strong>{" "}
                help every child{" "}
                <span className="font-extrabold text-pink-600">
                  Learn · Play · Grow
                </span>
                .
              </p>
            </HeroEntrance>

            <HeroEntrance delay={0.24}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/admissions"
                  className="soft-pill-shadow inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-7 py-3.5 text-base font-extrabold text-white transition hover:brightness-105"
                >
                  Admission Enquiry
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-indigo-200 bg-white px-7 py-3.5 text-base font-extrabold text-indigo-950 transition hover:border-indigo-300 hover:bg-sky-50"
                >
                  Explore Our School
                </Link>
              </div>
            </HeroEntrance>

            <HeroEntrance delay={0.3}>
              <div className="mt-7 flex flex-wrap items-center gap-4 text-sm font-bold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-pink-600" />
                  Eashwari Nagar Extn, Selaiyur
                </span>
                <a
                  href={SCHOOL_INFO.phones[0].href}
                  className="inline-flex items-center gap-1.5 text-indigo-950 hover:text-pink-600"
                >
                  <Phone className="h-4 w-4 text-emerald-600" />
                  {SCHOOL_INFO.phones[0].display}
                </a>
              </div>
            </HeroEntrance>
          </div>

          {/* Hero Visual Collage (Original School Photos) */}
          <div className="lg:col-span-6">
            <HeroEntrance delay={0.14}>
              <div className="relative mx-auto max-w-xl">
                {/* Main Hero Photo */}
                <div className="soft-card-shadow relative overflow-hidden rounded-[2.25rem] border-4 border-white bg-amber-100">
                  <Image
                    src="/images/hero/mount-iq-shapes-day-hero.jpeg"
                    alt="Educator guiding uniformed Mount IQ Pre-School children with Montessori shapes and abacus in Selaiyur"
                    width={1080}
                    height={1080}
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="aspect-square w-full object-cover"
                  />
                </div>

                {/* Floating Crest Badge */}
                <FloatingShape
                  duration={5}
                  yOffset={6}
                  className="absolute -top-4 -left-3 hidden rounded-3xl border border-amber-200 bg-white/95 p-3 shadow-xl backdrop-blur-sm sm:flex sm:items-center sm:gap-3"
                >
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border border-amber-200">
                    <Image
                      src="/brand/mount-iq-logo.png"
                      alt="Mount IQ Crest"
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="pr-2">
                    <p className="font-[family-name:var(--font-fredoka)] text-sm font-bold text-indigo-950">
                      Learn · Play · Grow
                    </p>
                    <p className="text-xs font-bold text-emerald-700">
                      Selaiyur, Chennai
                    </p>
                  </div>
                </FloatingShape>

                {/* Bottom Right Floating Photo Pill */}
                <div className="mt-4 flex items-center gap-3 rounded-3xl border border-pink-200 bg-white/95 p-3 shadow-lg sm:absolute sm:-bottom-5 sm:-right-3 sm:mt-0 sm:max-w-[270px]">
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl">
                    <Image
                      src="/images/classrooms/colour-cup-sorting-table.jpeg"
                      alt="Colour sorting activity at Mount IQ"
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-fredoka)] text-sm font-bold text-indigo-950">
                      Montessori Hands-On Care
                    </p>
                    <p className="text-xs font-semibold text-slate-600">
                      CCTV-monitored joyful classrooms
                    </p>
                  </div>
                </div>
              </div>
            </HeroEntrance>
          </div>
        </div>
      </section>

      {/* 4. TRUST INDICATORS & SCHOOL HIGHLIGHTS */}
      <section className="relative z-10 mx-auto -mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
            const styles = ACCENT_STYLES[item.accent];
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <InteractiveCard
                  className={`soft-card-shadow flex h-full items-start gap-3.5 rounded-3xl border ${styles.border} bg-white p-5`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${styles.iconBg}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="font-[family-name:var(--font-fredoka)] text-base font-bold text-indigo-950">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                </InteractiveCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 5. WELCOME TO MOUNT IQ */}
      <section id="welcome" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border-4 border-amber-100 bg-white shadow-xl">
              <Image
                src="/images/school/mount-iq-onam-welcome-banner.jpeg"
                alt="Children celebrating Onam in front of the Mount IQ International Pre-School banner"
                width={1080}
                height={1080}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-square w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <SectionHeading
              align="left"
              accent="yellow"
              eyebrow="Welcome to Mount IQ"
              title="A Joyful Second Home for Early Discovery in Selaiyur"
              subtitle="Every day at Mount IQ International Pre-School blends caring mentorship, Montessori discovery, and vibrant celebrations so young children feel safe, curious, and proud of what they create."
            />

            <ul className="mt-6 space-y-3 text-sm font-semibold text-slate-700 sm:text-base">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <span>
                  Rooted in the <strong>Montessori Method of Education</strong>{" "}
                  with tactile shapes, colours, counting beads, and guided craft
                  exploration.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <span>
                  Warm, visible teacher support in bright classrooms equipped
                  with <strong>CCTV cameras</strong> and child-sized furniture.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                <span>
                  Home to <strong>Annamalai Academy Classes</strong> offering
                  Abacus, Phonics, Music, Dance, Yoga, Karate, Languages, and
                  LKG–12th subject tuition.
                </span>
              </li>
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-indigo-950 px-6 py-3 text-sm font-extrabold text-white transition hover:bg-indigo-900"
              >
                Read Our Story
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/facilities"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-6 py-3 text-sm font-extrabold text-indigo-950 transition hover:bg-amber-100"
              >
                View Campus Facilities
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5B. DAILY TIMETABLE — TOP PRIORITY */}
      <TimetableSection />

      {/* 5C. ADMISSIONS OPEN (PLAY GROUP, NURSERY, LKG, UKG, DAY CARE) */}
      <AdmissionsHighlightSection />

      {/* 5D. DAY CARE (9 AM–7 PM MON–SAT) & SCHOOL BUS TRANSPORTATION */}
      <DayCareAndTransportSection />

      {/* 5E. LEARNING METHODOLOGY (5 CORE PILLARS) */}
      <LearningMethodologySection />

      {/* 6. OUR LEARNING PHILOSOPHY */}
      <section className="dot-pattern relative bg-sky-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              accent="sky"
              eyebrow="Our Learning Philosophy"
              title="Learn · Play · Grow Through Meaningful Experiences"
              subtitle="We believe early education flourishes when curiosity is guided gently through hands-on play, sensory concepts, and joyful community traditions."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY_PILLARS.map((pillar, idx) => {
              const Icon = PHILOSOPHY_ICONS[idx % PHILOSOPHY_ICONS.length];
              const styles = ACCENT_STYLES[pillar.accent];
              return (
                <Reveal key={pillar.title} delay={idx * 0.08}>
                  <InteractiveCard
                    className={`soft-card-shadow flex h-full flex-col rounded-[2rem] border ${styles.border} bg-white p-6`}
                  >
                    <div
                      className={`flex h-13 w-13 items-center justify-center rounded-2xl ${styles.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-fredoka)] text-xl font-bold text-indigo-950">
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

      {/* 7. PROGRAMS AND AGE GROUPS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              accent="pink"
              eyebrow="Programs & Academy Streams"
              title="Verified Learning Pathways at Mount IQ & Annamalai Academy"
              subtitle="From Montessori Pre-School foundations to skill enrichment, LKG–12th tuition, and educator training courses — every program listed below is directly offered at our Selaiyur campus."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMS.slice(0, 3).map((program, idx) => {
              const styles = ACCENT_STYLES[program.accent];
              return (
                <Reveal key={program.id} delay={idx * 0.08}>
                  <InteractiveCard
                    className={`soft-card-shadow flex h-full flex-col overflow-hidden rounded-[2rem] border ${styles.border} bg-white`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-amber-50">
                      <Image
                        src={program.imageSrc}
                        alt={program.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <span
                        className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-extrabold shadow-sm ${styles.badge}`}
                      >
                        {program.badge}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-pink-600">
                        {program.ageOrLevel}
                      </p>
                      <h3 className="mt-1.5 font-[family-name:var(--font-fredoka)] text-xl font-bold text-indigo-950">
                        {program.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {program.description}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs font-bold text-slate-700">
                        {program.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/programs"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-indigo-950 px-7 py-3 text-sm font-extrabold text-white transition hover:bg-indigo-900"
            >
              Explore All 5 Programs &amp; 20 Academy Classes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7B. KARATE, SILAMBAM, YOGA & EARLY MORNING TUITION */}
      <AcademySpecialBatches />

      {/* 8. WHY PARENTS CHOOSE US */}
      <section className="bg-gradient-to-b from-pink-50/60 via-amber-50/40 to-[#FFFDF7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              accent="orange"
              eyebrow="Why Parents Choose Us"
              title="Trusted by Selaiyur Families for Care, Safety & Holistic Growth"
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              const styles = ACCENT_STYLES[item.accent];
              return (
                <Reveal key={item.title} delay={idx * 0.07}>
                  <div
                    className={`soft-card-shadow flex h-full flex-col rounded-3xl border ${styles.border} bg-white p-6`}
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${styles.iconBg}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-fredoka)] text-lg font-bold text-indigo-950">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. SCHOOL FACILITIES */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              accent="mint"
              eyebrow="School Facilities"
              title="Safe, Child-Friendly Spaces Designed for Little Explorers"
              subtitle="Every facility below is directly showcased in our campus photographs and videos — from CCTV-monitored classrooms and toddler rockers to our music corner and open-air karate terrace."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {previewFacilities.map((facility, idx) => {
              const styles = ACCENT_STYLES[facility.accent];
              return (
                <Reveal key={facility.id} delay={idx * 0.08}>
                  <InteractiveCard
                    className={`soft-card-shadow flex h-full flex-col overflow-hidden rounded-[2rem] border ${styles.border} bg-white sm:flex-row`}
                  >
                    {facility.imageSrc && (
                      <div className="relative aspect-square w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-52">
                        <Image
                          src={facility.imageSrc}
                          alt={facility.imageAlt || facility.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 220px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
                      <span
                        className={`inline-block w-fit rounded-full px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider ${styles.badge}`}
                      >
                        {facility.subtitle}
                      </span>
                      <h3 className="mt-2 font-[family-name:var(--font-fredoka)] text-xl font-bold text-indigo-950">
                        {facility.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {facility.description}
                      </p>
                    </div>
                  </InteractiveCard>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/facilities"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-emerald-300 bg-emerald-50 px-7 py-3 text-sm font-extrabold text-emerald-950 transition hover:bg-emerald-100"
            >
              See All Campus Facilities
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. ACTIVITIES & EVENTS GALLERY */}
      <section id="gallery" className="bg-amber-50/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              accent="yellow"
              eyebrow="School & Activities Gallery"
              title="Moments of Joy, Creativity & Achievement"
              subtitle="Explore our classrooms, kids activities, cultural celebrations, and campus facilities — tap any photo to open the full-screen lightbox."
            />
          </Reveal>

          <div className="mt-10">
            <PhotoGallery showFilters={true} />
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/activities"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-7 py-3 text-sm font-extrabold text-indigo-950 shadow-md transition hover:brightness-105"
            >
              View Dedicated Activities Page
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 11. VIDEO SHOWCASE SECTION */}
      <section id="videos" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              accent="sky"
              eyebrow="Video Gallery"
              title="Little Moments, Wonderful Memories"
              subtitle="Watch original classroom, Montessori activity, indoor play, drawing, keyboard music, and open-terrace Karate clips from our Selaiyur campus."
            />
          </Reveal>

          <div className="mt-12">
            <VideoGalleryGrid />
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/videos"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-sky-200 bg-sky-50 px-6 py-2.5 text-sm font-extrabold text-sky-950 transition hover:bg-sky-100"
            >
              Visit Video Gallery Page
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. PARENT TESTIMONIALS / COMMUNITY REFLECTIONS */}
      <section className="bg-gradient-to-b from-emerald-50/50 to-[#FFFDF7] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading
              accent="mint"
              eyebrow="Community Voices & Milestones"
              title="What Families Experience at Mount IQ"
              subtitle="Rooted in our real classroom practices, safety standards, and our proud 1st Year Annual Celebration & Prize Distribution."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PARENT_REFLECTIONS.map((item, idx) => {
              const styles = ACCENT_STYLES[item.accent];
              return (
                <Reveal key={item.highlight} delay={idx * 0.08}>
                  <div
                    className={`soft-card-shadow flex h-full flex-col justify-between rounded-[2rem] border ${styles.border} bg-white p-6 sm:p-7`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold ${styles.badge}`}
                      >
                        {item.highlight}
                      </span>
                      <p className="mt-4 text-base leading-relaxed text-slate-700">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <p className="mt-5 border-t border-slate-100 pt-4 text-xs font-extrabold uppercase tracking-wider text-indigo-950">
                      {item.context}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. ADMISSION CALL-TO-ACTION & AGE CRITERIA */}
      <section id="admissions" className="px-4 py-10 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-r from-indigo-950 via-purple-900 to-pink-700 px-6 py-10 text-white shadow-2xl sm:px-12 sm:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-64 w-64 rounded-full bg-amber-300/20 blur-3xl"
            />
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-300 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-indigo-950">
                  <Sparkles className="h-3.5 w-3.5" />
                  Admissions Open · 2026–2027 · Selaiyur, Chennai
                </span>
                <h2 className="mt-4 font-[family-name:var(--font-fredoka)] text-3xl font-bold leading-tight sm:text-4xl">
                  Ready to Visit Mount IQ International Pre-School?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-pink-100">
                  Book a campus tour at No: 69, Eashwari Nagar Extn, Selaiyur,
                  meet our Montessori teachers, and review our 2026–2027 Age
                  Criteria for Play Group, Nursery, LKG &amp; UKG.
                </p>
                <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <Link
                    href="/admissions"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-amber-300 px-7 py-3.5 text-base font-extrabold text-indigo-950 transition hover:bg-amber-200"
                  >
                    Apply / Enquire Online
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={SCHOOL_INFO.phones[0].whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-base font-extrabold text-white backdrop-blur-sm transition hover:bg-white/20"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp Desk
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="mx-auto max-w-sm overflow-hidden rounded-3xl border-4 border-white/90 bg-white shadow-2xl">
                  <Image
                    src={AGE_CRITERIA_MEDIA.src}
                    alt={AGE_CRITERIA_MEDIA.alt}
                    width={AGE_CRITERIA_MEDIA.width}
                    height={AGE_CRITERIA_MEDIA.height}
                    sizes="(max-width: 1024px) 100vw, 384px"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 14. LOCATION & CONTACT INFORMATION */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="soft-card-shadow flex h-full flex-col justify-between rounded-[2rem] border border-amber-200/80 bg-white p-6 sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-sky-100 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-900">
                    Find Us in Selaiyur
                  </span>
                  <h2 className="mt-3 font-[family-name:var(--font-fredoka)] text-3xl font-bold text-indigo-950">
                    Visit Our Campus
                  </h2>
                  <div className="mt-5 space-y-4 text-sm text-slate-700">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pink-600" />
                      <div>
                        <p className="font-extrabold text-indigo-950">
                          {SCHOOL_INFO.name}
                        </p>
                        <p className="mt-0.5 leading-relaxed">
                          {SCHOOL_INFO.address.line1}
                          <br />
                          {SCHOOL_INFO.address.line2}
                          <br />
                          {SCHOOL_INFO.address.stateCountry}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      {SCHOOL_INFO.phones.map((phone) => (
                        <a
                          key={phone.display}
                          href={phone.href}
                          className="flex min-h-[44px] items-center gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 font-extrabold text-indigo-950 transition hover:bg-emerald-100"
                        >
                          <Phone className="h-4 w-4 text-emerald-700" />
                          <span>{phone.display}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={SCHOOL_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-indigo-950 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-indigo-900"
                  >
                    Google Maps <ExternalLink className="h-4 w-4" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center rounded-full border border-amber-300 bg-amber-50 px-5 py-2.5 text-sm font-extrabold text-indigo-950 transition hover:bg-amber-100"
                  >
                    Contact Page
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="soft-card-shadow h-full min-h-[320px] overflow-hidden rounded-[2rem] border border-sky-200 bg-sky-50">
                <iframe
                  title="Mount IQ International Pre-School Selaiyur Location Map"
                  src={`https://maps.google.com/maps?q=${SCHOOL_INFO.mapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                  className="h-full min-h-[340px] w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <WaveDivider fillClass="fill-amber-50/70" />
    </div>
  );
}
