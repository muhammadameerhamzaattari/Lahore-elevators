import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import Admin from "@/models/Admin";
import { signToken } from "@/lib/auth";
import { handle, json, http, limit, ip } from "@/lib/api";
import { loginSchema } from "@/lib/validation";
export const POST = handle(async (req) => {
  if (!limit(`login:${ip(req)}`, 5, 15 * 60 * 1000)) throw http(429, "Too many tries. Please wait 15 minutes.");
  if (!process.env.JWT_SECRET) throw http(500, "JWT_SECRET is missing in .env.local");
  const { email, password } = loginSchema.parse(await req.json());
  await connectDB();
  const admin = await Admin.findOne({ email: email.toLowerCase() });
  const ok = admin && (await bcrypt.compare(password, admin.password));
  if (!ok) throw http(401, "Email or password is wrong");
  const token = await signToken({ id: String(admin._id), email: admin.email, name: admin.name });
  (await cookies()).set("admin_token", token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7 });
  return json({ ok: true });
});
