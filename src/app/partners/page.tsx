import type { Metadata } from "next";
import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { partnersContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Partners",
};

export default function PartnersPage() {
  return (
    <>
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green">
              Partners
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              {partnersContent.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              {partnersContent.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-base leading-relaxed text-muted">
              {partnersContent.description}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-light py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="Who We Are Looking For"
            subtitle="GST welcomes collaboration with a wide range of organizations and individuals."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnersContent.partnerTypes.map((type) => (
              <div
                key={type}
                className="flex items-center gap-3 rounded-xl border border-gray-border bg-white p-5 transition-shadow hover:shadow-md"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green/10">
                  <svg className="h-5 w-5 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <span className="text-sm font-medium text-charcoal">{type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="Why Partner With GST"
            subtitle="Together, we can help more sustainable technology ideas reach the people who need them."
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-3">
            {[
              {
                title: "Amplify Impact",
                description: "Connect your mission with early-stage innovators working on climate, agriculture, and water solutions.",
              },
              {
                title: "Access Innovation",
                description: "Gain visibility into promising sustainability technologies at their earliest stages.",
              },
              {
                title: "Build Community",
                description: "Join a growing network of people committed to practical, measurable environmental impact.",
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

          <div className="mt-12 text-center">
            <Link
              href={partnersContent.cta.href}
              className="inline-flex items-center justify-center rounded-lg bg-green px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-green-dark"
            >
              {partnersContent.cta.label}
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        title="Let's Build Something Together"
        text="Reach out to explore partnership opportunities with Global Sustainable Tech."
        buttonLabel="Contact Us"
        buttonHref="/contact"
        variant="navy"
      />
    </>
  );
}
