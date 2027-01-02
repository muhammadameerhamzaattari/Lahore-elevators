import Link from "next/link";
import { FolderKanban, Eye, FilePen, Wrench, ArrowUpDown, Inbox, Mail, Star, Clock, CalendarCheck, Plus } from "lucide-react";
import { connectDB } from "@/lib/db";
import Project from "@/models/Project";
import Service from "@/models/Service";
import ElevatorSolution from "@/models/ElevatorSolution";
import MaintenancePlan from "@/models/MaintenancePlan";
import ContactMessage from "@/models/ContactMessage";
import Review from "@/models/Review";
import { fmtDate } from "@/lib/client";
export default async function Dashboard() {
  let s, latest = [], err = "";
  try {
    await connectDB();
    const c = await Promise.all([Project.countDocuments(), Project.countDocuments({ published: true }), Service.countDocuments(), ElevatorSolution.countDocuments(), MaintenancePlan.countDocuments(), ContactMessage.countDocuments(), ContactMessage.countDocuments({ status: "new" }), Review.countDocuments(), Review.countDocuments({ status: "pending" })]);
    s = [["Total Projects", c[0], FolderKanban], ["Published Projects", c[1], Eye], ["Draft Projects", c[0] - c[1], FilePen], ["Total Services", c[2], Wrench], ["Elevator Solutions", c[3], ArrowUpDown], ["Maintenance Plans", c[4], CalendarCheck], ["Total Messages", c[5], Inbox], ["Unread Messages", c[6], Mail], ["Total Reviews", c[7], Star], ["Pending Reviews", c[8], Clock]];
    latest = await ContactMessage.find().sort({ createdAt: -1 }).limit(5).lean();
  } catch { err = "Cannot connect to the database. Check MONGODB_URI in .env.local."; }
  return (
    <div className="space-y-8">
      <h1 className="font-display text-3xl font-extrabold">Dashboard</h1>
      {err ? <p className="rounded-2xl bg-red-50 p-5 text-red-700">{err}</p> : (
        <>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">{s.map(([t, v, I]) => <div key={t} className="rounded-3xl bg-white p-5"><I className="text-brand" size={22} /><p className="font-display mt-3 text-4xl font-extrabold">{v}</p><p className="text-sm text-steel">{t}</p></div>)}</div>
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-6"><div className="mb-3 flex items-center justify-between"><h2 className="font-display text-xl font-bold">Latest Messages</h2><Link href="/admin/messages" className="text-sm font-semibold text-brand">View all</Link></div>
              {latest.length ? latest.map((m) => <div key={String(m._id)} className="flex items-center justify-between gap-3 border-t border-line py-3 text-sm"><span className="min-w-0"><b>{m.name}</b> <span className="text-steel">{m.city}</span><span className="block truncate text-steel">{m.message}</span></span><span className="shrink-0 text-xs text-steel">{fmtDate(m.createdAt)}</span></div>) : <p className="text-sm text-steel">No messages yet.</p>}</div>
            <div className="rounded-3xl bg-white p-6"><h2 className="font-display text-xl font-bold">Quick Actions</h2><div className="mt-4 flex flex-col gap-3"><Link href="/admin/projects/new" className="btn btn-brand"><Plus size={16} />Add New Project</Link><Link href="/admin/reviews" className="btn btn-dark">Check Reviews</Link><Link href="/admin/messages" className="btn btn-dark">Open Messages</Link><Link href="/admin/settings" className="btn btn-dark">Website Settings</Link></div></div>
          </div>
        </>)}
    </div>
  );
}
