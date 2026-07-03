import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/content";

interface LogoProps {
  variant?: "nav" | "footer";
  className?: string;
}

export default function Logo({ variant = "nav", className = "" }: LogoProps) {
  const isNav = variant === "nav";

  return (
    <Link
      href="/"
      className={`group inline-flex transition-opacity hover:opacity-80 ${className}`}
    >
      <Image
        src="/logo-nav.png"
        alt={`${siteConfig.shortName} logo`}
        width={isNav ? 200 : 240}
        height={isNav ? 76 : 92}
        className={
          isNav
            ? "h-10 w-auto lg:h-11"
            : "h-12 w-auto"
        }
        priority={isNav}
      />
    </Link>
  );
}
