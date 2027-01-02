import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { resources } from "@/lib/resourcesServer";
import { handle, json, http, needAdmin, refreshSite } from "@/lib/api";
import { destroyImages } from "@/lib/cloudinary";
async function find(params) {
  const { resource, id } = await params;
  const r = resources[resource];
  if (!r || !mongoose.isValidObjectId(id)) throw http(404, "Not found");
  await connectDB();
  const doc = await r.Model.findById(id);
  if (!doc) throw http(404, "Not found");
  return { r, doc };
}
export const GET = handle(async (_req, { params }) => { await needAdmin(); return json((await find(params)).doc); });
export const PUT = handle(async (req, { params }) => {
  await needAdmin();
  const { r, doc } = await find(params);
  const d = r.schema.partial().parse(await req.json()); // slug never changes, so Google links do not break
  const old = r.images(doc.toObject());
  doc.set(d); await doc.save();
  const keep = new Set(r.images(doc.toObject()));
  await destroyImages(old.filter((u) => u && !keep.has(u)));
  refreshSite();
  return json(doc);
});
export const DELETE = handle(async (_req, { params }) => {
  await needAdmin();
  const { r, doc } = await find(params);
  await destroyImages(r.images(doc.toObject()));
  await doc.deleteOne(); refreshSite();
  return json({ ok: true });
});
