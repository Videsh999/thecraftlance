import { SITE, SITE_URL } from "../src/lib/site.js";
import { SERVICES } from "../src/lib/content/services.js";
import { INSIGHTS } from "../src/lib/content/insights.js";

const urls = [
  `${SITE_URL}/`,
  `${SITE_URL}/about`,
  `${SITE_URL}/services`,
  `${SITE_URL}/faq`,
  `${SITE_URL}/insights`,
  `${SITE_URL}/contact`,
  `${SITE_URL}/privacy`,
  `${SITE_URL}/terms`,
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

console.log(JSON.stringify({ submitted: response.ok, status: response.status, urls: urls.length }));
if (!response.ok) process.exitCode = 1;
