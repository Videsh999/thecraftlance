import Link from "next/link";
import { ENTITY_SUMMARY } from "@/lib/site";

export default function HomeIntro() {
  return (
    <section
      id="intro"
      className="relative bg-black border-t border-white/10 px-6 py-20 md:py-28"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-[10px] tracking-[0.35em] uppercase text-[#9DB6FF] font-semibold mb-4">
          The Craft Lance
        </p>
        <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-white leading-[1.1] mb-6">
          The Craft Lance — websites, web apps, AI and automation for growing businesses
        </h1>
        <p className="text-zinc-300 text-base md:text-lg leading-relaxed max-w-3xl mb-8">
          {ENTITY_SUMMARY}
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link href="/services" className="text-[#9DB6FF] hover:text-white transition-colors">
            Explore services
          </Link>
          <Link href="/about" className="text-[#9DB6FF] hover:text-white transition-colors">
            About The Craft Lance
          </Link>
          <Link href="/faq" className="text-[#9DB6FF] hover:text-white transition-colors">
            Frequently asked questions
          </Link>
          <Link href="/contact" className="text-[#9DB6FF] hover:text-white transition-colors">
            Contact The Craft Lance
          </Link>
        </div>
      </div>
    </section>
  );
}
