import { z } from "zod";

export const ADMISSION_PROGRAMS = [
  "Mount IQ Montessori Pre-School (Play Group / Nursery / LKG / UKG)",
  "Day Care (Mon–Sat · 9:00 AM to 7:00 PM · Flexible Timing)",
  "School Bus Transportation Enquiry",
  "Annamalai Academy · Karate (Separate Batches for Kids & Adults)",
  "Annamalai Academy · Silambam (Separate Batches for Kids & Adults)",
  "Annamalai Academy · Yoga (Separate Batches for Kids & Adults)",
  "Early Morning Subject Tuition (5th to 12th · All / Individual Subjects)",
  "Annamalai Academy · Abacus / Vedic Maths / Phonics",
  "Annamalai Academy · Arts, Dance & Music",
  "Subject Tuition (LKG to 12th)",
  "Teacher Training Course (Montessori / Abacus / Vedic Maths / Phonics)",
] as const;

export const admissionEnquirySchema = z.object({
  type: z.literal("admission").default("admission"),
  childName: z
    .string()
    .trim()
    .min(2, "Please enter your child's name (at least 2 characters).")
    .max(80, "Child's name is too long."),
  parentName: z
    .string()
    .trim()
    .min(2, "Please enter parent or guardian name.")
    .max(80, "Parent name is too long."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s-]{10,15}$/,
      "Please enter a valid 10-digit Indian mobile number."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email address is too long."),
  childAge: z
    .string()
    .trim()
    .min(1, "Please enter your child's age.")
    .max(30, "Please enter a concise age (e.g., 3.5 years)."),
  interestedProgram: z
    .string()
    .trim()
    .min(2, "Please choose a programme of interest."),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be under 1000 characters.")
    .optional()
    .default(""),
});

export type AdmissionEnquiryInput = z.infer<typeof admissionEnquirySchema>;

export const contactEnquirySchema = z.object({
  type: z.literal("contact").default("contact"),
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(80, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s-]{10,15}$/,
      "Please enter a valid 10-digit phone number."
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  subject: z
    .string()
    .trim()
    .min(2, "Please select or enter a subject.")
    .max(120, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a short message (at least 10 characters).")
    .max(1000, "Message must be under 1000 characters."),
});

export type ContactEnquiryInput = z.infer<typeof contactEnquirySchema>;
