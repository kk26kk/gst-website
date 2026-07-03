import type { Metadata } from "next";
import SectionHeader from "@/components/SectionHeader";
import CTASection from "@/components/CTASection";
import { aboutContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green">
              About GST
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              Building a Bridge Between Ideas and Impact
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Global Sustainable Tech exists to help early-stage innovators in climate,
              agriculture, water, and sustainability turn promising ideas into real-world
              solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <SectionHeader title={aboutContent.whoWeAre.title} align="left" />
            <p className="mt-6 text-base leading-relaxed text-muted">
              {aboutContent.whoWeAre.text}
            </p>
          </div>
        </div>
      </section>

      {/* What We Believe */}
      <section className="bg-gray-light py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader title={aboutContent.whatWeBelieve.title} />
          <ul className="mx-auto mt-12 max-w-3xl space-y-4">
            {aboutContent.whatWeBelieve.items.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-4 rounded-xl border border-gray-border bg-white p-6"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green/10">
                  <svg className="h-3.5 w-3.5 text-green" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-base leading-relaxed text-charcoal">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SectionHeader title={aboutContent.vision.title} />
            <p className="mt-6 text-base leading-relaxed text-muted">
              {aboutContent.vision.text}
            </p>
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader title={aboutContent.culture.title} />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {aboutContent.culture.items.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-border p-8 transition-shadow hover:shadow-md"
              >
                <h3 className="mb-3 text-lg font-semibold text-navy">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Join Us in Building Sustainable Impact"
        text="Whether you are a founder, researcher, partner, or supporter — there is a place for you in the GST community."
        buttonLabel="Get in Touch"
        buttonHref="/contact"
        variant="navy"
      />
    </>
  );
}
