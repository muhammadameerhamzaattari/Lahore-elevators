"use client";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Search, Trash2, Phone, Mail, MapPin, Wrench, MessageCircle } from "lucide-react";
import { api, fmtDate } from "@/lib/client";
import { Badge, Confirm, Loading, Empty, Modal, Pager } from "./Bits";
const PER = 10, STATUS = ["new", "read", "in-progress", "completed", "archived"];
export default function MessagesAdmin() {
  const [list, setList] = useState(null), [q, setQ] = useState(""), [st, setSt] = useState("all"), [from, setFrom] = useState(""), [page, setPage] = useState(1), [open, setOpen] = useState(null), [del, setDel] = useState(null), [busy, setBusy] = useState(false);
  const load = () => api("/api/messages").then(setList).catch((e) => { toast.error(e.message); setList([]); });
  useEffect(() => { load(); }, []);
  const shown = useMemo(() => (list || []).filter((m) => (st === "all" || m.status === st) && (!from || new Date(m.createdAt) >= new Date(from)) && `${m.name} ${m.phone} ${m.email} ${m.message} ${m.service} ${m.city}`.toLowerCase().includes(q.toLowerCase())), [list, q, st, from]);
  const pages = Math.max(1, Math.ceil(shown.length / PER)), cur = Math.min(page, pages);
  const setStatus = async (m, status) => { try { const u = await api(`/api/messages/${m._id}`, { method: "PUT", body: { status } }); setOpen((o) => (o && o._id === m._id ? u : o)); load(); } catch (e) { toast.error(e.message); } };
  const view = (m) => { setOpen(m); if (m.status === "new") setStatus(m, "read"); };
  const remove = async () => { setBusy(true); try { await api(`/api/messages/${del._id}`, { method: "DELETE" }); toast.success("Message deleted"); setDel(null); setOpen(null); load(); } catch (e) { toast.error(e.message); } setBusy(false); };
  return (
    <div className="space-y-5">
      <h1 className="font-display text-3xl font-bold">Messages</h1>
      <div className="flex flex-wrap gap-3"><label className="flex min-w-[200px] flex-1 items-center gap-2 rounded-full bg-white px-4 py-2.5"><Search size={16} className="text-steel" /><input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Search messages" aria-label="Search messages" className="w-full bg-transparent text-sm outline-none" /></label>
        <select aria-label="Status" className="field !w-auto" value={st} onChange={(e) => { setSt(e.target.value); setPage(1); }}><option value="all">All status</option>{STATUS.map((s) => <option key={s}>{s}</option>)}</select>
        <input type="date" aria-label="From date" className="field !w-auto" value={from} onChange={(e) => { setFrom(e.target.value); setPage(1); }} /></div>
      {!list ? <Loading /> : !shown.length ? <Empty text="No messages found." /> : <div className="space-y-3">{shown.slice((cur - 1) * PER, cur * PER).map((m) => (
        <button key={m._id} onClick={() => view(m)} className={`block w-full rounded-3xl bg-white p-5 text-left transition hover:shadow-lg ${m.status === "new" ? "border-l-4 border-brand" : ""}`}>
          <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold">{m.name} <span className="font-normal text-steel">- {m.phone}</span></p><div className="flex items-center gap-3"><Badge s={m.status} /><span className="text-xs text-steel">{fmtDate(m.createdAt)}</span></div></div>
          <p className="mt-1 text-sm text-steel">{m.service && <b className="text-ink">{m.service}: </b>}<span className="line-clamp-1">{m.message}</span></p></button>))}</div>}
      <Pager page={cur} pages={pages} set={setPage} />
      {open && <Modal wide title="Message Details" onClose={() => setOpen(null)}>
        <div className="space-y-3 text-sm"><p className="flex items-center gap-2"><b className="text-lg">{open.name}</b><Badge s={open.status} /></p>
          <p className="flex items-center gap-2"><Phone size={15} className="text-brand" /><a className="hover:text-brand" href={`tel:${open.phone}`}>{open.phone}</a></p>
          {open.email && <p className="flex items-center gap-2"><Mail size={15} className="text-brand" /><a className="break-all hover:text-brand" href={`mailto:${open.email}`}>{open.email}</a></p>}
          {open.service && <p className="flex items-center gap-2"><Wrench size={15} className="text-brand" />{open.service}</p>}
          {(open.elevatorType || open.buildingType) && <p className="text-steel">{[open.elevatorType && `Elevator: ${open.elevatorType}`, open.buildingType && `Building: ${open.buildingType}`].filter(Boolean).join(" | ")}</p>}
          {open.city && <p className="flex items-center gap-2"><MapPin size={15} className="text-brand" />{open.city}</p>}
          <p className="whitespace-pre-wrap rounded-2xl bg-soft p-4">{open.message}</p><p className="text-xs text-steel">Received {fmtDate(open.createdAt)}</p></div>
        <div className="mt-5 flex flex-wrap items-center gap-3"><select aria-label="Change status" className="field !w-auto" value={open.status} onChange={(e) => setStatus(open, e.target.value)}>{STATUS.map((s) => <option key={s}>{s}</option>)}</select>
          <a className="btn bg-green-600 text-white" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${open.phone.replace(/\D/g, "").replace(/^0/, "92")}`}><MessageCircle size={15} />WhatsApp</a>
          <button className="btn btn-light border border-line" onClick={() => setStatus(open, "new")}>Mark as unread</button><button className="btn bg-red-600 text-white" onClick={() => setDel(open)}><Trash2 size={15} />Delete</button></div></Modal>}
      {del && <Confirm text={`Delete the message from ${del.name}?`} busy={busy} onYes={remove} onNo={() => setDel(null)} />}
    </div>
  );
}
