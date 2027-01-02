import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Review from "@/models/Review";
import { handle, json, http, needAdmin, refreshSite } from "@/lib/api";
import { adminReviewSchema } from "@/lib/validation";
async function find(params) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) throw http(404, "Review not found");
  await connectDB();
  const r = await Review.findById(id);
  if (!r) throw http(404, "Review not found");
  return r;
}
export const PUT = handle(async (req, { params }) => {
  await needAdmin();
  const r = await find(params);
  r.set(adminReviewSchema.partial().parse(await req.json())); await r.save();
  refreshSite();
  return json(r);
});
export const DELETE = handle(async (_req, { params }) => { await needAdmin(); const r = await find(params); await r.deleteOne(); refreshSite(); return json({ ok: true }); });
