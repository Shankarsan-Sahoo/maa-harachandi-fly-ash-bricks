import { cn } from "@/lib/utils/cn";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow, title, intro, light = false, className,
}: { eyebrow: string; title: string; intro?: string; light?: boolean; className?: string }) {
  return (
    <Reveal className={cn("max-w-3xl", className)}>
      <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-orange">
        <span className="h-px w-10 bg-orange" aria-hidden />
        {eyebrow}
      </p>
      <h2 className={cn("text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl", light ? "text-white" : "text-navy")}>
        {title}
      </h2>
      {intro && (
        <p className={cn("mt-6 max-w-2xl text-lg leading-relaxed", light ? "text-white/75" : "text-concrete")}>{intro}</p>
      )}
    </Reveal>
  );
}
