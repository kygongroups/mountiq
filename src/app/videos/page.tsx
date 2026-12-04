import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeroBanner } from "@/components/ThemeHelpers";
import { VideoGalleryGrid } from "@/components/VideoGalleryGrid";

export const metadata: Metadata = {
  title: "Video Gallery",
  description:
    "Watch original school videos from Mount IQ International Pre-School & Annamalai Academy in Selaiyur: Green Day classroom tour, keyboard music practice, and terrace Karate training.",
};

export default function VideosPage() {
  return (
    <div>
      <PageHeroBanner
        accent="sky"
        eyebrow="Original School Videos"
        title="Experience Mount IQ & Annamalai Academy in Motion"
        description="Explore our original campus video clips featuring Green Day classroom decorations, instrumental keyboard practice, and open-air terrace Karate classes."
      />

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VideoGalleryGrid />

          <div className="mt-14 rounded-[2rem] border border-amber-200 bg-amber-50/70 p-6 text-center sm:p-8">
            <h2 className="font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950">
              Want to Visit Our Selaiyur Campus in Person?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Walk through our classrooms, meet our educators, and see how
              Montessori learning and Annamalai Academy classes come together.
            </p>
            <div className="mt-5">
              <Link
                href="/admissions"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-indigo-950 px-7 py-3 text-sm font-extrabold text-white transition hover:bg-indigo-900"
              >
                Request a Campus Tour
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
