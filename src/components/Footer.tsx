import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, MessageCircle, ExternalLink, Heart } from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";

const QUICK_LINKS = [
  { href: "/about", label: "About Mount IQ" },
  { href: "/programs", label: "Programs & Classes" },
  { href: "/facilities", label: "School Facilities" },
  { href: "/activities", label: "Activities Gallery" },
  { href: "/videos", label: "Video Gallery" },
  { href: "/admissions", label: "Admissions" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer() {
  return (
    <footer className="relative mt-16 border-t border-amber-200/70 bg-gradient-to-b from-amber-50/70 via-pink-50/40 to-sky-50/60 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-amber-300 bg-white shadow-sm">
                <Image
                  src="/brand/mount-iq-logo.png"
                  alt="Mount IQ International Pre-School Logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-[family-name:var(--font-fredoka)] text-lg font-bold text-indigo-950">
                  Mount IQ
                </p>
                <p className="text-xs font-extrabold uppercase tracking-wider text-pink-600">
                  International Pre-School
                </p>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {SCHOOL_INFO.methodology} in Selaiyur, Chennai. Nurturing curious
              young minds through joyful play, cultural values, and holistic
              enrichment under{" "}
              <span className="font-bold text-indigo-950">
                {SCHOOL_INFO.sisterAcademy}
              </span>
              .
            </p>
            <div className="mt-4 inline-flex rounded-full bg-amber-200/80 px-3.5 py-1 text-xs font-extrabold tracking-wide text-indigo-950">
              {SCHOOL_INFO.tagline}
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-[family-name:var(--font-fredoka)] text-base font-bold text-indigo-950">
              Explore Our School
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-slate-600 transition hover:text-pink-600"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Programs */}
          <div>
            <h3 className="font-[family-name:var(--font-fredoka)] text-base font-bold text-indigo-950">
              Verified Offerings
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-slate-600">
              <li>Montessori Pre-School</li>
              <li>Annamalai Academy Classes</li>
              <li>Abacus, Vedic Maths &amp; Phonics</li>
              <li>Music, Dance, Drawing &amp; Yoga</li>
              <li>Karate &amp; Chess Training</li>
              <li>Subject Tuition (LKG to 12th)</li>
              <li>Teacher Training Courses</li>
            </ul>
          </div>

          {/* Campus Contact */}
          <div>
            <h3 className="font-[family-name:var(--font-fredoka)] text-base font-bold text-indigo-950">
              Visit &amp; Connect
            </h3>
            <div className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink-600" />
                <div>
                  <p className="font-bold text-indigo-950">Selaiyur Campus</p>
                  <p className="text-slate-600">
                    {SCHOOL_INFO.address.line1}
                    <br />
                    {SCHOOL_INFO.address.line2}
                    <br />
                    {SCHOOL_INFO.address.stateCountry}
                  </p>
                  <a
                    href={SCHOOL_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 text-xs font-extrabold text-sky-700 hover:underline"
                  >
                    Open in Google Maps <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="space-y-1.5">
                {SCHOOL_INFO.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="flex min-h-[36px] items-center gap-2.5 font-bold text-indigo-950 transition hover:text-pink-600"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-emerald-600" />
                    <span>{phone.display}</span>
                  </a>
                ))}
              </div>

              <a
                href={SCHOOL_INFO.phones[0].whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Admissions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-amber-200/70 pt-6 text-center text-xs font-semibold text-slate-500 sm:flex-row sm:text-left">
          <p>
            © {new Date().getFullYear()} {SCHOOL_INFO.name}, Selaiyur, Chennai.
            All rights reserved.
          </p>
          <p className="inline-flex flex-wrap items-center justify-center gap-1 text-slate-600">
            Crafted with{" "}
            <Heart className="h-3.5 w-3.5 fill-pink-500 text-pink-500" /> by{" "}
            <a
              href="https://kygongroups.me"
              target="_blank"
              rel="noopener noreferrer"
              className="font-extrabold text-indigo-950 underline decoration-pink-400/70 underline-offset-2 transition hover:text-pink-600"
            >
              Kygon Groups
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
