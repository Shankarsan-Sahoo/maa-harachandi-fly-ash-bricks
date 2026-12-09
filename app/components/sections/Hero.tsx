"use client";
import Image from "next/image";
import { SectionLink } from "@/components/ui/SectionLink";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;
const line = (i: number) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease },
});

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-navy text-white lg:items-center">
      <motion.div initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.2, ease }} className="absolute inset-0 -z-20">
        <Image src="/images/yard-pallets-wide.webp" alt="Pallets of stacked bricks in the yard beside the production shed" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/80 to-navy/10 max-lg:bg-gradient-to-t max-lg:from-navy/95 max-lg:via-navy/65 max-lg:to-navy/15" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1 bg-orange" />

      <div className="mx-auto w-full max-w-[1320px] px-5 pb-28 pt-36 sm:px-8 lg:pb-20">
        <div className="max-w-3xl">
          <motion.p {...line(0)} className="mb-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-orange">
            <span className="h-px w-10 bg-orange" aria-hidden />
            Fly ash brick manufacturer · Nayagarh, Odisha
          </motion.p>
          <h1 className="text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
            <motion.span {...line(1)} className="block">Building Strong</motion.span>
            <motion.span {...line(2)} className="block">Foundations for a</motion.span>
            <motion.span {...line(3)} className="block text-orange">Stronger Tomorrow.</motion.span>
          </h1>
          <motion.p {...line(4)} className="mt-8 max-w-xl text-lg leading-relaxed text-white/80">
            Quality fly ash bricks for dependable construction. Serving builders, contractors and communities with a
            commitment to strength, consistency and reliability.
          </motion.p>
          <motion.div {...line(5)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/#products">Explore Our Bricks</ButtonLink>
            <ButtonLink href="/#contact" variant="outline">Enquire Now</ButtonLink>
          </motion.div>
        </div>
      </div>

      <SectionLink href="#about" aria-label="Scroll to the next section" className="focus-ring absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/70 sm:flex">
        Scroll
        <span className="relative block h-12 w-px overflow-hidden bg-white/25">
          <span className="scrollcue absolute inset-0 bg-orange" />
        </span>
        <ArrowDown className="sr-only" />
      </SectionLink>
    </section>
  );
}
