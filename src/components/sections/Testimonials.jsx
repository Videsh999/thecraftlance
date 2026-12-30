"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TESTIMONIALS = [
  {
    quote:
      "The Craft Lance built an amazing online ordering system for our cloud kitchen, The OH !. The user experience is extremely smooth, ordering is fast, and our customer retention has scaled up significantly since launch.",
    author: "The OH !",
    role: "Business, Hyderabad",
    initials: "TO",
  },
  {
    quote:
      "As a global VFX studio, we needed a high-performance website that reflects our design standards. The Craft Lance delivered a premium portfolio showcase that displays our rotoscoping and paint work flawlessly.",
    author: "Rotomaker",
    role: "VFX Company, Hyderabad",
    initials: "RM",
  },
  {
    quote:
      "The Craft Lance delivered a magnificent digital experience for Vasundhara Jewellers. The elegant luxury aesthetics, fluid interactions, and high-performance product displays have elevated our online brand prestige.",
    author: "Vasundhara Jewellers",
    role: "Jewellery Brand, Hyderabad",
    initials: "VJ",
  },
  {
    quote:
      "The Craft Lance developed a high-impact digital presence for Ugadi Ventures. Their intuitive layout, property showcase architecture, and clean design helped us attract serious investors and homebuyers seamlessly.",
    author: "Ugadi Ventures",
    role: "Real Estate, Hyderabad",
    initials: "UV",
  },
];

function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.95, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#EDF2FF] py-32 md:py-44 px-6 border-t border-[#D5E0F5] overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll-marquee {
          display: flex;
          width: max-content;
          animation: marquee 40s linear infinite;
        }
        .animate-scroll-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="mb-16 px-4 md:px-0">
          <FadeUp>
            <span className="text-[10px] text-[#003DDA] tracking-[0.35em] uppercase mb-4 block">
              What They Say
            </span>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2 className="font-display text-4xl md:text-6xl font-medium text-[#001957] leading-tight max-w-xl">
              Trusted by ambitious brands.
            </h2>
          </FadeUp>
        </div>

        {/* Infinite Scroll Wrapper */}
        <div 
          className="w-full overflow-hidden py-4 relative"
          style={{
            maskImage: "linear-gradient(to right, transparent, white 8%, white 92%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, white 8%, white 92%, transparent)"
          }}
        >
          <div className="animate-scroll-marquee gap-6 flex">
            {/* First Set of Cards */}
            {TESTIMONIALS.map((t, i) => (
              <div 
                key={`orig-${i}`} 
                className="w-[350px] md:w-[420px] shrink-0 bg-white border border-[#D5E0F5] rounded-[28px] p-8 flex flex-col justify-between transition-colors duration-300 hover:border-[#003DDA]/40"
              >
                <div>
                  <div className="font-display text-5xl text-[#D5E0F5] leading-none mb-6 select-none">
                    &ldquo;
                  </div>
                  <p className="text-[#47556E] text-sm md:text-base leading-relaxed mb-10">
                    {t.quote}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#EDF2FF] border border-[#D5E0F5] flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-[#001957]">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#001957]">{t.author}</div>
                    <div className="text-xs text-[#47556E] mt-0.5">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
            {/* Second Set of Cards (loop) */}
            {TESTIMONIALS.map((t, i) => (
              <div 
                key={`dup-${i}`} 
                className="w-[350px] md:w-[420px] shrink-0 bg-white border border-[#D5E0F5] rounded-[28px] p-8 flex flex-col justify-between transition-colors duration-300 hover:border-[#003DDA]/40"
              >
                <div>
                  <div className="font-display text-5xl text-[#D5E0F5] leading-none mb-6 select-none">
                    &ldquo;
                  </div>
                  <p className="text-[#47556E] text-sm md:text-base leading-relaxed mb-10">
                    {t.quote}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#EDF2FF] border border-[#D5E0F5] flex items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-[#001957]">
                      {t.initials}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[#001957]">{t.author}</div>
                    <div className="text-xs text-[#47556E] mt-0.5">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
