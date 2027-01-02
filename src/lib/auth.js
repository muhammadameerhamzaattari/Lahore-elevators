import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const key = () => new TextEncoder().encode(process.env.JWT_SECRET || "");
export const signToken = (payload) => new SignJWT(payload).setProtectedHeader({ alg: "HS256" }).setExpirationTime("7d").sign(key());
export async function verifyToken(t) {
  if (!process.env.JWT_SECRET) return null;
  try { return (await jwtVerify(t, key())).payload; } catch { return null; }
}
// Reads the secure login cookie on the server. Returns the admin or null.
export async function getAdmin() {
  const t = (await cookies()).get("admin_token")?.value;
  return t ? verifyToken(t) : null;
}
