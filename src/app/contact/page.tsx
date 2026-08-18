import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us | Little Angel Medical",
  description:
    "Get in touch with the Little Angel Medical team for general support, partnership opportunities, scientific advisory, or investment inquiries.",
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact Us - Little Angel Medical",
  "description": "Get in touch with the Little Angel Medical team. Reach out via email or contact our Montréal HQ for support, partnership, or investor inquiries.",
  "mainEntity": {
    "@type": "Organization",
    "name": "Little Angel Medical",
    "url": "https://littleangelmedical.com",
    "email": "info@littleangelmedical.com",
    "logo": "https://littleangelmedical.com/logo-icon.png",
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

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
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
              Contact Center
            </span>
            <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
              Contact Us
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-slate">
              We&apos;re here to help. Reach out to our support, partnership, or research teams, and we&apos;ll get back to you shortly.
            </p>
          </div>
        </section>

        {/* Interactive Contact Details & Form */}
        <ContactClient />
      </main>
    </>
  );
}
