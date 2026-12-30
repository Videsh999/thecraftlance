import { getCloudflareContext } from "@opennextjs/cloudflare";
import { json } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

async function notifyOwner({ name, email, mobile, project_type, message }) {
  try {
    const { WorkerMailer, LogLevel } = await import("@workermailer/smtp");
    const transport = await WorkerMailer.connect({
      host: "smtp.gmail.com", port: 465, secure: true, startTls: false,
      credentials: { username: process.env.EMAIL_USER, password: process.env.EMAIL_PASS },
      authType: "plain", logLevel: LogLevel.NONE, socketTimeoutMs: 15000, responseTimeoutMs: 15000
    });
    try {
      await transport.send({
        from: process.env.EMAIL_USER, to: "thecraftlance@gmail.com",
        subject: "New Craft Lance project inquiry",
        text: `Name: ${name}\nEmail: ${email}\nMobile: ${mobile}\nProject: ${project_type}\n\n${message}`
      });
      await transport.send({
        from: process.env.EMAIL_USER, to: email,
        subject: "We received your Craft Lance inquiry",
        text: `Hi ${name},\n\nThank you for contacting The Craft Lance. We have received your inquiry and will be in touch.\n\nThe Craft Lance Team`
      });
    } finally { await transport.close(); }
  } catch (error) {
    console.error("Inquiry email notification failed", {
      code: String(error?.code || "UNKNOWN").replace(/[^A-Z0-9_]/g, "").slice(0, 32),
      responseCode: Number(error?.responseCode) || 0
    });
  }
}

export async function POST(request) {
  try {
    const env = getCloudflareContext().env;
    const ip = request.headers.get("cf-connecting-ip") || "unknown";
    if (!env.CONTACT_RATE_LIMITER || !(await env.CONTACT_RATE_LIMITER.limit({ key: `contact:${ip}` })).success) {
      return json({ error: "Too many requests. Please try again later." }, 429);
    }
    const length = Number(request.headers.get("content-length") || 0);
    if (length > 12000) return json({ error: "Request too large." }, 413);
    let body;
    try { body = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
    const { name, email, mobile, project_type = "", message } = body || {};
    if (![name, email, mobile, project_type, message].every(v => typeof v === "string") ||
        !name.trim() || name.length > 120 || email.length > 254 ||
        !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
        !/^\d{10}$/.test(mobile) || project_type.length > 120 ||
        !message.trim() || message.length > 5000) {
      return json({ error: "Please check your contact details." }, 400);
    }
    await env.DB.prepare("INSERT INTO inquiries (name, email, mobile, project_type, message) VALUES (?, ?, ?, ?, ?)")
      .bind(name.trim(), email.trim(), mobile, project_type.trim(), message.trim()).run();
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      getCloudflareContext().ctx.waitUntil(notifyOwner({ name, email, mobile, project_type, message }));
    }
    return json({ success: true });
  } catch {
    console.error("Contact submission failed");
    return json({ error: "Unable to save your inquiry. Please try again." }, 500);
  }
}
