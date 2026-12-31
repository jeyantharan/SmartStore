import "server-only";
import bcrypt from "bcryptjs";
import { createHash, timingSafeEqual } from "node:crypto";
import { connectDB } from "./db";
import { AdminModel } from "./models/Admin";
import { passwordFingerprint, type SessionClaims } from "./token";

const isBcrypt = (value: string) => /^\$2[aby]\$\d{2}\$/.test(value);

function plainEquals(a: string, b: string) {
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());
}

// Compared against when the username doesn't exist, so both cases take about as long.
const DUMMY_HASH = bcrypt.hashSync("smart-store-dummy-password", 10);

/** Checks a login against the "admin" collection. Returns the session claims, or null. */
export async function verifyAdminLogin(username: string, password: string): Promise<SessionClaims | null> {
  const name = username.trim();
  if (!name || !password) return null;
  await connectDB();
  const admin = await AdminModel.findOne({ username: name }).lean();
  const stored = admin?.password ? String(admin.password) : null;

  let ok: boolean;
  if (!stored) {
    await bcrypt.compare(password, DUMMY_HASH);
    ok = false;
  } else if (isBcrypt(stored)) {
    ok = await bcrypt.compare(password, stored);
  } else {
    ok = plainEquals(password, stored);
  }
  return ok && stored ? { username: name, fingerprint: passwordFingerprint(stored) } : null;
}

/** True when the admin in the cookie still exists and their password hasn't changed since login. */
export async function adminStillValid(claims: SessionClaims) {
  await connectDB();
  const admin = await AdminModel.findOne({ username: claims.username }).lean();
  if (!admin?.password) return false;
  const current = passwordFingerprint(String(admin.password));
  return current.length === claims.fingerprint.length && plainEquals(current, claims.fingerprint);
}
