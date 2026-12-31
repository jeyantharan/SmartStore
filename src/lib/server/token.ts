import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// No "server-only", next/headers or database here: proxy.ts imports this file too.

export const ADMIN_COOKIE = "ss_admin";
export const SESSION_MAX_AGE = 60 * 60 * 24 * 7; // 7 days, in seconds

/**
 * Key that signs the login cookie: ADMIN_SESSION_SECRET when set, otherwise derived from the
 * server-only database URL. It never comes from the code, so a cookie can't be forged from the source.
 */
function signingKey() {
  const explicit = process.env.ADMIN_SESSION_SECRET?.trim();
  if (explicit && explicit.length < 32) throw new Error("ADMIN_SESSION_SECRET must be at least 32 characters.");
  const base = explicit || process.env.MONGODB_URI?.trim();
  if (!base) throw new Error("Admin login needs MONGODB_URI (or ADMIN_SESSION_SECRET) in .env.local.");
  return createHash("sha256").update(`smart-store-admin\n${base}`).digest();
}

const hmac = (data: string) => createHmac("sha256", signingKey()).update(data).digest("base64url");

/**
 * Short fingerprint of the admin's stored password. It goes into the cookie, so changing the
 * password in the database logs out existing sessions. It is keyed, so it reveals nothing.
 */
export const passwordFingerprint = (storedPassword: string) => hmac(`pw\n${storedPassword}`).slice(0, 16);

export type SessionClaims = { username: string; fingerprint: string };

/** Token "v1.<username>.<fingerprint>.<expiry ms>.<signature>". */
export function createSessionToken(claims: SessionClaims, now: number) {
  const payload = [
    "v1",
    Buffer.from(claims.username).toString("base64url"),
    claims.fingerprint,
    String(now + SESSION_MAX_AGE * 1000),
  ].join(".");
  return `${payload}.${hmac(payload)}`;
}

/** Checks signature and expiry only. Pages and actions also check the admin still exists (session.ts). */
export function readSessionToken(token: string | undefined, now: number): SessionClaims | null {
  if (!token) return null;
  try {
    const parts = token.split(".");
    if (parts.length !== 5 || parts[0] !== "v1") return null;
    const [, user, fingerprint, expiry, signature] = parts;
    if (!(Number(expiry) > now)) return null;
    const given = Buffer.from(signature);
    const expected = Buffer.from(hmac(parts.slice(0, 4).join(".")));
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
    return { username: Buffer.from(user, "base64url").toString(), fingerprint };
  } catch {
    return null;
  }
}
