import Link from "next/link";

export default function ClosingCta({
  title = "Start a project",
  body = "Tell The Craft Lance about the website, application, AI or automation work you want to do. The studio is based in Hyderabad and works with clients internationally.",
}) {
  return (
    <section className="relative overflow-hidden rounded-[32px] bg-[#001957] px-7 py-10 md:px-12 md:py-14 text-white">
      <img
        src="/brand/logo-symbol-white.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -bottom-8 w-56 opacity-15"
      />
      <p className="text-[10px] tracking-[0.32em] uppercase text-[#9DB6FF] font-semibold mb-3">
        Next step
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-medium mb-4 max-w-xl">{title}</h2>
      <p className="text-white/85 leading-relaxed max-w-2xl mb-8">{body}</p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="inline-flex rounded-full bg-white text-[#001957] px-6 py-3 text-sm font-semibold hover:bg-[#003DDA] hover:text-white transition-colors"
        >
          Start a project
        </Link>
        <Link
          href="/services"
          className="inline-flex rounded-full border border-white/25 px-6 py-3 text-sm hover:border-[#9DB6FF] transition-colors"
        >
          View services
        </Link>
      </div>
    </section>
  );
}
