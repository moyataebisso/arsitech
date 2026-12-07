import type { Metadata } from "next";
import AnimatedSection from "@/components/AnimatedSection";
import ReadinessCheckForm from "@/components/ReadinessCheckForm";

const PAGE_TITLE =
  "Free 3-minute security self-check | Arsi Technology Group";
const PAGE_DESCRIPTION =
  "A short, free security self-check for Minnesota small businesses. Ten questions about your email, laptops, backups and compliance. We'll reply within one business day. This is a questionnaire, not a scan.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/readiness-check" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/readiness-check",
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

export default function ReadinessCheckPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-primary bg-grid-pattern overflow-hidden pt-[70px]">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-primary opacity-95" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 right-10 w-56 h-56 bg-accent/10 rounded-full blur-3xl animate-float-slow" />
          <div className="absolute bottom-10 left-10 w-56 h-56 bg-highlight/10 rounded-full blur-3xl animate-float" />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 text-center">
          <AnimatedSection animation="fade-up">
            <span className="inline-block bg-highlight/20 text-highlight text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              Readiness check
            </span>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={100}>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-4">
              Free 3-minute security self-check
            </h1>
          </AnimatedSection>
          <AnimatedSection animation="fade-up" delay={200}>
            <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              This is a questionnaire, not a scan. We never touch your systems
              without your signed permission.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 lg:py-20 bg-primary bg-grid-pattern relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary via-primary to-secondary opacity-95" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 md:p-10 border border-white/10">
            <ReadinessCheckForm />
          </div>

          <p className="text-gray-400 text-sm italic text-center mt-6">
            We&apos;ll reply within one business day.
          </p>
        </div>
      </section>
    </>
  );
}
