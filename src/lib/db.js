import mongoose from "mongoose";
const cache = globalThis._mongo || (globalThis._mongo = { conn: null, promise: null });
export async function connectDB() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set in .env.local");
  if (cache.conn) return cache.conn;
  try {
    cache.promise ||= mongoose.connect(process.env.MONGODB_URI, { bufferCommands: false, serverSelectionTimeoutMS: 8000 });
    cache.conn = await cache.promise;
  } catch (e) { cache.promise = null; throw e; }
  return cache.conn;
}
