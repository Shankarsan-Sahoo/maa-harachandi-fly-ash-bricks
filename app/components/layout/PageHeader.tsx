export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="bg-navy pb-16 pt-36 text-white sm:pb-20 sm:pt-44">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-orange">
          <span className="h-px w-10 bg-orange" aria-hidden />{eyebrow}
        </p>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg text-white/75">{intro}</p>}
      </div>
      <div className="mx-auto mt-12 h-1 max-w-[1320px] px-5 sm:px-8"><div className="h-1 w-24 bg-orange" /></div>
    </header>
  );
}
