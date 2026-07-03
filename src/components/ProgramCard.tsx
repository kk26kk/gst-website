import Link from "next/link";

interface ProgramCardProps {
  title: string;
  description: string;
  href?: string;
}

export default function ProgramCard({ title, description, href }: ProgramCardProps) {
  const content = (
    <>
      <h3 className="mb-3 text-lg font-semibold text-navy">{title}</h3>
      <p className="mb-4 text-sm leading-relaxed text-muted">{description}</p>
      {href && (
        <span className="inline-flex items-center text-sm font-medium text-green transition-colors group-hover:text-green-dark">
          Learn more
          <svg className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group flex flex-col rounded-2xl border border-gray-border bg-white p-8 transition-all duration-300 hover:border-green/30 hover:shadow-md"
      >
        {content}
      </Link>
    );
  }

  return (
    <div className="flex flex-col rounded-2xl border border-gray-border bg-white p-8">
      {content}
    </div>
  );
}
