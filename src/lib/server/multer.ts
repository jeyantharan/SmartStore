import "server-only";
import multer from "multer";
import { Readable } from "node:stream";
import type { ReadableStream as NodeReadableStream } from "node:stream/web";

export const MAX_IMAGE_MB = 5;
export const MAX_IMAGES_PER_REQUEST = 6;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];

export class UploadError extends Error {}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_MB * 1024 * 1024, files: MAX_IMAGES_PER_REQUEST },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_TYPES.includes(file.mimetype)) cb(null, true);
    else cb(new UploadError(`"${file.originalname}" is not a JPG, PNG, WebP, AVIF or GIF image.`));
  },
}).array("images", MAX_IMAGES_PER_REQUEST);

/**
 * Runs multer on a Route Handler request. Multer is Express middleware that expects a Node
 * request stream, so the Web Request body is wrapped in a Node Readable with the same headers.
 */
export function parseImages(request: Request): Promise<Express.Multer.File[]> {
  if (!request.body) return Promise.resolve([]);
  const stream = Readable.fromWeb(request.body as unknown as NodeReadableStream);
  const req = Object.assign(stream, {
    headers: Object.fromEntries(request.headers.entries()),
    method: request.method,
    url: new URL(request.url).pathname,
  });
  return new Promise((resolve, reject) => {
    upload(req as never, {} as never, (error: unknown) => {
      if (error instanceof multer.MulterError) {
        const message =
          error.code === "LIMIT_FILE_SIZE"
            ? `Each image must be ${MAX_IMAGE_MB} MB or smaller.`
            : error.code === "LIMIT_FILE_COUNT" || error.code === "LIMIT_UNEXPECTED_FILE"
              ? `Upload up to ${MAX_IMAGES_PER_REQUEST} images at a time, in the "images" field.`
              : error.message;
        return reject(new UploadError(message));
      }
      if (error) return reject(error);
      resolve((req as unknown as { files?: Express.Multer.File[] }).files ?? []);
    });
  });
}
