import { SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/content/services";
import { INSIGHTS } from "@/lib/content/insights";

export default function sitemap() {
  const lastModified = new Date("2026-12-30");
  const paths = [
    "/",
    "/about",
    "/services",
    "/faq",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
    ...SERVICES.map((service) => `/services/${service.slug}`),
    ...INSIGHTS.map((item) => `/insights/${item.slug}`),
  ];

  return paths.map((path) => ({
    url: path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/services") ? 0.8 : 0.6,
  }));
}
