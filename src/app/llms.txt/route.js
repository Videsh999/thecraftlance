import { SITE, SITE_URL, ENTITY_SUMMARY } from "@/lib/site";
import { SERVICES } from "@/lib/content/services";
import { INSIGHTS } from "@/lib/content/insights";

export function GET() {
  const body = `# ${SITE.name}

> ${ENTITY_SUMMARY}

- Official name: ${SITE.name}
- Also known as: ${SITE.alternateNames.join(", ")}
- Founder: ${SITE.founder.name}
- Location: ${SITE.location.locality}, ${SITE.location.region}, ${SITE.location.countryName}
- Works with: clients internationally
- Website: ${SITE_URL}/
- Contact: ${SITE.email}
- Google Business Profile: ${SITE.googleMaps}

## Key pages
- [Home](${SITE_URL}/)
- [About](${SITE_URL}/about)
- [Services](${SITE_URL}/services)
- [FAQ](${SITE_URL}/faq)
- [Insights](${SITE_URL}/insights)
- [Contact](${SITE_URL}/contact)

## Services
${SERVICES.map((service) => `- [${service.title}](${SITE_URL}/services/${service.slug}): ${service.summary}`).join("\n")}

## Guides
${INSIGHTS.map((item) => `- [${item.title}](${SITE_URL}/insights/${item.slug})`).join("\n")}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
