import type { Metadata } from "next";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import { caseStudies, workDelivered, ownPlatformsLine } from "@/content/security";

const PAGE_TITLE = "Work we've done | Arsi Technology Group";
const PAGE_DESCRIPTION =
  "Case studies and work delivered by Arsi Technology Group: Microsoft 365 and device security for a Minnesota licensed care provider, same-day phishing containment, HIPAA Security Risk Analysis, Business Associate Agreements, and websites for local businesses.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/track-record" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/track-record",
    siteName: "Arsi Technology Group",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function TrackRecordPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary bg-grid-pattern overflow-hidden pt-[70px]">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary opacity-95" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute bottom-10 left-10 w-56 h-56 bg-highlight/10 rounded-full blur-3xl animate-float" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <AnimatedSection animation="fade-up">
            <span className="inline-block bg-highlight/20 text-highlight text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Track record
            </span>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={100}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Work we&apos;ve done
            </h1>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={200}>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Case studies from the work we do day to day for Minnesota
              businesses and care providers.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-20 lg:py-24 bg-off-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">
              Case studies
            </h2>
            <p className="text-text-light text-lg max-w-3xl">
              Anonymous by default. Details that would identify a client are
              kept out.
            </p>
          </AnimatedSection>

          <div className="space-y-6">
            {caseStudies.map((study, i) => (
              <AnimatedSection
                key={study.title}
                animation="fade-up"
                delay={i * 80}
              >
                <article className="bg-white rounded-3xl p-8 md:p-10 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl md:text-2xl font-bold text-primary mb-4 leading-snug">
                    {study.title}
                  </h3>
                  <p className="text-text-light leading-relaxed">
                    {study.body}
                  </p>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Work delivered */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">
              Work delivered
            </h2>
            <p className="text-text-light text-lg">
              A representative list of what we&apos;ve built and run.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {workDelivered.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircleIcon className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-text-dark leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="mt-10 text-primary font-semibold text-lg md:text-xl italic">
              {ownPlatformsLine}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="See where you stand today"
        subtext="Take the free 3-minute readiness check. We'll reply within one business day."
        buttonText="Start the Readiness Check"
        buttonLink="/readiness-check"
      />
    </>
  );
}
