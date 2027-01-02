import { cookies } from "next/headers";
import { handle, json } from "@/lib/api";
export const POST = handle(async () => { (await cookies()).delete("admin_token"); return json({ ok: true }); });
