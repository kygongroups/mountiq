import type { Metadata } from "next";
import { PageHeroBanner } from "@/components/ThemeHelpers";
import { PhotoGallery } from "@/components/PhotoGallery";

export const metadata: Metadata = {
  title: "Activities & Photo Gallery",
  description:
    "Browse authentic photos of Mount IQ International Pre-School activities, Shapes Day, Yellow Day, Green Day, Onam, Janmashtami, Independence Day, Gandhi Jayanthi, and Annual Awards.",
};

export default function ActivitiesPage() {
  return (
    <div>
      <PageHeroBanner
        accent="orange"
        eyebrow="Activities & Events Gallery"
        title="Joyful Days, Colour Celebrations & Annual Awards"
        description="Tap any category to filter, or select any photograph to view it full-screen in our interactive lightbox."
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <PhotoGallery showFilters />
        </div>
      </section>
    </div>
  );
}
