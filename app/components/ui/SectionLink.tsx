"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/**
 * A link to a section of the current page. It scrolls straight to the section
 * instead of going through the router, so it also works when the hash is
 * already in the URL (the browser ignores a second click on the same hash).
 */
export function SectionLink({ href, onClick, ...rest }: Props) {
  const pathname = usePathname();
  const hash = href.includes("#") ? href.split("#")[1] : "";
  const samePage = hash !== "" && (href.startsWith("#") || (href.startsWith("/#") && pathname === "/"));

  return (
    <Link
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (!samePage || e.defaultPrevented) return;
        const target = document.getElementById(hash);
        if (!target) return;
        e.preventDefault();
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }}
      {...rest}
    />
  );
}
