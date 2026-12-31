import "server-only";
import { v2 as cloudinary } from "cloudinary";
import { cloudinarySettings } from "./env";

export const UPLOAD_FOLDER = "smart-store/products";

export type UploadedImage = { url: string; publicId: string; width?: number; height?: number };

let configured = false;
function client() {
  if (!configured) {
    const settings = cloudinarySettings();
    if (!settings) throw new Error("Cloudinary is not set up. Add CLOUDINARY_URL to .env.local (see .env.example).");
    cloudinary.config({
      cloud_name: settings.cloudName,
      api_key: settings.apiKey,
      api_secret: settings.apiSecret,
      secure: true,
    });
    configured = true;
  }
  return cloudinary;
}

/** Uploads an image buffer (from multer) to Cloudinary. */
export function uploadImage(buffer: Buffer): Promise<UploadedImage> {
  return new Promise((resolve, reject) => {
    client()
      .uploader.upload_stream({ folder: UPLOAD_FOLDER, resource_type: "image" }, (error, result) => {
        if (error || !result) return reject(error ?? new Error("Cloudinary returned no result"));
        resolve({ url: result.secure_url, publicId: result.public_id, width: result.width, height: result.height });
      })
      .end(buffer);
  });
}

/** Deletes images this app uploaded. Ids outside the upload folder are ignored on purpose. */
export async function deleteImages(publicIds: string[]) {
  const ids = publicIds.filter((id) => id.startsWith(`${UPLOAD_FOLDER}/`));
  if (!ids.length) return;
  const results = await Promise.allSettled(ids.map((id) => client().uploader.destroy(id)));
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`Could not delete Cloudinary image ${ids[i]}`, r.reason);
  });
}
