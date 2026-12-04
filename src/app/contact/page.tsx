import type { Metadata } from "next";
import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  Mail,
} from "lucide-react";
import { SCHOOL_INFO } from "@/data/school";
import { PageHeroBanner } from "@/components/ThemeHelpers";
import { ContactEnquiryForm } from "@/components/EnquiryForms";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Mount IQ International Pre-School at No: 69, Eashwari Nagar Extn, Selaiyur, Chennai - 600 073. Call +91 97909 09715 or +91 98849 22105, or message us on WhatsApp.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHeroBanner
        accent="mint"
        eyebrow="Get in Touch"
        title="Visit or Contact Our Selaiyur Campus"
        description="Reach Mount IQ International Pre-School & Annamalai Academy Classes using our verified phone numbers, WhatsApp desk, Google Maps directions, or the contact form below."
      />

      <section className="py-10 sm:py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Verified Contact Details */}
          <Reveal className="space-y-6 lg:col-span-5">
            <div className="soft-card-shadow rounded-[2rem] border border-amber-200/80 bg-white p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950">
                Verified School Contact
              </h2>

              <div className="mt-5 space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-pink-100 text-pink-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-extrabold text-indigo-950">
                      Campus Address
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-600">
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
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-extrabold text-sky-700 hover:underline"
                    >
                      Open Directions in Google Maps
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-slate-100 pt-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Phone Numbers
                  </p>
                  {SCHOOL_INFO.phones.map((phone) => (
                    <a
                      key={phone.display}
                      href={phone.href}
                      className="flex min-h-[46px] items-center justify-between rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-2.5 font-extrabold text-indigo-950 transition hover:bg-sky-100"
                    >
                      <span className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 text-sky-700" />
                        {phone.display}
                      </span>
                      <span className="text-xs text-sky-800">Call Now</span>
                    </a>
                  ))}
                </div>

                <div className="space-y-2.5 border-t border-slate-100 pt-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Instant WhatsApp Enquiry
                  </p>
                  <a
                    href={SCHOOL_INFO.phones[0].whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp {SCHOOL_INFO.phones[0].display}
                  </a>
                </div>

                {SCHOOL_INFO.email && (
                  <div className="border-t border-slate-100 pt-5">
                    <a
                      href={`mailto:${SCHOOL_INFO.email}`}
                      className="flex min-h-[46px] items-center gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 font-extrabold text-indigo-950 transition hover:bg-amber-100"
                    >
                      <Mail className="h-4 w-4 text-amber-700" />
                      <span>{SCHOOL_INFO.email}</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Map Embed */}
            <div className="soft-card-shadow overflow-hidden rounded-[2rem] border border-sky-200 bg-sky-50">
              <iframe
                title="Mount IQ International Pre-School Selaiyur Map"
                src={`https://maps.google.com/maps?q=${SCHOOL_INFO.mapsEmbedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <ContactEnquiryForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
