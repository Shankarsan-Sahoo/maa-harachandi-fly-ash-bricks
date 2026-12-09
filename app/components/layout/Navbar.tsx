"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/config/site";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";
import { SectionLink } from "@/components/ui/SectionLink";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const onHome = pathname === "/";
  const solid = scrolled || open || !onHome;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!onHome) return;
    const ids = nav.map((n) => n.id).filter((i) => i !== "home");
    const els = ids.map((i) => document.getElementById(i)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
        if (window.scrollY < 200) setActive("home");
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    const top = () => window.scrollY < 200 && setActive("home");
    window.addEventListener("scroll", top, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", top); };
  }, [onHome, pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const isActive = (id: string) =>
    onHome ? active === id : (id === "about" && pathname === "/about") || (id === "products" && pathname === "/products") || (id === "contact" && pathname === "/contact");

  /** On the home page the logo and Home point at the page we are already on, so scroll to the top instead of doing nothing. */
  const goHome = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    e.preventDefault();
    setOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        solid ? "bg-warm/95 shadow-[0_1px_0_rgba(16,36,62,0.08)] backdrop-blur" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <Link href="/" onClick={goHome} className="focus-ring flex items-center gap-3" aria-label={`${site.name} home`}>
          <Image
            src={solid ? "/logo/logo-mark.png" : "/logo/logo-mark-light.png"}
            alt="" width={44} height={40} priority className="h-10 w-auto"
          />
          <span className="leading-none">
            <span className={cn("block font-display text-[15px] font-extrabold tracking-tight sm:text-base", solid ? "text-navy" : "text-white")}>
              MAA HARACHANDI
            </span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] text-orange">Fly Ash Bricks</span>
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <SectionLink
              key={n.id}
              href={n.href}
              onClick={n.href === "/" ? goHome : undefined}
              aria-current={isActive(n.id) ? "page" : undefined}
              className={cn(
                "focus-ring relative px-3 py-2 text-sm font-medium transition-colors",
                solid ? "text-charcoal hover:text-orange" : "text-white/85 hover:text-white",
                isActive(n.id) && (solid ? "text-navy" : "text-white"),
              )}
            >
              {n.label}
              {isActive(n.id) && (
                <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-0.5 h-0.5 bg-orange" />
              )}
            </SectionLink>
          ))}
          <SectionLink href="/#contact" className={cn(buttonClass("primary"), "ml-4 min-h-11 py-2.5")}>
            Request a Quote
          </SectionLink>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn("focus-ring -mr-2 grid h-12 w-12 place-items-center lg:hidden", solid ? "text-navy" : "text-white")}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-[72px] h-[calc(100dvh-72px)] overflow-y-auto bg-warm px-5 pb-10 pt-4 lg:hidden"
          >
            <ul className="divide-y divide-navy/10 border-y border-navy/10">
              {nav.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <Link
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={cn("flex min-h-14 items-center justify-between font-display text-2xl font-bold", isActive(n.id) ? "text-orange" : "text-navy")}
                  >
                    {n.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href="/#contact" onClick={() => setOpen(false)} className={cn(buttonClass("primary"), "mt-8 w-full")}>
              Request a Quote
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
