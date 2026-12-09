"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Wraps the logo so a click goes home, and on the home page itself scrolls back
 * to the top instead of doing nothing.
 */
export function HomeLogoLink({
  children, className, label,
}: { children: React.ReactNode; className?: string; label: string }) {
  const pathname = usePathname();
  return (
    <Link
      href="/"
      aria-label={label}
      className={className}
      onClick={(e) => {
        if (pathname !== "/") return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      {children}
    </Link>
  );
}
