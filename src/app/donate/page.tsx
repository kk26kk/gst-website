import type { Metadata } from "next";
import DonateCard from "@/components/DonateCard";
import SectionHeader from "@/components/SectionHeader";
import { donateContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Donate",
};

export default function DonatePage() {
  return (
    <>
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green">
              Donate
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-navy sm:text-5xl">
              {donateContent.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              {donateContent.subtitle}
            </p>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {donateContent.amounts.map((item, i) => (
              <DonateCard
                key={item.amount}
                amount={item.amount}
                label={item.label}
                featured={i === 1}
              />
            ))}
            <DonateCard label={donateContent.customLabel} />
          </div>

          <p className="mt-8 text-center text-sm text-muted">
            {donateContent.disclaimer}
          </p>
        </div>
      </section>

      <section className="bg-gray-light py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <SectionHeader
              title="Where Your Support Goes"
              subtitle={donateContent.impactNote}
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {[
                {
                  title: "Mentorship & Guidance",
                  description: "Connecting early-stage innovators with experienced sustainability and technology leaders.",
                },
                {
                  title: "Program Development",
                  description: "Building incubation, research support, and education programs from the ground up.",
                },
                {
                  title: "Partner Network",
                  description: "Growing a global network of foundations, universities, and operators.",
                },
                {
                  title: "Innovator Resources",
                  description: "Providing tools, visibility, and funding pathways for teams with promising ideas.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-gray-border bg-white p-6"
                >
                  <h3 className="mb-2 text-base font-semibold text-navy">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
