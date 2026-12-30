import { getCloudflareContext } from "@opennextjs/cloudflare";
import { authenticated, checkPassword, COOKIE, cookieOptions, createSession, json, sameOrigin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  return json({ authenticated: authenticated(request) });
}

export async function POST(request) {
  if (!sameOrigin(request)) return json({ error: "Forbidden" }, 403);
  const limiter = getCloudflareContext().env.CONTACT_RATE_LIMITER;
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  if (!limiter || !(await limiter.limit({ key: `admin-login:${ip}` })).success) {
    return json({ error: "Too many attempts. Try again in a minute." }, 429);
  }
  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid request" }, 400); }
  if (!checkPassword(body?.password)) return json({ error: "Invalid password" }, 401);
  const token = createSession();
  if (!token) return json({ error: "Admin is not configured" }, 503);
  const response = json({ authenticated: true });
  response.cookies.set(COOKIE, token, cookieOptions);
  return response;
}

export async function DELETE(request) {
  if (!sameOrigin(request)) return json({ error: "Forbidden" }, 403);
  const response = json({ authenticated: false });
  response.cookies.set(COOKIE, "", { ...cookieOptions, maxAge: 0 });
  return response;
}
