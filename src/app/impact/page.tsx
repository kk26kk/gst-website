import type { Metadata } from "next";
import SectionHeader from "@/components/SectionHeader";
import ImpactMetric from "@/components/ImpactMetric";
import CTASection from "@/components/CTASection";
import { impactMetrics, impactDisclaimer } from "@/lib/content";

export const metadata: Metadata = {
  title: "Impact",
};

export default function ImpactPage() {
  return (
    <>
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green">
              Impact
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              Building Toward Meaningful Outcomes
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              GST is in its early stages. The metrics below represent our long-term
              goals and the impact we are working to create — not current achievements.
            </p>
          </div>
        </div>
      </section>

      {/* Impact Dashboard */}
      <section className="bg-gray-light py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="Impact Dashboard"
            subtitle="Our targets for the years ahead."
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {impactMetrics.map((metric) => (
              <ImpactMetric
                key={metric.label}
                value={metric.value}
                label={metric.label}
                description={metric.description}
              />
            ))}
          </div>

          <div className="mx-auto mt-12 max-w-2xl rounded-xl border border-navy/10 bg-navy/5 p-6 text-center">
            <p className="text-sm leading-relaxed text-navy">
              {impactDisclaimer}
            </p>
          </div>
        </div>
      </section>

      {/* How We Measure Impact */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="How We Plan to Measure Impact"
            subtitle="We believe in honest, transparent reporting."
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
            {[
              {
                title: "Ideas Supported",
                description: "Number of early-stage sustainability concepts we guide, mentor, or connect to resources.",
              },
              {
                title: "Partners Engaged",
                description: "Organizations, foundations, and operators actively collaborating with GST innovators.",
              },
              {
                title: "Real-World Outcomes",
                description: "Pilots launched, research translated, and environmental or social benefits created.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-border p-6 text-center"
              >
                <h3 className="mb-2 text-base font-semibold text-navy">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Help Us Reach These Goals"
        text="Your support directly enables GST to build programs, support innovators, and create the partnerships needed for real impact."
        buttonLabel="Donate"
        buttonHref="/donate"
        variant="navy"
      />
    </>
  );
}
