import AmbientGlow from "@/components/motion/AmbientGlow";

export default function PageHero({ eyebrow, title, summary, children }) {
  return (
    <header className="relative overflow-hidden border-b border-[#D5E0F5] bg-[#EDF2FF]">
      <AmbientGlow />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,61,218,0.16),transparent_42%),linear-gradient(180deg,rgba(255,255,255,0.35),transparent_55%)]" />
      <img
        src="/brand/logo-symbol-blue.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-10 w-[300px] md:w-[460px] opacity-[0.10]"
      />
      <div className="relative max-w-6xl mx-auto px-6 md:px-10 pt-16 pb-16 md:pb-20">
        {eyebrow ? (
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#003DDA] font-semibold mb-4">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="font-display text-4xl md:text-6xl font-medium tracking-tight text-[#001957] leading-[1.05] mb-6 max-w-4xl">
          {title}
        </h1>
        {summary ? (
          <p className="text-[#47556E] text-base md:text-lg leading-relaxed max-w-3xl">
            {summary}
          </p>
        ) : null}
        {children}
      </div>
    </header>
  );
}
