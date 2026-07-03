import type { Metadata } from "next";
import CTASection from "@/components/CTASection";
import { programsDetail } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programs",
};

export default function ProgramsPage() {
  return (
    <>
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green">
              Programs
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              Support for Every Stage of Innovation
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              GST offers structured programs designed to help sustainability innovators
              move from early ideas to real-world impact — with mentorship, connections,
              and practical guidance.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-20 lg:pb-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-16">
            {programsDetail.map((program, index) => (
              <div
                key={program.id}
                id={program.id}
                className={`scroll-mt-24 rounded-2xl border border-gray-border p-8 lg:p-12 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-light"
                }`}
              >
                <div className="grid gap-8 lg:grid-cols-2">
                  <div>
                    <p className="mb-2 text-sm font-medium text-green">{program.subtitle}</p>
                    <h2 className="text-2xl font-bold text-navy sm:text-3xl">
                      {program.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-muted">
                      {program.description}
                    </p>
                  </div>
                  <div>
                    <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy">
                      What We Offer
                    </h3>
                    <ul className="space-y-3">
                      {program.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green/10">
                            <svg className="h-3 w-3 text-green" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          </div>
                          <span className="text-sm leading-relaxed text-charcoal">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to Get Started?"
        text="Whether you are building a startup, conducting research, or looking to partner — we want to hear from you."
        buttonLabel="Contact Us"
        buttonHref="/contact"
      />
    </>
  );
}
