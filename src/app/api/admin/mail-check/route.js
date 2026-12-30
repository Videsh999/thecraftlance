import { authenticated, json, sameOrigin } from "@/lib/admin-auth";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";
export async function POST(request) {
  if (!sameOrigin(request) || !authenticated(request)) return json({ error: "Unauthorized" }, 401);
  const limiter = getCloudflareContext().env.CONTACT_RATE_LIMITER;
  if (!limiter || !(await limiter.limit({ key: "admin-mail-check" })).success) return json({ error: "Rate limited" }, 429);
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return json({ error: "Not configured" }, 503);
  try {
    const { WorkerMailer, LogLevel } = await import("@workermailer/smtp");
    const transport = await WorkerMailer.connect({
      host: "smtp.gmail.com", port: 465, secure: true, startTls: false,
      credentials: { username: process.env.EMAIL_USER, password: process.env.EMAIL_PASS },
      authType: "plain", logLevel: LogLevel.NONE, socketTimeoutMs: 10000, responseTimeoutMs: 10000
    });
    try {
      let body = {};
      try { body = await request.json(); } catch {}
      if (body?.sendTest === true) {
        await transport.send({
          from: process.env.EMAIL_USER, to: "thecraftlance@gmail.com",
          subject: "The Craft Lance Gmail notification test",
          text: "Your Cloudflare website Gmail notification connection is working."
        });
      }
      return json({ verified: true, testAccepted: body?.sendTest === true });
    } finally { await transport.close(); }
  } catch (error) {
    return json({
      verified: false,
      code: String(error?.code || "UNKNOWN").replace(/[^A-Z0-9_]/g, "").slice(0, 32),
      responseCode: Number(error?.responseCode) || 0
    }, 502);
  }
}
