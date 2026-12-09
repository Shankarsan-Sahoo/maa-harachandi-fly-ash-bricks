"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { gallery } from "@/config/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const layout = [
  "col-span-2 row-span-2", "", "", "", "", "col-span-2 md:col-span-4", "", "",
];

/** Tiles 1 and 6 span more than one column, so they need their own sizes or the browser fetches a thumbnail. */
const sizes = [
  "(min-width: 768px) 50vw, 100vw",
  "(min-width: 768px) 25vw, 50vw",
  "(min-width: 768px) 25vw, 50vw",
  "(min-width: 768px) 25vw, 50vw",
  "(min-width: 768px) 25vw, 50vw",
  "(min-width: 1360px) 1290px, 100vw",
  "(min-width: 768px) 25vw, 50vw",
  "(min-width: 768px) 25vw, 50vw",
];

export function Gallery() {
  const [i, setI] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => { setI(null); opener.current?.focus(); }, []);
  const step = useCallback((d: number) => setI((v) => (v === null ? v : (v + d + gallery.length) % gallery.length)), []);

  useEffect(() => {
    if (i === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [i, close, step]);

  return (
    <section id="gallery" className="bg-warm py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading eyebrow="Gallery" title="Inside the brick business." />
        <Reveal className="mt-14">
          <ul className="grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] md:grid-cols-4">
            {gallery.map((g, n) => (
              <li key={g.src + n} className={`${layout[n]} group relative overflow-hidden bg-navy`}>
                <button
                  type="button"
                  onClick={(e) => { opener.current = e.currentTarget; setI(n); }}
                  className="focus-ring absolute inset-0 h-full w-full text-left"
                  aria-label={`Open image: ${g.label}`}
                >
                  <Image src={g.src} alt={g.alt} fill sizes={sizes[n] ?? "(min-width: 768px) 25vw, 50vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 to-transparent p-3 pt-8 text-xs font-semibold uppercase tracking-[0.15em] text-white opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">{g.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <AnimatePresence>
        {i !== null && (
          <motion.div
            role="dialog" aria-modal="true" aria-label="Image viewer"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] grid place-items-center bg-charcoal/95 p-4"
            onClick={close}
          >
            <button type="button" onClick={close} aria-label="Close" autoFocus className="focus-ring absolute right-3 top-3 grid size-12 place-items-center text-white"><X /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous image" className="focus-ring absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-white/10 text-white sm:left-6"><ChevronLeft /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next image" className="focus-ring absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center bg-white/10 text-white sm:right-6"><ChevronRight /></button>
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative h-[78vh] w-full max-w-5xl"
                onClick={(e) => e.stopPropagation()}
              >
                <Image src={gallery[i].src} alt={gallery[i].alt} fill sizes="100vw" className="object-contain" />
                <figcaption className="absolute -bottom-8 inset-x-0 text-center text-sm text-white/80">{gallery[i].label} · {i + 1} / {gallery.length}</figcaption>
              </motion.figure>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
