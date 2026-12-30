import Link from "next/link";
import { ENTITY_SUMMARY } from "@/lib/site";

const ACTIONS = [
  { href: "/services", label: "Explore services", detail: "Websites, apps, AI and marketing" },
  { href: "/about", label: "About the studio", detail: "Founder, location and approach" },
  { href: "/faq", label: "Read the FAQ", detail: "Short answers about the studio" },
  { href: "/contact", label: "Start a project", detail: "Send a project enquiry" },
];

export default function HomeIntro() {
  return (
    <section id="intro" className="relative overflow-hidden bg-[#F6F8FC] border-t border-[#D5E0F5] px-6 py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,61,218,0.12),transparent_36%)]" />
      <div className="relative max-w-6xl mx-auto">
        <p className="text-[10px] tracking-[0.35em] uppercase text-[#003DDA] font-semibold mb-4">
          The Craft Lance
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-[#001957] leading-[1.1] mb-6 max-w-4xl">
          The Craft Lance — websites, web apps, AI and automation for growing businesses
        </h1>
        <p className="text-[#47556E] text-base md:text-lg leading-relaxed max-w-3xl mb-10">
          {ENTITY_SUMMARY}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ACTIONS.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group rounded-[24px] border border-[#D5E0F5] bg-white p-5 shadow-[0_10px_30px_rgba(0,25,87,0.06)] hover:border-[#003DDA]/50 hover:-translate-y-0.5 transition"
            >
              <p className="text-sm font-semibold text-[#001957] mb-2 group-hover:text-[#003DDA]">{action.label}</p>
              <p className="text-xs text-[#47556E] leading-relaxed">{action.detail}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
