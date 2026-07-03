import Link from "next/link";

interface CTASectionProps {
  title: string;
  text: string;
  buttonLabel: string;
  buttonHref: string;
  variant?: "green" | "navy";
}

export default function CTASection({
  title,
  text,
  buttonLabel,
  buttonHref,
  variant = "green",
}: CTASectionProps) {
  const bgClass = variant === "green" ? "bg-navy" : "bg-green";
  const btnClass =
    variant === "green"
      ? "bg-green text-white hover:bg-green-dark"
      : "bg-white text-navy hover:bg-gray-light";

  return (
    <section className={`${bgClass} py-20 lg:py-24`}>
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-white/80">{text}</p>
        <Link
          href={buttonHref}
          className={`mt-8 inline-flex items-center justify-center rounded-lg px-8 py-3.5 text-base font-semibold transition-colors ${btnClass}`}
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
