import { connectDB } from "@/lib/db";
import Message from "@/models/ContactMessage";
import { handle, json, needAdmin, limit, ip } from "@/lib/api";
import { messageSchema } from "@/lib/validation";
export const GET = handle(async () => { await needAdmin(); await connectDB(); return json(await Message.find().sort({ createdAt: -1 }).lean()); });
export const POST = handle(async (req) => {
  if (!limit(`msg:${ip(req)}`, 5, 60 * 60 * 1000)) return json({ error: "Too many messages. Please try again later." }, 429);
  const { website, ...d } = messageSchema.parse(await req.json());
  if (website) return json({ ok: true }); // spam trap
  await connectDB();
  await Message.create(d);
  return json({ ok: true }, 201);
});
