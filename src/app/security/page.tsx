import type { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
  LockClosedIcon,
  CheckCircleIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";
import AnimatedSection from "@/components/AnimatedSection";
import CTASection from "@/components/CTASection";
import {
  securityOffers,
  softwareLicensingNote,
  process as securityProcess,
  responseTimes,
  noFixNoFee,
  securityFaq,
} from "@/content/security";

const PAGE_TITLE =
  "Security & IT for Minnesota small businesses | Arsi Technology Group";
const PAGE_DESCRIPTION =
  "Security Readiness Check, managed IT and security, and incident response for Minnesota businesses with 1–25 staff. We check your computers, email and backups, fix what's weak, and keep it that way.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/security" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/security",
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

const STEP_ICONS = {
  Check: ShieldCheckIcon,
  Fix: WrenchScrewdriverIcon,
  Protect: LockClosedIcon,
} as const;

export default function SecurityPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Security & IT for Minnesota small businesses",
    description: PAGE_DESCRIPTION,
    provider: {
      "@type": "Organization",
      name: "Arsi Technology Group LLC",
    },
    areaServed: "Minnesota",
    serviceType: "Managed IT and Security",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: securityFaq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative bg-primary bg-grid-pattern overflow-hidden pt-[70px]">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary opacity-95" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-highlight/10 rounded-full blur-3xl animate-float" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center">
          <AnimatedSection animation="fade-up">
            <span className="inline-block bg-highlight/20 text-highlight text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
              Security &amp; IT
            </span>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={100}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Security &amp; IT for businesses too small to have an IT team
            </h1>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={200}>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              We check your computers, email and backups, fix what&apos;s weak,
              and keep it that way. For Minnesota businesses with 1–25 staff.
            </p>
          </AnimatedSection>
          <AnimatedSection animation="scale" delay={300}>
            <Link
              href="/readiness-check"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-lg hover:shadow-accent/30 btn-glow hover:scale-105"
            >
              Book a Security Readiness Check
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-24 bg-off-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="text-center mb-12">
            <span className="inline-block bg-highlight/20 text-highlight text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
              How we work
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Check → Fix → Protect
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {securityProcess.map((s, i) => {
              const Icon = STEP_ICONS[s.step];
              return (
                <AnimatedSection
                  key={s.step}
                  animation="fade-up"
                  delay={i * 100}
                >
                  <div className="h-full bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center mb-5">
                      <Icon
                        className="w-6 h-6 text-accent"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="text-sm font-semibold uppercase tracking-widest text-text-muted mb-2">
                      Step {i + 1}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-primary mb-3">
                      {s.step}
                    </h3>
                    <p className="text-text-light leading-relaxed">{s.body}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Offers */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">
              What we offer
            </h2>
            <p className="text-lg text-text-light max-w-3xl">
              Flat-fee work and monthly plans built for small Minnesota teams.
            </p>
          </AnimatedSection>

          <div className="space-y-6">
            {securityOffers.map((offer, i) => (
              <AnimatedSection
                key={offer.name}
                animation="fade-up"
                delay={i * 60}
              >
                <article className="bg-off-white rounded-3xl p-8 md:p-10 border border-gray-200 shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-primary leading-snug">
                      {offer.name}
                    </h3>
                    <div className="inline-flex items-center bg-light-accent text-primary text-sm font-semibold px-4 py-2 rounded-lg flex-shrink-0">
                      {offer.price}
                    </div>
                  </div>
                  <p className="text-text-light leading-relaxed">{offer.body}</p>
                  {offer.note && (
                    <p className="text-text-muted text-sm italic mt-3">
                      {offer.note}
                    </p>
                  )}
                </article>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection animation="fade-up" delay={100}>
            <p className="text-sm text-text-muted italic mt-8">
              {softwareLicensingNote}
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Response times */}
      <section className="py-20 lg:py-24 bg-off-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="mb-10">
            <div className="flex items-center gap-3 mb-3">
              <ClockIcon className="w-7 h-7 text-accent" aria-hidden="true" />
              <h2 className="text-3xl md:text-4xl font-bold text-primary">
                Response times
              </h2>
            </div>
            <p className="text-lg text-text-light">
              What we commit to when you need us.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <dl className="divide-y divide-gray-200">
                {responseTimes.map((r) => (
                  <div
                    key={r.category}
                    className="flex flex-col md:flex-row md:items-start gap-2 md:gap-6 px-6 py-5"
                  >
                    <dt className="md:w-56 font-semibold text-primary">
                      {r.category}
                    </dt>
                    <dd className="text-text-light leading-relaxed flex-1">
                      {r.body}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* No fix, no fee */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">
              No fix, no fee
            </h2>
            <p className="text-lg text-text-light">
              The written terms for every Tech Rescue job.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <ul className="space-y-4">
              {noFixNoFee.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircleIcon
                    className="w-6 h-6 text-accent flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span className="text-text-dark leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-24 bg-off-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-3">
              Questions we get
            </h2>
            <p className="text-text-light text-lg">Straight answers.</p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <div className="space-y-3">
              {securityFaq.map((f) => (
                <details
                  key={f.q}
                  className="group bg-white border border-gray-200 rounded-xl open:border-highlight/50 open:shadow-sm transition-all"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-semibold text-primary">
                    <span>{f.q}</span>
                    <span
                      aria-hidden="true"
                      className="flex-shrink-0 w-6 h-6 rounded-full bg-highlight/20 text-highlight flex items-center justify-center transition-transform group-open:rotate-45 text-lg leading-none"
                    >
                      +
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-text-light leading-relaxed">
                    {f.a}
                  </div>
                </details>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        headline="Book a Security Readiness Check"
        subtext="About one week, a written report, and a priced fix plan. Credited to your first month if you start a plan within 30 days."
        buttonText="Start the Readiness Check"
        buttonLink="/readiness-check"
      />
    </>
  );
}
