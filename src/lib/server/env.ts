import "server-only";

/** Reads an environment variable, treating blank values as unset. */
export function env(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export function requireEnv(name: string): string {
  const value = env(name);
  if (!value) throw new Error(`Missing ${name}. Add it to .env.local (see .env.example).`);
  return value;
}

/**
 * Cloudinary account: CLOUDINARY_URL (cloudinary://<api_key>:<api_secret>@<cloud_name>, as shown
 * on the Cloudinary dashboard) or the three separate CLOUDINARY_* variables.
 */
export function cloudinarySettings() {
  const url = env("CLOUDINARY_URL");
  if (url) {
    try {
      const u = new URL(url);
      if (u.protocol === "cloudinary:" && u.hostname && u.username && u.password) {
        return {
          cloudName: u.hostname,
          apiKey: decodeURIComponent(u.username),
          apiSecret: decodeURIComponent(u.password),
        };
      }
    } catch {
      // fall through to the separate variables
    }
    console.error("CLOUDINARY_URL should look like cloudinary://<api_key>:<api_secret>@<cloud_name>");
  }
  const cloudName = env("CLOUDINARY_CLOUD_NAME");
  const apiKey = env("CLOUDINARY_API_KEY");
  const apiSecret = env("CLOUDINARY_API_SECRET");
  return cloudName && apiKey && apiSecret ? { cloudName, apiKey, apiSecret } : null;
}

/** Without MONGODB_URI the shop falls back to the sample catalogue in src/data/products.ts. */
export const hasDatabase = () => Boolean(env("MONGODB_URI"));
