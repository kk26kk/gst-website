import Link from "next/link";
import Logo from "@/components/Logo";
import { navLinks } from "@/lib/content";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-border/60 bg-ivory">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-8">
        <Logo variant="nav" />

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-charcoal transition-colors hover:bg-gray-light hover:text-navy"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/donate"
          className="hidden rounded-lg bg-green px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-green-dark lg:inline-block"
        >
          Donate
        </Link>

        {/* Mobile navigation */}
        <details className="relative lg:hidden">
          <summary className="cursor-pointer list-none rounded-lg p-2 text-navy [&::-webkit-details-marker]:hidden">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </summary>
          <div className="absolute right-0 mt-2 w-56 rounded-xl border border-gray-border bg-ivory py-2 shadow-lg">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-gray-light hover:text-navy"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 border-t border-gray-border px-4 pt-2">
              <Link
                href="/donate"
                className="block rounded-lg bg-green px-4 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-green-dark"
              >
                Donate
              </Link>
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
}
