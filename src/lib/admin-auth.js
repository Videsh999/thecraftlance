import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";

export const COOKIE = "__Host-tcl_admin";
const TTL = 3600;

export function json(data, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export function sameOrigin(request) {
  try {
    return request.headers.get("origin") === new URL(request.url).origin;
  } catch { return false; }
}

function equal(a, b) {
  const x = Buffer.from(a);
  const y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}

export function checkPassword(password) {
  const expected = process.env.ADMIN_PASSWORD_HASH;
  if (!expected || !/^[a-f0-9]{64}$/.test(expected) || typeof password !== "string" || password.length > 256) return false;
  return equal(createHash("sha256").update(password).digest("hex"), expected);
}

function signature(payload) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function createSession() {
  const payload = `${Math.floor(Date.now() / 1000) + TTL}.${randomBytes(24).toString("base64url")}`;
  const sig = signature(payload);
  return sig ? `${payload}.${sig}` : null;
}

export function authenticated(request) {
  const token = request.cookies.get(COOKIE)?.value;
  if (!token || token.length > 200) return false;
  const parts = token.split(".");
  if (parts.length !== 3 || !/^\d+$/.test(parts[0])) return false;
  const expires = Number(parts[0]);
  const now = Math.floor(Date.now() / 1000);
  if (expires <= now || expires > now + TTL) return false;
  const sig = signature(`${parts[0]}.${parts[1]}`);
  return !!sig && equal(sig, parts[2]);
}

export const cookieOptions = { httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: TTL };
