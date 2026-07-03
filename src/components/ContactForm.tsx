"use client";

import { useState, FormEvent } from "react";

interface ContactFormProps {
  showOrganization?: boolean;
  submitLabel?: string;
}

export default function ContactForm({
  showOrganization = true,
  submitLabel = "Send Message",
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Placeholder — no backend yet
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-green/30 bg-green/5 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green/10">
          <svg className="h-6 w-6 text-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-navy">Thank you for reaching out</h3>
        <p className="mt-2 text-sm text-muted">
          We have received your message and will get back to you soon.
        </p>
      </div>
    );
  }

  const inputClass =
    "w-full rounded-lg border border-gray-border bg-white px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 transition-colors focus:border-green focus:outline-none focus:ring-2 focus:ring-green/20";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
          Name
        </label>
        <input type="text" id="name" name="name" required className={inputClass} placeholder="Your name" />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
          Email
        </label>
        <input type="email" id="email" name="email" required className={inputClass} placeholder="you@example.com" />
      </div>

      {showOrganization && (
        <div>
          <label htmlFor="organization" className="mb-1.5 block text-sm font-medium text-charcoal">
            Organization
          </label>
          <input type="text" id="organization" name="organization" className={inputClass} placeholder="Your organization (optional)" />
        </div>
      )}

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-charcoal">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className={inputClass}
          placeholder="How can we help?"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-green px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-green-dark sm:w-auto"
      >
        {submitLabel}
      </button>
    </form>
  );
}
