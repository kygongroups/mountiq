import { NextResponse } from "next/server";
import {
  admissionEnquirySchema,
  contactEnquirySchema,
} from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid request payload." },
        { status: 400 }
      );
    }

    const formType = body.type === "contact" ? "contact" : "admission";
    const parsed =
      formType === "contact"
        ? contactEnquirySchema.safeParse(body)
        : admissionEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please check the highlighted form fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const payload = {
      ...parsed.data,
      submittedAt: new Date().toISOString(),
      school: "Mount IQ International Pre-School, Selaiyur, Chennai",
    };

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
    const webhookSecret = process.env.ENQUIRY_WEBHOOK_SECRET?.trim();
    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const resendTo =
      process.env.ENQUIRY_TO_EMAIL?.trim() || "kasthuriannamalai43631@gmail.com";
    const resendFrom =
      process.env.ENQUIRY_FROM_EMAIL?.trim() ||
      "Mount IQ Website <onboarding@resend.dev>";

    if (webhookUrl) {
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
        Accept: "application/json",
      };
      if (webhookSecret) {
        headers.Authorization = `Bearer ${webhookSecret}`;
      }

      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({ ...payload, toEmail: resendTo }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Enquiry service responded with an error. Please try calling +91 97909 09715.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivery: "webhook",
        message:
          "Your enquiry has been received by Mount IQ International Pre-School. Our admissions desk will reach out shortly.",
      });
    }

    if (resendApiKey && resendTo) {
      const subject =
        formType === "admission"
          ? `Admission Enquiry: ${"childName" in parsed.data ? parsed.data.childName : "New Child"}`
          : `Website Contact: ${"subject" in parsed.data ? parsed.data.subject : "General Enquiry"}`;

      const lines = Object.entries(payload).map(
        ([key, value]) => `${key}: ${value || "-"}`
      );

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [resendTo],
          subject,
          text: lines.join("\n"),
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email delivery failed on the server. Please call or WhatsApp +91 97909 09715.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivery: "resend",
        message:
          "Your enquiry has been emailed to Mount IQ International Pre-School. We will get back to you soon.",
      });
    }

    return NextResponse.json(
      {
        ok: false,
        code: "BACKEND_NOT_CONFIGURED",
        message:
          "Server email API key (RESEND_API_KEY or ENQUIRY_WEBHOOK_URL) is not set yet. Use the 1-tap Email or WhatsApp buttons below to send your details directly to kasthuriannamalai43631@gmail.com.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message:
          "Unexpected error while submitting your enquiry. Please try again or call +91 97909 09715.",
      },
      { status: 500 }
    );
  }
}
