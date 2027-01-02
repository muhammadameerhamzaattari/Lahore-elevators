"use client";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Check, X, Pencil, Trash2, Star } from "lucide-react";
import { api, fmtDate } from "@/lib/client";
import { Badge, Confirm, Loading, Empty, Modal, Pager } from "./Bits";
import { Stars } from "@/components/Ui";
const PER = 8, blank = { name: "", city: "", projectType: "", rating: 5, message: "", status: "approved" };
export default function ReviewsAdmin() {
  const [list, setList] = useState(null), [st, setSt] = useState("all"), [rt, setRt] = useState("all"), [page, setPage] = useState(1), [edit, setEdit] = useState(null), [del, setDel] = useState(null), [busy, setBusy] = useState(false);
  const load = () => api("/api/reviews?all=1").then(setList).catch((e) => { toast.error(e.message); setList([]); });
  useEffect(() => { load(); }, []);
  const shown = useMemo(() => (list || []).filter((r) => (st === "all" || r.status === st) && (rt === "all" || r.rating === Number(rt))), [list, st, rt]);
  const pages = Math.max(1, Math.ceil(shown.length / PER)), cur = Math.min(page, pages);
  const setStatus = async (r, status) => { try { await api(`/api/reviews/${r._id}`, { method: "PUT", body: { status } }); toast.success(status === "approved" ? "Review approved" : "Review rejected"); load(); } catch (e) { toast.error(e.message); } };
  const save = async (e) => {
    e.preventDefault(); setBusy(true);
    const { _id, createdAt, updatedAt, __v, ...body } = edit;
    try { await api(_id ? `/api/reviews/${_id}` : "/api/reviews", { method: _id ? "PUT" : "POST", body }); toast.success("Review saved"); setEdit(null); load(); } catch (err) { toast.error(err.message); }
    setBusy(false);
  };
  const remove = async () => { setBusy(true); try { await api(`/api/reviews/${del._id}`, { method: "DELETE" }); toast.success("Review deleted"); setDel(null); load(); } catch (e) { toast.error(e.message); } setBusy(false); };
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="font-display text-3xl font-bold">Client Reviews</h1><button className="btn btn-brand" onClick={() => setEdit({ ...blank })}><Plus size={16} />Add Review</button></div>
      <div className="flex flex-wrap gap-3"><select aria-label="Status" className="field !w-auto" value={st} onChange={(e) => { setSt(e.target.value); setPage(1); }}><option value="all">All status</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option></select>
        <select aria-label="Rating" className="field !w-auto" value={rt} onChange={(e) => { setRt(e.target.value); setPage(1); }}><option value="all">All ratings</option>{[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} stars</option>)}</select></div>
      {!list ? <Loading /> : !shown.length ? <Empty text="No reviews found." /> : <div className="space-y-3">{shown.slice((cur - 1) * PER, cur * PER).map((r) => (
        <div key={r._id} className="rounded-3xl bg-white p-5">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><p className="font-semibold">{r.name} <span className="font-normal text-steel">{[r.projectType, r.city].filter(Boolean).join(" - ")}</span></p><div className="mt-1 flex items-center gap-3"><Stars n={r.rating} size={16} /><Badge s={r.status} /><span className="text-xs text-steel">{fmtDate(r.createdAt)}</span></div></div>
            <div className="flex flex-wrap gap-2">{r.status !== "approved" && <button className="btn bg-green-600 text-white" onClick={() => setStatus(r, "approved")}><Check size={15} />Approve</button>}{r.status !== "rejected" && <button className="btn bg-amber-500 text-white" onClick={() => setStatus(r, "rejected")}><X size={15} />Reject</button>}
              <button aria-label="Edit review" className="btn btn-dark" onClick={() => setEdit(r)}><Pencil size={15} /></button><button aria-label="Delete review" className="btn bg-red-600 text-white" onClick={() => setDel(r)}><Trash2 size={15} /></button></div></div>
          <p className="mt-3 text-steel">{r.message}</p>
        </div>))}</div>}
      <Pager page={cur} pages={pages} set={setPage} />
      {edit && <Modal title={edit._id ? "Edit Review" : "Add Review"} onClose={() => setEdit(null)}><form onSubmit={save} className="space-y-3">
        <label className="block"><span className="lbl">Client Name</span><input required className="field" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></label>
        <label className="block"><span className="lbl">City</span><input className="field" value={edit.city || ""} onChange={(e) => setEdit({ ...edit, city: e.target.value })} /></label>
        <label className="block"><span className="lbl">Project Type</span><input className="field" value={edit.projectType} onChange={(e) => setEdit({ ...edit, projectType: e.target.value })} /></label>
        <div><span className="lbl">Rating</span><div className="flex gap-1">{[1, 2, 3, 4, 5].map((i) => <button type="button" key={i} aria-label={`${i} stars`} onClick={() => setEdit({ ...edit, rating: i })}><Star size={28} className={i <= edit.rating ? "fill-brand text-brand" : "text-line"} /></button>)}</div></div>
        <label className="block"><span className="lbl">Review</span><textarea required minLength={10} rows={4} className="field" value={edit.message} onChange={(e) => setEdit({ ...edit, message: e.target.value })} /></label>
        <label className="block"><span className="lbl">Status</span><select className="field" value={edit.status} onChange={(e) => setEdit({ ...edit, status: e.target.value })}><option value="pending">Pending</option><option value="approved">Approved (shown on website)</option><option value="rejected">Rejected</option></select></label>
        <button disabled={busy} className="btn btn-brand w-full">{busy ? "Saving..." : "Save Review"}</button></form></Modal>}
      {del && <Confirm text={`Delete the review from ${del.name}?`} busy={busy} onYes={remove} onNo={() => setDel(null)} />}
    </div>
  );
}
