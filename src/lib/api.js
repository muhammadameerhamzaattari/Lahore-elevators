import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdmin } from "./auth";
export const json = (d, s = 200) => NextResponse.json(d, { status: s });
export const http = (status, message) => Object.assign(new Error(message), { status });
export async function needAdmin() { const a = await getAdmin(); if (!a) throw http(401, "Please login again"); return a; }
export const refreshSite = () => revalidatePath("/", "layout");
// Wraps every API route: catches errors and returns short, safe messages
export const handle = (fn) => async (req, ctx) => {
  try { return await fn(req, ctx); } catch (e) {
    if (e.status) return json({ error: e.message }, e.status);
    if (e.name === "ZodError") { const i = e.issues[0]; return json({ error: `${i.path.join(".") || "Form"}: ${i.message}` }, 400); }
    console.error(e);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
};
const hits = new Map();
// Simple rate limit (per server). Returns false when too many requests.
export function limit(key, max, ms) {
  const now = Date.now(), arr = (hits.get(key) || []).filter((t) => now - t < ms);
  if (arr.length >= max) { hits.set(key, arr); return false; }
  arr.push(now); hits.set(key, arr); return true;
}
export const ip = (req) => req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
