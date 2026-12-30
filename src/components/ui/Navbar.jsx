"use client";

import { usePathname } from "next/navigation";
import PillNav from "@/components/ui/PillNav";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/#work" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const activeHref = undefined;

  return (
    <PillNav
      logo="/brand/logo-512.png"
      logoAlt="The Craft Lance"
      items={NAV_ITEMS}
      activeHref={activeHref}
      baseColor="#001957"
      pillColor="#ffffff"
      hoveredPillTextColor="#ffffff"
      pillTextColor="#001957"
      ease="power3.easeOut"
      initialLoadAnimation
    />
  );
}
