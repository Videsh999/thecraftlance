"use client";

import Link from "next/link";
import FuzzyText from "@/components/ui/FuzzyText";

const RESOURCES = [
  { label: "Projects", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "FAQ", href: "/faq" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

const COMPANY = [
  { label: "About The Craft Lance", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Find us on Google", href: "https://www.google.com/maps?cid=1665971029209391289" },
];

const CONNECT = [
  { label: "Instagram", href: "https://www.instagram.com/thecraftlance/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/the-craft-lance-050694429/" },
  { label: "thecraftlance@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=thecraftlance@gmail.com" },
];

function Dot() {
  return (
    <span className="inline-block w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#F5F2ED] align-middle ml-1 mb-0.5" />
  );
}

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-white min-h-[520px] md:h-svh md:min-h-svh md:max-h-svh p-4 sm:p-5 md:p-6 flex"
    >
      <div className="bg-[#141414] text-[#F5F2ED] rounded-[24px] sm:rounded-[28px] md:rounded-[32px] px-5 sm:px-8 md:px-10 lg:px-12 py-8 sm:py-9 md:py-10 h-full w-full overflow-hidden flex flex-col justify-between min-h-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 shrink-0">
          <div className="lg:col-span-5">
            <img
              src="/brand/logo-full-lockup-white.png"
              alt="The Craft Lance"
              width={220}
              height={129}
              className="h-16 w-auto mb-5 object-contain object-left"
            />
            <h2 className="font-display text-[clamp(1.75rem,3.8vw,3rem)] font-medium leading-[1.15] tracking-tight max-w-md mb-5">
              Let&apos;s Turn Your Idea Into Reality
              <Dot />
            </h2>
            <Link
              href="/contact"
              className="group relative inline-flex justify-center items-center gap-2 mt-2 px-6 py-3.5 text-xs font-bold tracking-wider uppercase transition-all duration-300 rounded-full bg-gradient-to-r from-white to-zinc-200 text-black shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_25px_rgba(255,255,255,0.25)] hover:scale-105"
            >
              <span>Get started</span>
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-3 gap-4 md:gap-6">
            {[
              ["Company", COMPANY],
              ["Resources", RESOURCES],
              ["Connect", CONNECT],
            ].map(([title, items]) => (
              <div key={title}>
                <p className="text-[9px] tracking-[0.28em] uppercase text-[#F5F2ED]/35 mb-3">
                  {title}
                </p>
                <ul className="space-y-2">
                  {items.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-xs md:text-sm text-[#F5F2ED]/75 hover:text-white transition-colors break-words"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 mt-auto pt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shrink-0">
          <p className="text-[11px] text-[#F5F2ED]/35">
            © 2026 The Craft Lance. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="/privacy"
              className="text-[11px] text-[#F5F2ED]/35 hover:text-[#F5F2ED]/70 transition-colors"
            >
              Privacy
            </a>
            <a
              href="/terms"
              className="text-[11px] text-[#F5F2ED]/35 hover:text-[#F5F2ED]/70 transition-colors"
            >
              Terms
            </a>
          </div>
        </div>

        <div className="pt-6 md:pt-8 overflow-hidden shrink-0 flex items-center justify-start w-full">
          <FuzzyText
            fontSize="clamp(1.75rem, 8.5vw, 7.5rem)"
            fontWeight={600}
            fontFamily="inherit"
            color="#F5F2ED"
            enableHover={true}
            baseIntensity={0.16}
            hoverIntensity={0.5}
            fuzzRange={26}
            intro={true}
            introDuration={1400}
            className="select-none max-w-full"
          >
            THE CRAFT LANCE
          </FuzzyText>
        </div>
      </div>
    </footer>
  );
}
