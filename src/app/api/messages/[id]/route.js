import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import Message, { MESSAGE_STATUS } from "@/models/ContactMessage";
import { handle, json, http, needAdmin } from "@/lib/api";
async function find(params) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) throw http(404, "Message not found");
  await connectDB();
  const m = await Message.findById(id);
  if (!m) throw http(404, "Message not found");
  return m;
}
export const PUT = handle(async (req, { params }) => {
  await needAdmin();
  const m = await find(params);
  m.status = z.object({ status: z.enum(MESSAGE_STATUS) }).parse(await req.json()).status; await m.save();
  return json(m);
});
export const DELETE = handle(async (_req, { params }) => { await needAdmin(); const m = await find(params); await m.deleteOne(); return json({ ok: true }); });
