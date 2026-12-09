"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Phone } from "lucide-react";
import { site, telHref, whatsappHref } from "@/config/site";

function WhatsAppGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden {...props}>
      <path d="M16.04 3C9.4 3 4.02 8.37 4.02 15c0 2.12.55 4.18 1.6 6L4 29l8.2-1.6A12 12 0 0 0 16.04 27C22.67 27 28.05 21.63 28.05 15S22.67 3 16.04 3Zm0 21.9c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-4.87.95.99-4.74-.24-.39A9.87 9.87 0 0 1 6.1 15c0-5.46 4.46-9.9 9.94-9.9 5.47 0 9.93 4.44 9.93 9.9 0 5.46-4.46 9.9-9.93 9.9Zm5.45-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.48 1.7.62.71.23 1.36.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

/** WhatsApp (and call) shortcuts plus a back-to-top button, stacked so they never overlap. */
export function FloatingContact() {
  const reduce = useReducedMotion();
  const [showTop, setShowTop] = useState(false);
  const wa = whatsappHref();
  const tel = telHref();

  useEffect(() => {
    const on = () => setShowTop(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const toTop = () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <div className="pointer-events-none fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:right-6 pb-[env(safe-area-inset-bottom)]">
      <AnimatePresence>
        {showTop && (
          <motion.button
            key="top"
            type="button"
            onClick={toTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            className="focus-ring pointer-events-auto grid size-12 place-items-center border border-white/20 bg-navy text-white shadow-lg"
          >
            <ArrowUp className="size-5" aria-hidden />
          </motion.button>
        )}
      </AnimatePresence>

      {tel && (
        <motion.a
          href={tel}
          aria-label={`Call ${site.shortName}`}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.4 }}
          whileTap={{ scale: 0.92 }}
          className="focus-ring pointer-events-auto grid size-12 place-items-center bg-orange text-white shadow-lg lg:hidden"
        >
          <Phone className="size-5" aria-hidden />
        </motion.a>
      )}

      {wa && (
        <motion.a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${site.shortName} on WhatsApp`}
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1, type: "spring", stiffness: 260, damping: 16 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="focus-ring pointer-events-auto relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.8)]"
        >
          {!reduce && (
            <>
              <span className="wa-ring absolute inset-0 rounded-full bg-[#25D366]" aria-hidden />
              <span className="wa-ring wa-ring-2 absolute inset-0 rounded-full bg-[#25D366]" aria-hidden />
            </>
          )}
          <motion.span
            className="relative"
            animate={reduce ? undefined : { rotate: [0, -12, 12, -8, 8, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 3.5, ease: "easeInOut" }}
          >
            <WhatsAppGlyph className="size-8" />
          </motion.span>
        </motion.a>
      )}
    </div>
  );
}
