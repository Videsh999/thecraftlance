import { SITE, SITE_URL, ENTITY_SUMMARY } from "@/lib/site";
import { SERVICES } from "@/lib/content/services";
import { FAQS } from "@/lib/content/faqs";
import { INSIGHTS } from "@/lib/content/insights";

export function GET() {
  const services = SERVICES.map((service) => {
    const faqs = service.faqs.map((item) => `Q: ${item.q}\nA: ${item.a}`).join("\n");
    const sections = service.sections.map((section) => `### ${section.h}\n${section.p}`).join("\n\n");
    return `## ${service.title}\nURL: ${SITE_URL}/services/${service.slug}\n\n${service.summary}\n\n${sections}\n\n${faqs}`;
  }).join("\n\n");

  const faqs = FAQS.map((item) => `Q: ${item.q}\nA: ${item.a}`).join("\n\n");
  const guides = INSIGHTS.map((item) => {
    const sections = item.sections.map((section) => `### ${section.h}\n${section.p}`).join("\n\n");
    return `## ${item.title}\nURL: ${SITE_URL}/insights/${item.slug}\n\n${item.summary}\n\n${sections}`;
  }).join("\n\n");

  const body = `# ${SITE.name} — full reference

${ENTITY_SUMMARY}

Founder: ${SITE.founder.name}
Location: ${SITE.location.locality}, ${SITE.location.region}, ${SITE.location.countryName}
Email: ${SITE.email}
Website: ${SITE_URL}/

# FAQ
${faqs}

# Services
${services}

# Guides
${guides}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
