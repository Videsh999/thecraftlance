import { getCloudflareContext } from "@opennextjs/cloudflare";
import { authenticated, json, sameOrigin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  if (!authenticated(request)) return json({ error: "Unauthorized" }, 401);
  const cursor = new URL(request.url).searchParams.get("before");
  if (cursor && !/^\d{1,15}$/.test(cursor)) return json({ error: "Invalid cursor" }, 400);
  const db = getCloudflareContext().env.DB;
  const result = await db.prepare(
    "SELECT id, name, email, mobile, project_type, message, status, created_at FROM inquiries WHERE id < ? ORDER BY id DESC LIMIT 101"
  ).bind(cursor ? Number(cursor) : Number.MAX_SAFE_INTEGER).all();
  const rows = result.results || [];
  return json({ inquiries: rows.slice(0, 100), next: rows.length > 100 ? rows[99].id : null });
}

export async function PATCH(request) {
  if (!sameOrigin(request) || !authenticated(request)) return json({ error: "Unauthorized" }, 401);
  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid request" }, 400); }
  if (!Number.isSafeInteger(body?.id) || body.id < 1 || !["new", "in_progress", "closed"].includes(body.status)) {
    return json({ error: "Invalid status" }, 400);
  }
  const result = await getCloudflareContext().env.DB.prepare("UPDATE inquiries SET status = ? WHERE id = ?")
    .bind(body.status, body.id).run();
  return result.meta.changes ? json({ success: true }) : json({ error: "Not found" }, 404);
}
