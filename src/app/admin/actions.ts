"use server";

import { isValidObjectId } from "mongoose";
import { updateTag } from "next/cache";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { sampleProducts } from "@/data/products";
import { slugify, validateProductInput, type FieldErrors } from "@/lib/productInput";
import { PRODUCTS_TAG } from "@/lib/server/catalog";
import { deleteImages } from "@/lib/server/cloudinary";
import { connectDB } from "@/lib/server/db";
import { cloudinarySettings, hasDatabase } from "@/lib/server/env";
import { ProductModel } from "@/lib/server/models/Product";
import { isAdmin } from "@/lib/server/session";
import { verifyAdminLogin } from "@/lib/server/adminAuth";
import { ADMIN_COOKIE, SESSION_MAX_AGE, createSessionToken } from "@/lib/server/token";

/* ───────── Login ───────── */

export type LoginState = { error?: string };

// Simple brute-force brake: 5 wrong logins from one address locks it out for 10 minutes.
const attempts = new Map<string, { count: number; until: number }>();

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && entry.until > now) return { error: "Too many attempts. Try again in a few minutes." };

  let token: string | null = null;
  try {
    if (!hasDatabase()) throw new Error("MONGODB_URI is not set");
    const claims = await verifyAdminLogin(String(formData.get("username") ?? ""), String(formData.get("password") ?? ""));
    token = claims ? createSessionToken(claims, now) : null;
  } catch (error) {
    console.error(error);
    return { error: "Can't reach the admin database right now. Check MONGODB_URI in .env.local and try again." };
  }

  if (!token) {
    const count = (entry?.count ?? 0) + 1;
    attempts.set(ip, { count, until: count >= 5 ? now + 10 * 60_000 : 0 });
    await new Promise((r) => setTimeout(r, 600));
    return { error: "Wrong username or password." };
  }

  attempts.delete(ip);
  (await cookies()).set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE,
  });
  const next = String(formData.get("next") ?? "");
  redirect(next.startsWith("/admin") && !next.startsWith("//") ? next : "/admin");
}

export async function logout() {
  (await cookies()).delete(ADMIN_COOKIE);
  redirect("/admin/login");
}

/* ───────── Products ───────── */

export type SaveResult = { ok: true; id: string; slug: string } | { ok: false; error: string; fieldErrors?: FieldErrors };

async function guard(): Promise<string | null> {
  if (!(await isAdmin())) return "Your session has expired. Log in again.";
  if (!hasDatabase()) return "No database configured. Set MONGODB_URI in .env.local.";
  await connectDB();
  return null;
}

async function uniqueSlug(name: string) {
  const base = slugify(name);
  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    const clash = await ProductModel.exists({ slug });
    if (!clash) return slug;
  }
}

/** Only accept Cloudinary images from this account (or the sample Unsplash photos). */
function foreignImage(url: string) {
  const u = new URL(url);
  if (u.hostname !== "res.cloudinary.com") return false;
  return !u.pathname.startsWith(`/${cloudinarySettings()?.cloudName ?? "__unset__"}/`);
}

export async function saveProduct(raw: unknown, id?: string): Promise<SaveResult> {
  const blocked = await guard();
  if (blocked) return { ok: false, error: blocked };

  const result = validateProductInput(raw);
  if ("errors" in result) return { ok: false, error: "Please fix the highlighted fields.", fieldErrors: result.errors };
  const data = result.data;
  if (data.images.some((i) => foreignImage(i.url))) {
    return { ok: false, error: "Images must be uploaded here.", fieldErrors: { images: "Upload photos with the uploader." } };
  }

  // A cleared sale price is removed from the document rather than stored as null.
  const { salePrice, ...rest } = data;

  if (id) {
    if (!isValidObjectId(id)) return { ok: false, error: "Product not found." };
    const existing = await ProductModel.findById(id).lean();
    if (!existing) return { ok: false, error: "Product not found. It may have been deleted." };
    await ProductModel.updateOne(
      { _id: id },
      salePrice === null ? { $set: rest, $unset: { salePrice: 1 } } : { $set: { ...rest, salePrice } },
      { runValidators: true },
    );
    // Delete Cloudinary photos that were removed in the form.
    const kept = new Set(data.images.map((i) => i.publicId));
    await deleteImages(existing.images.map((i) => i.publicId ?? "").filter((p) => p && !kept.has(p)));
    updateTag(PRODUCTS_TAG);
    return { ok: true, id, slug: existing.slug };
  }

  const slug = await uniqueSlug(data.name);
  const created = await ProductModel.create({ ...rest, ...(salePrice !== null && { salePrice }), slug });
  updateTag(PRODUCTS_TAG);
  return { ok: true, id: String(created._id), slug };
}

export async function deleteProduct(id: string): Promise<{ ok: boolean; error?: string }> {
  const blocked = await guard();
  if (blocked) return { ok: false, error: blocked };
  if (!isValidObjectId(id)) return { ok: false, error: "Product not found." };
  const doc = await ProductModel.findByIdAndDelete(id).lean();
  if (!doc) return { ok: false, error: "Product not found." };
  await deleteImages(doc.images.map((i) => i.publicId ?? ""));
  updateTag(PRODUCTS_TAG);
  return { ok: true };
}

export async function setPublished(id: string, published: boolean): Promise<{ ok: boolean; error?: string }> {
  const blocked = await guard();
  if (blocked) return { ok: false, error: blocked };
  if (!isValidObjectId(id)) return { ok: false, error: "Product not found." };
  await ProductModel.updateOne({ _id: id }, { $set: { published } });
  updateTag(PRODUCTS_TAG);
  return { ok: true };
}

/** Deletes photos uploaded in the form but removed before saving, unless a product uses them. */
export async function discardUploads(publicIds: string[]): Promise<void> {
  if (await guard()) return;
  const ids = publicIds.filter((id) => typeof id === "string" && id.length > 0).slice(0, 20);
  const used = await ProductModel.find({ "images.publicId": { $in: ids } }, { "images.publicId": 1 }).lean();
  const inUse = new Set(used.flatMap((p) => p.images.map((i) => i.publicId)));
  await deleteImages(ids.filter((id) => !inUse.has(id)));
}

/** One-click import of the 26 sample products, only into an empty collection. */
export async function importSampleProducts(): Promise<{ ok: boolean; error?: string; count?: number }> {
  const blocked = await guard();
  if (blocked) return { ok: false, error: blocked };
  if ((await ProductModel.estimatedDocumentCount()) > 0) {
    return { ok: false, error: "Samples can only be imported while there are no products." };
  }
  const now = Date.now();
  // Oldest first, so "newest" order matches the sample order.
  const docs = [...sampleProducts].reverse().map((p, i) => ({
    name: p.name,
    slug: p.slug,
    category: p.category,
    price: p.price,
    salePrice: p.salePrice,
    images: p.images.map((url) => ({ url, publicId: "" })),
    sizes: p.sizes,
    colors: p.colors,
    tags: p.tags,
    rating: p.rating,
    reviews: p.reviews,
    description: p.description,
    details: p.details,
    published: true,
    createdAt: new Date(now - (sampleProducts.length - i) * 60_000),
  }));
  await ProductModel.insertMany(docs);
  updateTag(PRODUCTS_TAG);
  return { ok: true, count: docs.length };
}
