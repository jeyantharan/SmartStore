import "server-only";
import mongoose from "mongoose";
import { env, requireEnv } from "./env";

type Cache = { conn: typeof mongoose | null; promise: Promise<typeof mongoose> | null };

// Reuse one connection across hot reloads in development and across requests in production.
const globalForMongoose = globalThis as typeof globalThis & { __mongoose?: Cache };
const cache: Cache = (globalForMongoose.__mongoose ??= { conn: null, promise: null });

export async function connectDB() {
  if (cache.conn) return cache.conn;
  cache.promise ??= mongoose.connect(requireEnv("MONGODB_URI"), {
    dbName: env("MONGODB_DB") ?? "smartstore",
    serverSelectionTimeoutMS: 10_000,
    bufferCommands: false,
  });
  try {
    cache.conn = await cache.promise;
  } catch (error) {
    cache.promise = null;
    throw error;
  }
  return cache.conn;
}
