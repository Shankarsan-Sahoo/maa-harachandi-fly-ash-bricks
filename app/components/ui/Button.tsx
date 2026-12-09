import { SectionLink } from "@/components/ui/SectionLink";
import { cn } from "@/lib/utils/cn";

const base =
  "focus-ring inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 active:scale-[0.98]";
const variants = {
  primary: "bg-orange text-white hover:bg-[#d95a14]",
  dark: "bg-navy text-white hover:bg-charcoal",
  outline: "border border-white/60 text-white hover:bg-white hover:text-navy",
  outlineDark: "border border-navy/30 text-navy hover:bg-navy hover:text-white",
} as const;

export function ButtonLink({
  href, variant = "primary", className, children, ...rest
}: { href: string; variant?: keyof typeof variants; className?: string; children: React.ReactNode } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">) {
  const cls = cn(base, variants[variant], className);
  const external = /^(https?:|tel:|mailto:)/.test(href);
  return external ? (
    <a href={href} className={cls} {...rest}>{children}</a>
  ) : (
    <SectionLink href={href} className={cls} {...rest}>{children}</SectionLink>
  );
}

export const buttonClass = (variant: keyof typeof variants = "primary", className?: string) =>
  cn(base, variants[variant], className);
