import { connectDB } from "@/lib/db";
import { resources } from "@/lib/resourcesServer";
import { handle, json, http, needAdmin, refreshSite } from "@/lib/api";
import { slugify } from "@/lib/utils";
const pick = (name) => { const r = resources[name]; if (!r) throw http(404, "Not found"); return r; };
export const GET = handle(async (_req, { params }) => {
  const r = pick((await params).resource); await needAdmin(); await connectDB();
  return json(await r.Model.find().sort(r.sort).lean());
});
export const POST = handle(async (req, { params }) => {
  const r = pick((await params).resource); await needAdmin();
  const d = r.schema.parse(await req.json()); await connectDB();
  if (r.slugFrom) { const base = slugify(d[r.slugFrom]); let slug = base, n = 2; while (await r.Model.exists({ slug })) slug = `${base}-${n++}`; d.slug = slug; }
  const doc = await r.Model.create(d); refreshSite();
  return json(doc, 201);
});
