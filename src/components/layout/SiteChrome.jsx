"use client";

import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/sections/Footer";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function SiteChrome({ children }) {
  return (
    <SmoothScroll>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100000] focus:bg-white focus:text-black focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <NoiseOverlay />
      <CustomCursor />
      <Navbar />
      {children}
      <Footer />
    </SmoothScroll>
  );
}
