import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use | Little Angel Medical",
  description:
    "Read the Little Angel Medical Terms of Use. Understand the legal agreement, user responsibilities, intellectual property policies, and medical disclaimers for the LAM Child Health App.",
};

const termsSchema = {
  "@context": "https://schema.org",
  "@type": "TermsOfService",
  "name": "Terms of Use - Little Angel Medical",
  "description": "Understand the legal agreement, parent responsibilities, and medical disclaimers for using the LAM app.",
  "url": "https://littleangelmedical.com/terms",
  "publishingPrinciples": "https://littleangelmedical.com/terms",
  "publisher": {
    "@type": "Organization",
    "name": "Little Angel Medical",
    "url": "https://littleangelmedical.com"
  }
};

export default function TermsPage() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsSchema) }}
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
              Terms of Use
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
                  Welcome to <strong>Little Angel Medical (LAM)</strong>. By downloading, installing, accessing, or using the LAM Child Health App, LIA virtual assistant, or our website (collectively, the &quot;Software&quot; or &quot;Services&quot;), you acknowledge that you have read, understand, and agree to be bound by these Terms of Use and our accompanying <Link href="/privacy" className="text-brand-sky hover:underline font-semibold">Privacy Policy</Link>.
                </p>
                <p className="mt-4">
                  If you do not agree to these terms, you are not authorized to use the Software and must exit the application and delete it from your device immediately.
                </p>
              </div>

              {/* Crucial Medical Disclaimer */}
              <div className="space-y-4 border-l-4 border-amber-500 bg-amber-500/5 p-5 rounded-r-3xl">
                <h2 className="font-heading text-lg font-bold text-brand-navy">1. IMPORTANT MEDICAL DISCLAIMER</h2>
                <div className="space-y-3 text-sm leading-relaxed text-brand-slate">
                  <p>
                    <strong>The Software is NOT a medical device.</strong> It has not been licensed, cleared, approved, or classified by Health Canada, the U.S. Food and Drug Administration (FDA), or any other regulatory authority as a clinical diagnostic instrument.
                  </p>
                  <p>
                    The assessments, scans, and trackers (including Flat Head Check, Cough Check, and LIA virtual assistant recommendations) are intended solely for <strong>informational, tracking, and educational purposes</strong>. They are designed to assist you in monitoring developmental trends at home.
                  </p>
                  <p>
                    <strong>The Services do not provide medical diagnoses or professional clinical judgment.</strong> They are not a substitute for consulting a qualified pediatrician or healthcare professional. Always consult your doctor regarding your child&apos;s symptoms, medical questions, or development.
                  </p>
                  <p className="text-brand-navy font-bold">
                    IF YOU BELIEVE YOUR CHILD IS EXPERIENCING A MEDICAL EMERGENCY, CALL 911 OR GO TO THE NEAREST EMERGENCY ROOM IMMEDIATELY.
                  </p>
                </div>
              </div>

              {/* User Eligibility & Guardian Consent */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-brand-navy">2. User Eligibility &amp; Guardian Consent</h2>
                <p>
                  To create an account and use the Services:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>You must be at least 18 years of age.</li>
                  <li>
                    You agree that you will only upload images, recordings, or health details of children for whom you are the <strong>parent or legal guardian</strong>.
                  </li>
                  <li>
                    You are strictly prohibited from using the Software in any manner that could compromise the safety, privacy, or identification of any child by unauthorized third parties.
                  </li>
                </ul>
              </div>

              {/* Acceptable Use and Restrictions */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-brand-navy">3. Acceptable Use &amp; Restrictions</h2>
                <p>
                  You agree that you will not:
                </p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Use the Software for any commercial medical practice or clinical setting without our written consent.</li>
                  <li>Attempt to reverse-engineer, decompile, or copy any software algorithms, visual interfaces, or code belonging to Little Angel Medical.</li>
                  <li>Submit false, misleading, or abusive information to the LIA virtual chat assistant.</li>
                  <li>Upload media containing inappropriate, non-infant-related, or harmful content.</li>
                </ul>
              </div>

              {/* Intellectual Property */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-brand-navy">4. Intellectual Property</h2>
                <p>
                  All rights, titles, and interests in the Software, clinical algorithms, computer vision designs, patents, trademarks, logos, and written copy are the exclusive property of <strong>Little Angel Medical Inc.</strong> You are granted a limited, personal, non-transferable, revocable license to use the Software on your personal device for personal, non-commercial purposes.
                </p>
              </div>

              {/* Limitation of Liability */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-brand-navy">5. Limitation of Liability</h2>
                <p>
                  To the maximum extent permitted by applicable law, Little Angel Medical Inc., its officers, advisory board, and developers shall not be liable for any direct, indirect, incidental, special, consequential, or exemplary damages arising out of your use or inability to use the Software. This includes, without limitation, reliance on any app-generated recommendations, health scans, or trackers. The app is provided on an &quot;as is&quot; and &quot;as available&quot; basis.
                </p>
              </div>

              {/* Governing Law */}
              <div className="space-y-4">
                <h2 className="font-heading text-xl font-bold text-brand-navy">6. Governing Law</h2>
                <p>
                  These Terms of Use are governed by and construed in accordance with the laws of the <strong>Province of Québec, Canada</strong> and the federal laws of Canada applicable therein, without regard to conflicts of law principles. Any dispute arising out of these terms shall be resolved exclusively in the courts located in Montréal, QC, Canada.
                </p>
              </div>

              {/* Contact Callout Box */}
              <div className="rounded-3xl border border-brand-navy/5 bg-brand-gray/30 p-6 text-sm text-brand-navy/90 space-y-3">
                <h4 className="font-heading font-bold text-brand-navy">Questions about these terms?</h4>
                <p className="leading-relaxed text-brand-slate">
                  If you require clarification on these Terms of Use, user policies, or disclaimers, please contact us:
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
