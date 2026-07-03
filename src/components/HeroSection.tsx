import Link from "next/link";

interface HeroSectionProps {
  headline: string;
  subtitle: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
}

export default function HeroSection({
  headline,
  subtitle,
  primaryCta,
  secondaryCta,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-ivory">
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-green/5" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-navy/5" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <p className="animate-fade-up mb-6 text-sm font-semibold uppercase tracking-widest text-green">
            Global Sustainable Tech
          </p>
          <h1 className="animate-fade-up animate-delay-100 text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl">
            {headline}
          </h1>
          <p className="animate-fade-up animate-delay-200 mt-6 max-w-2xl text-lg leading-relaxed text-muted lg:text-xl">
            {subtitle}
          </p>
          <div className="animate-fade-up animate-delay-300 mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href={primaryCta.href}
              className="inline-flex items-center justify-center rounded-lg bg-green px-8 py-3.5 text-base font-semibold text-white transition-colors hover:bg-green-dark"
            >
              {primaryCta.label}
            </Link>
            <Link
              href={secondaryCta.href}
              className="inline-flex items-center justify-center rounded-lg border-2 border-navy px-8 py-3.5 text-base font-semibold text-navy transition-colors hover:bg-navy hover:text-white"
            >
              {secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
