interface ImpactMetricProps {
  value: string;
  label: string;
  description?: string;
  isTarget?: boolean;
}

export default function ImpactMetric({
  value,
  label,
  description,
  isTarget = true,
}: ImpactMetricProps) {
  return (
    <div className="rounded-2xl border border-gray-border bg-white p-8 text-center transition-shadow hover:shadow-md">
      {isTarget && (
        <span className="mb-3 inline-block rounded-full bg-green/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-green">
          Future Target
        </span>
      )}
      <p className="text-4xl font-bold text-navy lg:text-5xl">{value}</p>
      <p className="mt-2 text-base font-semibold text-charcoal">{label}</p>
      {description && (
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
      )}
    </div>
  );
}
