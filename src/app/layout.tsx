import type { Metadata } from "next";
import { Nunito, Fredoka } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MotionProvider } from "@/components/MotionPrimitives";
import { SCHOOL_INFO } from "@/data/school";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "Mount IQ International Pre-School | Montessori Preschool in Selaiyur, Chennai",
    template: "%s | Mount IQ International Pre-School, Selaiyur",
  },
  description:
    "Mount IQ International Pre-School in Selaiyur, Chennai — Montessori Method of Education (Learn · Play · Grow) & Annamalai Academy Classes. Admissions open! Call +91 97909 09715.",
  keywords: [
    "Mount IQ International Pre-School",
    "Preschool in Selaiyur Chennai",
    "Montessori Preschool Selaiyur",
    "Kindergarten Selaiyur 600073",
    "Annamalai Academy Classes Selaiyur",
    "Abacus Phonics Karate Dance Selaiyur",
  ],
  verification: {
    google: "tmdmmug2wDJ73m3D8MsxbemglYVEvvqIehpIlFEPtOE",
  },
  openGraph: {
    title: "Mount IQ International Pre-School · Selaiyur, Chennai",
    description:
      "Where Little Minds Grow Into Big Dreams. Montessori Pre-School & Annamalai Academy Classes at No: 69, Eashwari Nagar Extn, Selaiyur, Chennai.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Preschool",
    name: SCHOOL_INFO.name,
    description: `${SCHOOL_INFO.methodology} — ${SCHOOL_INFO.tagline}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "No: 69, Eashwari Nagar Extn, Selaiyur",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600073",
      addressCountry: "IN",
    },
    telephone: ["+919790909715", "+919884922105"],
  };

  return (
    <html lang="en" className={`${nunito.variable} ${fredoka.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
