"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: "5", label: "Projects Delivered" },
  { value: "100%", label: "Client Satisfaction" },
];

function FadeUp({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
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

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-white py-24 md:py-32 px-6 border-t border-[#D5E0F5]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-16 items-center">
        {/* Left Column: Philosophy Description */}
        <div className="order-2 md:order-1">
          <FadeUp>
            <span className="text-[10px] text-[#003DDA] tracking-[0.35em] uppercase mb-6 block">
              Our Philosophy
            </span>
          </FadeUp>
 
          <FadeUp delay={0.1}>
            <h2 className="font-display text-4xl md:text-5xl lg:text-[3.5rem] font-medium text-[#001957] leading-[1.1] mb-8">
              We believe in the power of{" "}
              <span className="text-[#47556E]">digital storytelling.</span>
            </h2>
          </FadeUp>
 
          <FadeUp delay={0.2}>
            <p className="text-[#47556E] text-base leading-relaxed mb-5">
              Every pixel has a purpose. Every interaction tells a story. We
              don&apos;t just design and develop — we architect digital experiences
              that resonate, convert, and endure.
            </p>
            <p className="text-[#47556E] text-base leading-relaxed mb-6">
              We partner with visionary founders and forward-thinking brands to
              translate bold ideas into unforgettable digital realities.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EDF2FF] border border-[#D5E0F5] text-xs font-mono text-[#001957]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#003DDA]" />
              <span>100% Customer Satisfaction</span>
            </div>
          </FadeUp>
        </div>
 
        <div className="order-1 md:order-2">
          <FadeUp delay={0.2} className="w-full">
            <div className="w-full max-w-md mx-auto rounded-[28px] border border-[#D5E0F5] bg-[#F6F8FC] p-7 sm:p-8">
              <img
                src="/brand/logo-full-lockup.png"
                alt="The Craft Lance"
                className="w-full h-auto object-contain"
              />
              <div className="grid grid-cols-2 gap-6 mt-6">
                {STATS.map((s) => (
                  <div key={s.label} className="border-t border-[#D5E0F5] pt-4 text-center">
                    <div className="text-3xl sm:text-4xl font-bold text-[#001957] mb-1">{s.value}</div>
                    <div className="text-[11px] sm:text-xs text-[#47556E] tracking-wide leading-snug">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
