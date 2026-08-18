import type { Metadata } from "next";
import MissionClient from "./MissionClient";

export const metadata: Metadata = {
  title: "Our Mission & Story | Little Angel Medical",
  description:
    "Learn about our mission to equip parents with AI-driven child health assessment tools, our founding story in Montréal, and our commitment to data security and clinical integrity.",
};

const missionSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "Our Mission & Story - Little Angel Medical",
  "description": "The mission of Little Angel Medical is to equip parents with powerful, AI-driven digital tools to watch over and care for their child's health, making pediatric symptom tracking accessible, legitimate, and secure.",
  "publisher": {
    "@type": "Organization",
    "name": "Little Angel Medical",
    "url": "https://littleangelmedical.com",
    "logo": "https://littleangelmedical.com/logo-icon.png",
    "email": "info@littleangelmedical.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1155 Rue Metcalfe, Suite 1588",
      "addressLocality": "Montréal",
      "addressRegion": "QC",
      "postalCode": "H3B 2V6",
      "addressCountry": "CA"
    }
  }
};

export default function MissionPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(missionSchema) }}
      />
      <main className="flex-1 bg-brand-white">
        {/* Header Hero */}
        <section className="relative overflow-hidden py-12 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 top-1/4 h-80 w-80 rounded-full bg-brand-sky/25 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-10">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-slate">
              Who We Are
            </span>
            <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
              Our Mission
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-slate">
              Equipping parents with advanced AI tools to watch over and track their child&apos;s health, bringing safety and clinical insights directly to the home.
            </p>
          </div>
        </section>

        {/* Mission Details Client Component */}
        <MissionClient />
      </main>
    </>
  );
}
