import nextWorker, {
  DOQueueHandler,
  DOShardedTagCache,
  BucketCachePurge,
} from "./.open-next/worker.js";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge };

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function injectVerification(html, google, bing) {
  let next = html;
  if (google && !next.includes('name="google-site-verification"')) {
    next = next.replace(
      "</head>",
      `<meta name="google-site-verification" content="${escapeAttr(google)}"/></head>`
    );
  }
  if (bing && !next.includes('name="msvalidate.01"')) {
    next = next.replace(
      "</head>",
      `<meta name="msvalidate.01" content="${escapeAttr(bing)}"/></head>`
    );
  }
  return next;
}

export default {
  async fetch(request, env, ctx) {
    const response = await nextWorker.fetch(request, env, ctx);
    const google = typeof env.GOOGLE_SITE_VERIFICATION === "string" ? env.GOOGLE_SITE_VERIFICATION.trim() : "";
    const bing = typeof env.BING_SITE_VERIFICATION === "string" ? env.BING_SITE_VERIFICATION.trim() : "";
    const type = response.headers.get("content-type") || "";

    if ((!google && !bing) || !type.includes("text/html")) {
      return response;
    }

    const html = await response.text();
    const headers = new Headers(response.headers);
    headers.delete("content-length");
    return new Response(injectVerification(html, google, bing), {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
