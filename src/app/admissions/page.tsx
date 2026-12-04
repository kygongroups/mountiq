import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin, ShieldCheck, Settings2 } from "lucide-react";
import { ADMISSION_STEPS, SCHOOL_INFO } from "@/data/school";
import { PageHeroBanner } from "@/components/ThemeHelpers";
import { AdmissionEnquiryForm } from "@/components/EnquiryForms";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Admissions & Enquiry",
  description:
    "Apply or enquire for admissions at Mount IQ International Pre-School & Annamalai Academy Classes in Selaiyur, Chennai. Call +91 97909 09715 or +91 98849 22105.",
};

export default function AdmissionsPage() {
  return (
    <div>
      <PageHeroBanner
        accent="pink"
        eyebrow="Admissions Open · Selaiyur"
        title="Begin Your Child's Joyful Learning Journey"
        description="Follow our simple four-step admission process, submit your enquiry below, or reach our Selaiyur admissions desk directly by phone or WhatsApp."
      />

      {/* Admission Process Steps */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="soft-card-shadow flex h-full flex-col rounded-3xl border border-amber-200/80 bg-white p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-200/80 font-[family-name:var(--font-fredoka)] text-base font-bold text-indigo-950">
                    {item.step}
                  </span>
                  <h2 className="mt-4 font-[family-name:var(--font-fredoka)] text-xl font-bold text-indigo-950">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Direct Contact Sidebar */}
      <section className="py-8 sm:py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-7">
            <AdmissionEnquiryForm />
          </Reveal>

          <Reveal delay={0.08} className="space-y-6 lg:col-span-5">
            <div className="soft-card-shadow rounded-[2rem] border border-sky-200/80 bg-white p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950">
                Direct Admissions Desk
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Prefer speaking directly with our coordinator about age-group
                placement, Montessori timings, or Annamalai Academy classes?
              </p>

              <div className="mt-5 space-y-3">
                {SCHOOL_INFO.phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="flex min-h-[48px] items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm font-extrabold text-indigo-950 transition hover:bg-emerald-100"
                  >
                    <span className="flex items-center gap-2.5">
                      <Phone className="h-4 w-4 text-emerald-700" />
                      {phone.display}
                    </span>
                    <span className="text-xs font-bold text-emerald-800">
                      Tap to Call
                    </span>
                  </a>
                ))}

                <a
                  href={SCHOOL_INFO.phones[0].whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-2xl bg-amber-50/80 p-4 text-sm text-slate-700">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pink-600" />
                <div>
                  <p className="font-extrabold text-indigo-950">
                    Selaiyur Campus Address
                  </p>
                  <p className="mt-0.5 leading-relaxed">
                    {SCHOOL_INFO.address.full}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-indigo-200/70 bg-indigo-50/60 p-6 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-indigo-700" />
                <div>
                  <h3 className="font-[family-name:var(--font-fredoka)] text-base font-bold text-indigo-950">
                    Transparent Submission Handling
                  </h3>
                  <p className="mt-1 leading-relaxed">
                    This form validates every field and submits to{" "}
                    <code className="rounded bg-white px-1.5 py-0.5 text-xs font-bold text-indigo-950">
                      /api/enquiries
                    </code>
                    . If email or webhook delivery is not yet configured on the
                    server, it never fakes success and lets parents send the
                    validated enquiry straight to our verified WhatsApp desk.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 border-t border-indigo-200/60 pt-4 text-xs text-slate-600">
                <Settings2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-700" />
                <p>
                  Site admins: configure{" "}
                  <code className="font-bold">ENQUIRY_WEBHOOK_URL</code> or{" "}
                  <code className="font-bold">
                    RESEND_API_KEY + ENQUIRY_TO_EMAIL
                  </code>{" "}
                  in <code className="font-bold">.env.local</code> (see{" "}
                  <code className="font-bold">ADMISSIONS_SETUP.md</code>).
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
