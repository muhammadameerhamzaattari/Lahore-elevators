import { connectDB } from "@/lib/db";
import WebsiteSetting from "@/models/WebsiteSetting";
import { handle, json, needAdmin, refreshSite } from "@/lib/api";
import { settingsSchema } from "@/lib/validation";
import { defaults } from "@/lib/settings";
export const GET = handle(async () => { await needAdmin(); await connectDB(); const s = await WebsiteSetting.findOne({ key: "main" }).lean(); return json({ ...defaults, ...(s || {}) }); });
export const PUT = handle(async (req) => {
  await needAdmin();
  const d = settingsSchema.parse(await req.json()); await connectDB();
  const s = await WebsiteSetting.findOneAndUpdate({ key: "main" }, { $set: d, $setOnInsert: { key: "main" } }, { upsert: true, new: true });
  refreshSite();
  return json(s);
});
