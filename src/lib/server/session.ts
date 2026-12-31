import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { adminStillValid } from "./adminAuth";
import { ADMIN_COOKIE, readSessionToken } from "./token";

/**
 * The logged-in admin's username, or null. Checks the signed cookie, then the "admin"
 * collection, so deleting the admin or changing the password ends the session.
 * Cached for the duration of one request.
 */
export const getAdmin = cache(async (): Promise<string | null> => {
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  // The expiry check needs the real request time, never a prerender.
  await connection();
  const claims = readSessionToken(token, Date.now());
  if (!claims) return null;
  try {
    return (await adminStillValid(claims)) ? claims.username : null;
  } catch (error) {
    console.error("Admin session check failed", error);
    return null;
  }
});

export async function isAdmin() {
  return (await getAdmin()) !== null;
}

/** Use at the top of every admin page, Server Action and Route Handler. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
