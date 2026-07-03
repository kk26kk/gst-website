import HeroSection from "@/components/HeroSection";
import SectionHeader from "@/components/SectionHeader";
import FocusCard from "@/components/FocusCard";
import ProgramCard from "@/components/ProgramCard";
import ImpactMetric from "@/components/ImpactMetric";
import CTASection from "@/components/CTASection";
import ContactForm from "@/components/ContactForm";
import {
  heroContent,
  missionContent,
  focusAreas,
  programsPreview,
  whyGstContent,
  impactMetrics,
  impactDisclaimer,
  donateSectionContent,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <HeroSection
        headline={heroContent.headline}
        subtitle={heroContent.subtitle}
        primaryCta={heroContent.primaryCta}
        secondaryCta={heroContent.secondaryCta}
      />

      {/* Mission */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeader title={missionContent.title} align="center" />
            <p className="mt-6 text-lg leading-relaxed text-muted">
              {missionContent.text}
            </p>
          </div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="bg-gray-light py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="Our Focus Areas"
            subtitle="We support innovation where technology and sustainability meet."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((area) => (
              <FocusCard
                key={area.title}
                title={area.title}
                description={area.description}
                icon={area.icon}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="Our Programs"
            subtitle="Practical support for innovators at every stage."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {programsPreview.map((program) => (
              <ProgramCard
                key={program.title}
                title={program.title}
                description={program.description}
                href={program.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why GST Matters */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader title={whyGstContent.title} align="left" />
              <div className="mt-6 space-y-4">
                {whyGstContent.paragraphs.map((paragraph, i) => (
                  <p key={i} className="text-base leading-relaxed text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl bg-gray-light p-10 lg:p-12">
                <div className="space-y-6">
                  {[
                    "Lack of early funding",
                    "Limited mentorship",
                    "Low visibility",
                    "Missing partner access",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy/10">
                        <svg className="h-5 w-5 text-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <p className="text-base font-medium text-charcoal">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 border-t border-gray-border pt-6">
                  <p className="text-sm font-medium text-green">
                    GST helps bridge these gaps for early-stage innovators.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="bg-gray-light py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="Our Impact Goals"
            subtitle="We are building toward meaningful, measurable outcomes."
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
          <p className="mt-10 text-center text-sm italic text-muted">
            {impactDisclaimer}
          </p>
        </div>
      </section>

      {/* Donate CTA */}
      <CTASection
        title={donateSectionContent.title}
        text={donateSectionContent.text}
        buttonLabel={donateSectionContent.buttonLabel}
        buttonHref={donateSectionContent.buttonHref}
      />

      {/* Contact */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                title="Contact Us"
                subtitle="Have a question or want to get involved? We would love to hear from you."
                align="left"
              />
              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green/10">
                    <svg className="h-5 w-5 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  </div>
                  <a
                    href="mailto:contact@globalsustainabletech.org"
                    className="text-sm text-muted transition-colors hover:text-green"
                  >
                    contact@globalsustainabletech.org
                  </a>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-gray-border bg-white p-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
