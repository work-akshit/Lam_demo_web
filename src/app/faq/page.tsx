import type { Metadata } from "next";
import FaqClient from "./FaqClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Little Angel Medical",
  description:
    "Find answers to common questions about the Little Angel Medical Child Health App, LIA AI pediatric triage, health checks, and data privacy policies.",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is the Little Angel Medical (LAM) App?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The LAM app is an AI-powered pediatric health monitoring tool designed to assist parents in tracking their child's development and assessing common health concerns directly from their smartphone."
      }
    },
    {
      "@type": "Question",
      "name": "Does the app replace a doctor or provide medical diagnoses?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. The LAM app is not a regulated medical device and has not been licensed, cleared, or approved by Health Canada, the FDA, or any other regulatory authority. The screenings, trackers, and insights are for educational and informational purposes only. It is not a substitute for professional clinical judgment, diagnosis, or treatment. In any emergency or serious medical situation, always seek immediate professional medical attention."
      }
    },
    {
      "@type": "Question",
      "name": "What is LIA?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "LIA is our integrated AI-powered pediatric triage assistant. Operating like a virtual triage nurse, LIA guides parents through symptom-based conversations and asks structured questions to provide personalized, data-driven recommendations, helping you decide whether to monitor symptoms at home, contact your pediatrician, or seek urgent care."
      }
    },
    {
      "@type": "Question",
      "name": "What is the Flat Head Check?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "The Flat Head Check is an AI-powered screening tool designed for babies aged 0 to 12 months. Since a baby's skull is soft and malleable during the first year, flat areas can develop quickly. Parents capture a brief video from the top of the baby's head, and our patented AI analyzes the shape in seconds to detect flat spots or abnormal development patterns (such as plagiocephaly, brachycephaly, and scaphocephaly). It provides severity measurements and suggests simple, step-by-step repositioning exercises."
      }
    },
    {
      "@type": "Question",
      "name": "How does the Cough Check work?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Cough Check uses advanced audio-based AI technology to analyze the sound of your child's cough. By recording the cough, the app assesses its characteristics to help parents understand the type of cough (e.g., dry, wet, barking) and make an informed decision on whether it requires a visit to the pediatrician."
      }
    },
    {
      "@type": "Question",
      "name": "Is my child's data secure and private?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, absolutely. We prioritize your family's data privacy and security. The app is tested and 100% secure. All health data, photos, and video assessments are encrypted, stored privately, and never sold to third-party advertisers. You are the only person who can access your child's records, and you can delete your data at any time."
      }
    }
  ]
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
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
              Support Center
            </span>
            <h1 className="font-heading mt-4 text-4xl font-bold tracking-tight text-brand-navy sm:text-5xl lg:text-6xl">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-slate">
              Have questions about the LAM Child Health App, LIA virtual assistant, or health checks? Find answers to the most common questions below.
            </p>
          </div>
        </section>

        {/* FAQ Interactive Client Component */}
        <section className="relative pb-16">
          <FaqClient />
        </section>
      </main>
    </>
  );
}
