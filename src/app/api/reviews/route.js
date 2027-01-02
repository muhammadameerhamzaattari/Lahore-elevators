import { connectDB } from "@/lib/db";
import Review from "@/models/Review";
import { getAdmin } from "@/lib/auth";
import { handle, json, needAdmin, limit, ip, refreshSite } from "@/lib/api";
import { publicReviewSchema, adminReviewSchema } from "@/lib/validation";
export const GET = handle(async (req) => {
  const all = new URL(req.url).searchParams.get("all");
  if (all) await needAdmin();
  await connectDB();
  return json(await Review.find(all ? {} : { status: "approved" }).sort({ createdAt: -1 }).lean());
});
export const POST = handle(async (req) => {
  const body = await req.json();
  const admin = await getAdmin();
  if (admin) { const d = adminReviewSchema.parse(body); await connectDB(); const r = await Review.create(d); refreshSite(); return json(r, 201); }
  if (!limit(`review:${ip(req)}`, 3, 60 * 60 * 1000)) return json({ error: "Too many reviews. Please try again later." }, 429);
  const { website, ...d } = publicReviewSchema.parse(body);
  if (website) return json({ ok: true }); // spam trap
  await connectDB();
  await Review.create({ ...d, status: "pending" }); // never public until the admin approves
  return json({ ok: true }, 201);
});
