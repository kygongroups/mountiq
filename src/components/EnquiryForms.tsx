"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CheckCircle2,
  AlertTriangle,
  Send,
  Loader2,
  MessageCircle,
  Phone,
  Mail,
} from "lucide-react";
import {
  ADMISSION_PROGRAMS,
  admissionEnquirySchema,
  contactEnquirySchema,
  type AdmissionEnquiryInput,
  type ContactEnquiryInput,
} from "@/lib/validation";
import { SCHOOL_INFO } from "@/data/school";

interface SubmitStatus {
  kind: "success" | "unconfigured" | "error";
  message: string;
  whatsappText?: string;
  mailSubject?: string;
}

const INPUT_CLASS =
  "mt-1.5 w-full min-h-[46px] rounded-2xl border border-amber-200 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-950 placeholder:font-normal placeholder:text-slate-400 transition focus:border-pink-400 focus:outline-none focus:ring-4 focus:ring-pink-100";

function StatusBanner({ status }: { status: SubmitStatus | null }) {
  if (!status) return null;

  if (status.kind === "success") {
    return (
      <div
        role="status"
        className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-extrabold">Enquiry Sent Successfully</p>
            <p className="mt-1 leading-relaxed">{status.message}</p>
          </div>
        </div>
      </div>
    );
  }

  const whatsappUrl = status.whatsappText
    ? `https://wa.me/919790909715?text=${encodeURIComponent(status.whatsappText)}`
    : SCHOOL_INFO.phones[0].whatsappHref;
  const targetEmail = SCHOOL_INFO.email || "kasthuriannamalai43631@gmail.com";
  const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
    status.mailSubject || "Mount IQ International Pre-School Enquiry"
  )}&body=${encodeURIComponent(status.whatsappText || "")}`;

  if (status.kind === "unconfigured") {
    return (
      <div
        role="status"
        className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/80 p-5 text-sm text-indigo-950"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div className="flex-1">
            <p className="font-extrabold text-base">
              Choose Email or WhatsApp to Send
            </p>
            <p className="mt-1 leading-relaxed text-slate-700">
              Your details are ready. Tap Email or WhatsApp below to send your
              enquiry directly to our admissions team.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <a
                href={mailtoUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-950 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-indigo-900"
              >
                <Mail className="h-4 w-4" />
                Send via Email
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Send on WhatsApp
              </a>
              <a
                href={SCHOOL_INFO.phones[0].href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2.5 text-xs font-extrabold text-indigo-950 transition hover:bg-sky-100"
              >
                <Phone className="h-4 w-4" />
                Call {SCHOOL_INFO.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
    >
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
        <div className="flex-1">
          <p className="font-extrabold">Could Not Submit Enquiry</p>
          <p className="mt-1 leading-relaxed">{status.message}</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <a
              href={mailtoUrl}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-indigo-950 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-indigo-900"
            >
              <Mail className="h-4 w-4" />
              Send via Email
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              Send on WhatsApp
            </a>
            <a
              href={SCHOOL_INFO.phones[0].href}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-amber-300 bg-white px-4 py-2 text-xs font-extrabold text-indigo-950 transition hover:bg-amber-100"
            >
              <Phone className="h-4 w-4" />
              Call {SCHOOL_INFO.phones[0].display}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function AdmissionEnquiryForm() {
  const [status, setStatus] = useState<SubmitStatus | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AdmissionEnquiryInput>({
    resolver: zodResolver(admissionEnquirySchema) as never,
    defaultValues: {
      type: "admission",
      childName: "",
      parentName: "",
      phone: "",
      email: "",
      childAge: "",
      interestedProgram: ADMISSION_PROGRAMS[0],
      message: "",
    },
  });

  const onSubmit = async (values: AdmissionEnquiryInput) => {
    setStatus(null);
    const whatsappSummary = [
      "Hello Mount IQ International Pre-School, I would like to submit an Admission Enquiry:",
      `Child Name: ${values.childName}`,
      `Child Age: ${values.childAge}`,
      `Parent Name: ${values.parentName}`,
      `Phone: ${values.phone}`,
      `Email: ${values.email}`,
      `Program: ${values.interestedProgram}`,
      values.message ? `Notes: ${values.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, type: "admission" }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.ok) {
        setStatus({
          kind: "success",
          message:
            data.message ||
            "Thank you! Your admission enquiry has been sent to our Selaiyur office.",
        });
        reset();
        return;
      }

      if (response.status === 503 && data.code === "BACKEND_NOT_CONFIGURED") {
        setStatus({
          kind: "unconfigured",
          message: data.message,
          whatsappText: whatsappSummary,
          mailSubject: `Admission Enquiry: ${values.childName}`,
        });
        return;
      }

      setStatus({
        kind: "error",
        message:
          data.message ||
          "We could not complete your submission right now. Please try Email, WhatsApp or call us directly.",
        whatsappText: whatsappSummary,
        mailSubject: `Admission Enquiry: ${values.childName}`,
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "Network error while contacting the server. You can send your validated details directly via Email, WhatsApp or call us.",
        whatsappText: whatsappSummary,
        mailSubject: `Admission Enquiry: ${values.childName}`,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="soft-card-shadow rounded-[2rem] border border-amber-200/80 bg-white p-5 sm:p-8"
    >
      <h3 className="font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950">
        Admission Enquiry Form
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        Share your child&apos;s details and preferred program. Our Selaiyur
        admissions team will guide you on batch availability and campus visits.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="childName"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Child&apos;s Name *
          </label>
          <input
            id="childName"
            type="text"
            placeholder="e.g., Aarav K."
            {...register("childName")}
            className={INPUT_CLASS}
          />
          {errors.childName && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.childName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="childAge"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Child&apos;s Age *
          </label>
          <input
            id="childAge"
            type="text"
            placeholder="e.g., 3 years 4 months"
            {...register("childAge")}
            className={INPUT_CLASS}
          />
          {errors.childAge && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.childAge.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="parentName"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Parent / Guardian Name *
          </label>
          <input
            id="parentName"
            type="text"
            placeholder="e.g., Karthik S."
            {...register("parentName")}
            className={INPUT_CLASS}
          />
          {errors.parentName && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.parentName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="e.g., 98765 43210"
            {...register("phone")}
            className={INPUT_CLASS}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="email"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            placeholder="parent@example.com"
            {...register("email")}
            className={INPUT_CLASS}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="interestedProgram"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Interested Program *
          </label>
          <select
            id="interestedProgram"
            {...register("interestedProgram")}
            className={INPUT_CLASS}
          >
            {ADMISSION_PROGRAMS.map((program) => (
              <option key={program} value={program}>
                {program}
              </option>
            ))}
          </select>
          {errors.interestedProgram && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.interestedProgram.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Message / Questions (Optional)
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Preferred campus visit timing, specific academy class interest, or questions..."
            {...register("message")}
            className={`${INPUT_CLASS} min-h-[110px] resize-y`}
          />
          {errors.message && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 px-6 py-3 text-base font-extrabold text-white shadow-lg shadow-pink-500/20 transition hover:brightness-105 disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Admission Enquiry
          </>
        )}
      </button>

      <StatusBanner status={status} />
    </form>
  );
}

export function ContactEnquiryForm() {
  const [status, setStatus] = useState<SubmitStatus | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactEnquiryInput>({
    resolver: zodResolver(contactEnquirySchema) as never,
    defaultValues: {
      type: "contact",
      name: "",
      phone: "",
      email: "",
      subject: "Campus Visit & General Enquiry",
      message: "",
    },
  });

  const onSubmit = async (values: ContactEnquiryInput) => {
    setStatus(null);
    const whatsappSummary = [
      "Hello Mount IQ International Pre-School, I have a contact enquiry:",
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
      values.email ? `Email: ${values.email}` : "",
      `Subject: ${values.subject}`,
      `Message: ${values.message}`,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, type: "contact" }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.ok) {
        setStatus({
          kind: "success",
          message:
            data.message ||
            "Thank you for reaching out! Our team will respond shortly.",
        });
        reset();
        return;
      }

      if (response.status === 503 && data.code === "BACKEND_NOT_CONFIGURED") {
        setStatus({
          kind: "unconfigured",
          message: data.message,
          whatsappText: whatsappSummary,
          mailSubject: `Website Contact: ${values.subject}`,
        });
        return;
      }

      setStatus({
        kind: "error",
        message:
          data.message ||
          "Could not send your message online. Please use Email, WhatsApp or call us directly.",
        whatsappText: whatsappSummary,
        mailSubject: `Website Contact: ${values.subject}`,
      });
    } catch {
      setStatus({
        kind: "error",
        message:
          "Network error while sending your message. Please use Email, WhatsApp or call +91 97909 09715.",
        whatsappText: whatsappSummary,
        mailSubject: `Website Contact: ${values.subject}`,
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="soft-card-shadow rounded-[2rem] border border-sky-200/80 bg-white p-5 sm:p-8"
    >
      <h3 className="font-[family-name:var(--font-fredoka)] text-2xl font-bold text-indigo-950">
        Send Us a Message
      </h3>
      <p className="mt-1 text-sm text-slate-600">
        Questions about Montessori Preschool, Annamalai Academy classes, or
        Teacher Training? Write to us below.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Full name"
            {...register("name")}
            className={INPUT_CLASS}
          />
          {errors.name && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Phone Number *
          </label>
          <input
            id="contact-phone"
            type="tel"
            placeholder="10-digit mobile number"
            {...register("phone")}
            className={INPUT_CLASS}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Email (Optional)
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            {...register("email")}
            className={INPUT_CLASS}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            {...register("subject")}
            className={INPUT_CLASS}
          />
          {errors.subject && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-message"
            className="block text-xs font-extrabold uppercase tracking-wider text-indigo-950"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={4}
            placeholder="How can our Selaiyur team help you?"
            {...register("message")}
            className={`${INPUT_CLASS} min-h-[110px] resize-y`}
          />
          {errors.message && (
            <p className="mt-1 text-xs font-bold text-rose-600">
              {errors.message.message}
            </p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-indigo-950 px-6 py-3 text-base font-extrabold text-white shadow-md transition hover:bg-indigo-900 disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Sending Message...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Message
          </>
        )}
      </button>

      <StatusBanner status={status} />
    </form>
  );
}
