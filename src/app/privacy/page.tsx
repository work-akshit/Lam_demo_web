import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Little Angel Medical",
  description:
    "Review the Little Angel Medical Privacy Policy. Learn about our commitment to fully encrypting and protecting your child's health records, assessments, and parent account details.",
};

const privacySchema = {
  "@context": "https://schema.org",
  "@type": "PrivacyPolicy",
  "name": "Privacy Policy - Little Angel Medical",
  "description": "Learn how Little Angel Medical collects, encrypts, and safeguards parent accounts and child health check records.",
  "url": "https://littleangelmedical.com/privacy",
  "publishingPrinciples": "https://littleangelmedical.com/privacy",
  "publisher": {
    "@type": "Organization",
    "name": "Little Angel Medical",
    "url": "https://littleangelmedical.com"
  }
};

export default function PrivacyPage() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacySchema) }}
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

          <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-slate">
              Legal Documents
            </span>
            <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
              Privacy Policy
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm text-brand-slate">
              Last Updated: {currentDate}
            </p>
          </div>
        </section>

        {/* Content Document */}
        <section className="relative pb-20">
          <div className="mx-auto max-w-5xl px-6 text-base leading-relaxed text-brand-slate sm:px-10">
            <div className="rounded-4xl border border-brand-navy/5 bg-brand-white p-6 shadow-md sm:p-10 space-y-8">
              {/* Introduction */}
              <div>
                <p>
                  At <strong>Little Angel Medical (LAM)</strong>, we understand that your family&apos;s health and privacy are deeply personal and important. We are committed to developing advanced AI-powered child health screening tools while maintaining the highest standards of data protection.
                </p>
                <p className="mt-4">
                  This Privacy Policy describes how we collect, use, encrypt, store, and protect the information you provide when using our mobile applications (the &quot;LAM Child Health App&quot;), services, and official website.
                </p>
              </div>

              {/* Data We Collect */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-brand-navy">1. Information We Collect</h2>
                <p>
                  To provide our screening features, we may collect the following types of information:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Parent Account Information:</strong> Full name, email address, and confirmation of legal guardianship.
                  </li>
                  <li>
                    <strong>Child Profile Details:</strong> Age, month of birth, gender, and developmental checklists (such as tummy time counts).
                  </li>
                  <li>
                    <strong>Health Screening Inputs:</strong> Video recordings of baby head shapes (for Flat Head Check), audio records of coughs (for Cough Check), images of skin symptoms, and manual entry of vital metrics (pulse, oxygen saturation, temperature).
                  </li>
                  <li>
                    <strong>App Usage Diagnostics:</strong> Device type, operating system version, and general, anonymous app crash telemetry.
                  </li>
                </ul>
              </div>

              {/* How We Use Your Data */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-brand-navy">2. How We Use Your Information</h2>
                <p>
                  The data you upload is utilized solely to deliver decision-support and tracking services:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    To analyze images, video, and audio to provide immediate, screening-grade checks (e.g. assessing plagiocephaly risk or cough traits).
                  </li>
                  <li>
                    To power <strong>LIA</strong>, our pediatric chatbot triage assistant, which suggests guidance based on symptom questionnaires.
                  </li>
                  <li>
                    To generate local, parent-owned logs of your child&apos;s development history, which you can choose to share with your pediatrician.
                  </li>
                  <li>
                    To improve and train our AI models using strictly non-identifiable, aggregated clinical datasets.
                  </li>
                </ul>
              </div>

              {/* Security and Encryption */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-brand-navy">3. Security and Encryption</h2>
                <p>
                  We prioritize security at every level to prevent unauthorized access or disclosure:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Full Encryption:</strong> All data, media files, and images are fully encrypted both in transit (SSL/TLS) and at rest.
                  </li>
                  <li>
                    <strong>Access Controls:</strong> Health records and screening inputs are tied directly to your credentials and accessible only to you.
                  </li>
                  <li>
                    <strong>No Data Selling:</strong> We do not sell, rent, or lease your family&apos;s personal details, images, or health logs to advertisers or third-party marketing companies.
                  </li>
                </ul>
              </div>

              {/* User Rights & Controls */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-brand-navy">4. Your Control and Data Deletion</h2>
                <p>
                  We believe you own your child&apos;s records. You hold complete control over your account data:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Immediate Deletion:</strong> You can choose to delete your child&apos;s profile or your entire parent account at any time directly through the app settings, which removes the records from our active servers.
                  </li>
                  <li>
                    <strong>Review:</strong> You can inspect all health check logs and history directly in your app dashboard.
                  </li>
                </ul>
              </div>

              {/* Contact Callout Box */}
              <div className="rounded-3xl border border-brand-navy/5 bg-brand-gray/30 p-6 text-sm text-brand-navy/90 space-y-3">
                <h4 className="font-heading font-bold text-brand-navy">Questions & inquiries</h4>
                <p className="leading-relaxed text-brand-slate">
                  If you have any questions about this Privacy Policy, your data rights, or how we protect your personal information, please feel free to reach out to us:
                </p>
                <div className="flex flex-col gap-2 pt-2 text-xs font-semibold sm:flex-row sm:gap-6">
                  <a href="mailto:info@littleangelmedical.com" className="text-brand-sky hover:underline">
                    info@littleangelmedical.com
                  </a>
                  <span>
                    1155 Rue Metcalfe, Suite 1588, Montréal, QC H3B 2V6, Canada
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
