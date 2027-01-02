import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import Admin from "@/models/Admin";
import { handle, json, http, needAdmin } from "@/lib/api";
import { profileSchema } from "@/lib/validation";
export const GET = handle(async () => {
  const me = await needAdmin(); await connectDB();
  const a = await Admin.findById(me.id).select("name email createdAt").lean();
  if (!a) throw http(404, "Admin not found");
  return json({ name: a.name, email: a.email });
});
export const PUT = handle(async (req) => {
  const me = await needAdmin();
  const d = profileSchema.parse(await req.json());
  await connectDB();
  const a = await Admin.findById(me.id);
  if (!a) throw http(404, "Admin not found");
  if (d.name) a.name = d.name;
  if (d.newPassword) {
    if (!d.currentPassword || !(await bcrypt.compare(d.currentPassword, a.password))) throw http(400, "Current password is wrong");
    a.password = await bcrypt.hash(d.newPassword, 12);
  }
  await a.save();
  return json({ ok: true });
});
