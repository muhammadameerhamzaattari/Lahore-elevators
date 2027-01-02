"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import { LayoutDashboard, FolderKanban, Wrench, ArrowUpDown, CalendarCheck, Star, Inbox, Settings, UserCog, LogOut, Menu, X, ExternalLink } from "lucide-react";
import { api } from "@/lib/client";
export default function AdminShell({ name, unread, pending, children }) {
  const path = usePathname(), [open, setOpen] = useState(false);
  const links = [["Dashboard", "/admin", LayoutDashboard], ["Projects", "/admin/projects", FolderKanban], ["Services", "/admin/services", Wrench], ["Elevators", "/admin/elevators", ArrowUpDown], ["Maintenance", "/admin/maintenance", CalendarCheck], ["Client Reviews", "/admin/reviews", Star, pending], ["Messages", "/admin/messages", Inbox, unread], ["Settings", "/admin/settings", Settings], ["Profile", "/admin/profile", UserCog]];
  const on = (h) => (h === "/admin" ? path === h : path.startsWith(h));
  const logout = async () => { try { await api("/api/auth/logout", { method: "POST" }); } catch {} toast.success("Logged out"); window.location.assign("/admin/login"); };
  const nav = (
    <>
      <p className="mb-8 flex items-center gap-2 font-display text-xl font-bold text-white"><ArrowUpDown className="text-brand" />Lahore Admin</p>
      <nav className="space-y-1" aria-label="Admin">{links.map(([t, h, I, n]) => <Link key={h} href={h} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${on(h) ? "bg-brand text-white" : "text-white/70 hover:bg-white/10"}`}><I size={18} />{t}{n > 0 && <span className="ml-auto rounded-full bg-white px-2 text-xs font-bold text-brand">{n}</span>}</Link>)}</nav>
      <div className="mt-auto space-y-2 pt-8"><a href="/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/70 hover:bg-white/10"><ExternalLink size={18} />View Website</a><button onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/70 hover:bg-white/10"><LogOut size={18} />Logout</button></div>
    </>
  );
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-ink p-5 lg:flex">{nav}</aside>
      {open && <div className="fixed inset-0 z-50 flex bg-black/60 lg:hidden" onClick={() => setOpen(false)}><aside className="flex h-full w-72 flex-col bg-ink p-5" onClick={(e) => e.stopPropagation()}><button className="mb-2 self-end text-white" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>{nav}</aside></div>}
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-white/90 px-4 py-3 backdrop-blur sm:px-8"><button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button><p className="text-sm text-steel">Welcome, <b className="text-ink">{name}</b></p></header>
        <main className="p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
