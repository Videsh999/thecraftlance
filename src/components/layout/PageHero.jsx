export default function PageHero({ eyebrow, title, summary, children }) {
  return (
    <header className="relative overflow-hidden border-b border-white/10">
      <img
        src="/brand/logo-symbol-white.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-8 w-[280px] md:w-[420px] opacity-[0.08]"
      />
      <div className="relative max-w-5xl mx-auto px-6 md:px-10 pt-32 pb-16">
        {eyebrow ? (
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#9DB6FF] font-semibold mb-4">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-white leading-[1.05] mb-6">
          {title}
        </h1>
        {summary ? (
          <p className="text-zinc-300 text-base md:text-lg leading-relaxed max-w-3xl">
            {summary}
          </p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
