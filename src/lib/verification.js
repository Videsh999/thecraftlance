import { connection } from "next/server";

function cleanToken(value) {
  if (typeof value !== "string") return "";
  return value.trim();
}

export async function readRuntimeVerification() {
  await connection();

  let google = cleanToken(process.env.GOOGLE_SITE_VERIFICATION);
  let bing = cleanToken(process.env.BING_SITE_VERIFICATION);

  try {
    const { getCloudflareContext } = await import("@opennextjs/cloudflare");
    const { env } = await getCloudflareContext({ async: true });
    google = cleanToken(env?.GOOGLE_SITE_VERIFICATION) || google;
    bing = cleanToken(env?.BING_SITE_VERIFICATION) || bing;
  } catch {
    // Local Next.js renders without a Cloudflare request context.
  }

  return { google, bing };
}
