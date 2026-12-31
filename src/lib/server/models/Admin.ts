import "server-only";
import { Schema, model, models, type Model } from "mongoose";

/**
 * Admin users, stored in the existing "admin" collection (created by the owner in MongoDB).
 * password may be plain text or a bcrypt hash ($2a$/$2b$/$2y$...); both are accepted.
 */
const AdminSchema = new Schema(
  {
    username: { type: String, required: true, trim: true },
    password: { type: String, required: true },
  },
  { collection: "admin", strict: false },
);

export type AdminDoc = { username: string; password: string };

export const AdminModel: Model<AdminDoc> = (models.Admin as Model<AdminDoc>) ?? model<AdminDoc>("Admin", AdminSchema);
