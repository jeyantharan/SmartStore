import { uploadImage } from "@/lib/server/cloudinary";
import { UploadError, parseImages } from "@/lib/server/multer";
import { isAdmin } from "@/lib/server/session";

/**
 * POST /api/admin/upload
 * multipart/form-data with one or more files in the "images" field.
 * multer reads the files into memory, then each one is streamed to Cloudinary.
 * Responds with { images: [{ url, publicId, width, height }] }.
 */
export async function POST(request: Request) {
  if (!(await isAdmin())) return Response.json({ error: "Unauthorized" }, { status: 401 });

  let files: Express.Multer.File[];
  try {
    files = await parseImages(request);
  } catch (error) {
    if (error instanceof UploadError) return Response.json({ error: error.message }, { status: 400 });
    console.error("Upload parse failed", error);
    return Response.json({ error: "Could not read the upload." }, { status: 400 });
  }
  if (!files.length) return Response.json({ error: 'No images found in the "images" field.' }, { status: 400 });

  try {
    const images = await Promise.all(files.map((f) => uploadImage(f.buffer)));
    return Response.json({ images });
  } catch (error) {
    console.error("Cloudinary upload failed", error);
    return Response.json({ error: "Cloudinary upload failed. Check the Cloudinary settings." }, { status: 502 });
  }
}
