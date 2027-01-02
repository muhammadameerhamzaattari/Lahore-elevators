import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import Message from "@/models/ContactMessage";
import Review from "@/models/Review";
import AdminShell from "@/components/admin/AdminShell";
export const dynamic = "force-dynamic";
export default async function PanelLayout({ children }) {
  const admin = await getAdmin(); // checked again on the server, not only in middleware
  if (!admin) redirect("/admin/login");
  let unread = 0, pending = 0;
  try { await connectDB(); [unread, pending] = await Promise.all([Message.countDocuments({ status: "new" }), Review.countDocuments({ status: "pending" })]); } catch {}
  return <AdminShell name={admin.name || "Admin"} unread={unread} pending={pending}>{children}</AdminShell>;
}
