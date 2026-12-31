import "server-only";
import { Schema, model, models, type InferSchemaType, type Model, type Types } from "mongoose";
import { CATEGORY_SLUGS } from "@/data/categories";
import { PRODUCT_TAGS } from "@/data/products";

const ImageSchema = new Schema(
  {
    url: { type: String, required: true },
    /** Cloudinary public id; empty for images that are not stored in Cloudinary. */
    publicId: { type: String, default: "" },
    width: Number,
    height: Number,
  },
  { _id: false },
);

const ColorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 40 },
    hex: { type: String, required: true, match: /^#[0-9a-fA-F]{6}$/ },
  },
  { _id: false },
);

const ProductSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, enum: CATEGORY_SLUGS },
    price: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, min: 0 },
    images: { type: [ImageSchema], default: [] },
    sizes: { type: [String], default: [] },
    colors: { type: [ColorSchema], default: [] },
    tags: { type: [{ type: String, enum: PRODUCT_TAGS }], default: [] },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    reviews: { type: Number, min: 0, default: 0 },
    description: { type: String, default: "", maxlength: 4000 },
    details: { type: [String], default: [] },
    /** Hidden from the shop when false. */
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export type ProductDoc = InferSchemaType<typeof ProductSchema> & {
  _id: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
};

export const ProductModel: Model<InferSchemaType<typeof ProductSchema>> =
  (models.Product as Model<InferSchemaType<typeof ProductSchema>>) ?? model("Product", ProductSchema);
