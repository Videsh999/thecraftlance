import { SITE, SITE_URL } from "@/lib/site";
import { SERVICES } from "@/lib/content/services";
import { INSIGHTS } from "@/lib/content/insights";

export async function POST() {
  const urls = [
    `${SITE_URL}/`,
    `${SITE_URL}/about`,
    `${SITE_URL}/services`,
    `${SITE_URL}/faq`,
    `${SITE_URL}/insights`,
    `${SITE_URL}/contact`,
    ...SERVICES.map((service) => `${SITE_URL}/services/${service.slug}`),
    ...INSIGHTS.map((item) => `${SITE_URL}/insights/${item.slug}`),
  ];

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_URL).host,
      key: SITE.indexNowKey,
      keyLocation: `${SITE_URL}/${SITE.indexNowKey}.txt`,
      urlList: urls,
    }),
  });

  return Response.json({ submitted: response.ok, status: response.status });
}
