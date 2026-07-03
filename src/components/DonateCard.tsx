"use client";

interface DonateCardProps {
  amount?: number;
  label: string;
  featured?: boolean;
}

export default function DonateCard({ amount, label, featured = false }: DonateCardProps) {
  function handleClick() {
    // Placeholder — payment integration coming soon
    alert("Online donation functionality will be connected soon. Thank you for your interest in supporting GST!");
  }

  return (
    <button
      onClick={handleClick}
      className={`w-full rounded-2xl border p-8 text-center transition-all duration-300 hover:shadow-md ${
        featured
          ? "border-green bg-green text-white hover:bg-green-dark"
          : "border-gray-border bg-white hover:border-green/30"
      }`}
    >
      {amount && (
        <p className={`text-3xl font-bold ${featured ? "text-white" : "text-navy"}`}>
          ${amount}
        </p>
      )}
      {!amount && (
        <div className={`mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full ${featured ? "bg-white/20" : "bg-green/10"}`}>
          <svg className={`h-6 w-6 ${featured ? "text-white" : "text-green"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
      )}
      <p className={`mt-2 text-sm font-semibold ${featured ? "text-white" : "text-charcoal"}`}>
        {label}
      </p>
    </button>
  );
}
