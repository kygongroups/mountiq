import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { FACILITIES } from "@/data/school";
import { ACCENT_STYLES, PageHeroBanner } from "@/components/ThemeHelpers";
import { Reveal, InteractiveCard } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "School Facilities",
  description:
    "Explore Mount IQ International Pre-School facilities in Selaiyur: CCTV-monitored classrooms, child-sized furniture, indoor rockers, sensory stations, music room, and open-terrace karate space.",
};

export default function FacilitiesPage() {
  return (
    <div>
      <PageHeroBanner
        accent="mint"
        eyebrow="Campus Environment"
        title="Facilities Built Around Child Safety & Curiosity"
        description="Every learning space shown below is verified from real photographs and videos captured inside our Selaiyur campus."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {FACILITIES.map((facility, idx) => {
            const styles = ACCENT_STYLES[facility.accent];
            const reverse = idx % 2 === 1;
            return (
              <Reveal key={facility.id} delay={0.05}>
                <InteractiveCard
                  className={`soft-card-shadow grid grid-cols-1 overflow-hidden rounded-[2rem] border ${styles.border} bg-white lg:grid-cols-12`}
                >
                  <div
                    className={`relative min-h-[260px] bg-indigo-950/5 lg:col-span-5 ${
                      reverse ? "lg:order-2" : ""
                    }`}
                  >
                    {facility.imageSrc ? (
                      <Image
                        src={facility.imageSrc}
                        alt={facility.imageAlt || facility.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                      />
                    ) : facility.videoSrc ? (
                      <video
                        src={`${facility.videoSrc}#t=0.5`}
                        controls
                        preload="metadata"
                        playsInline
                        className="h-full max-h-[380px] w-full bg-indigo-950 object-contain"
                      />
                    ) : null}
                  </div>

                  <div className="flex flex-col justify-center p-6 sm:p-9 lg:col-span-7">
                    <span
                      className={`inline-block w-fit rounded-full px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider ${styles.badge}`}
                    >
                      {facility.subtitle}
                    </span>
                    <h2 className="mt-3 font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950 sm:text-3xl">
                      {facility.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      {facility.description}
                    </p>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {facility.observedFeatures.map((feature) => (
                        <div
                          key={feature}
                          className={`flex items-start gap-2 rounded-2xl ${styles.bgSoft} p-3 text-xs font-bold text-indigo-950`}
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </InteractiveCard>
              </Reveal>
            );
          })}
        </div>

        <div className="mx-auto mt-14 max-w-4xl px-4 text-center">
          <Link
            href="/admissions"
            className="soft-pill-shadow inline-flex min-h-[50px] items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-8 py-3.5 text-base font-extrabold text-white transition hover:brightness-105"
          >
            Schedule a Campus Tour in Selaiyur
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
