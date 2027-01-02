"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Plus, Pencil, Trash2, Search, Star, Eye, EyeOff, ExternalLink } from "lucide-react";
import { api } from "@/lib/client";
import { adminConfig } from "@/lib/adminConfig";
import { Badge, Confirm, Loading, Empty, Pager } from "./Bits";
import Img from "@/components/Img";
const PER = 8;
export default function ResourceList({ resource }) {
  const cfg = adminConfig[resource];
  const [list, setList] = useState(null), [q, setQ] = useState(""), [st, setSt] = useState("all"), [cat, setCat] = useState("all"), [page, setPage] = useState(1), [del, setDel] = useState(null), [busy, setBusy] = useState(false);
  const load = () => api(`/api/${resource}`).then(setList).catch((e) => { toast.error(e.message); setList([]); });
  useEffect(() => { load(); }, [resource]);
  const fk = cfg.filterKey, cats = useMemo(() => (cfg.filterOptions || [...new Set((list || []).map((p) => p[fk]))].filter(Boolean).map((c) => [c, c])), [list, cfg, fk]);
  const shown = useMemo(() => (list || []).filter((p) => (st === "all" || (st === "published" ? p.published : !p.published)) && (cat === "all" || p[fk] === cat) && `${p[cfg.titleKey]} ${cfg.sub.map((k) => p[k]).join(" ")}`.toLowerCase().includes(q.toLowerCase())), [list, q, st, cat, cfg, fk]);
  const pages = Math.max(1, Math.ceil(shown.length / PER)), cur = Math.min(page, pages);
  const toggle = async (p, k) => { try { await api(`/api/${resource}/${p._id}`, { method: "PUT", body: { [k]: !p[k] } }); toast.success("Saved"); load(); } catch (e) { toast.error(e.message); } };
  const remove = async () => { setBusy(true); try { await api(`/api/${resource}/${del._id}`, { method: "DELETE" }); toast.success(`${cfg.singular} deleted`); setDel(null); load(); } catch (e) { toast.error(e.message); } setBusy(false); };
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="font-display text-3xl font-extrabold">{cfg.title}</h1><Link href={`/admin/${resource}/new`} className="btn btn-brand"><Plus size={16} />Add {cfg.singular}</Link></div>
      <div className="flex flex-wrap gap-3"><label className="flex min-w-[200px] flex-1 items-center gap-2 rounded-full bg-white px-4 py-2.5"><Search size={16} className="text-steel" /><input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder={`Search ${cfg.title.toLowerCase()}`} aria-label="Search" className="w-full bg-transparent text-sm outline-none" /></label>
        <select aria-label="Status" className="field !w-auto" value={st} onChange={(e) => { setSt(e.target.value); setPage(1); }}><option value="all">All status</option><option value="published">Published</option><option value="draft">Draft</option></select>
        {fk && <select aria-label="Category" className="field !w-auto" value={cat} onChange={(e) => { setCat(e.target.value); setPage(1); }}><option value="all">All categories</option>{cats.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>}</div>
      {!list ? <Loading /> : !shown.length ? <Empty text={`No ${cfg.title.toLowerCase()} found.`} /> : (
        <div className="space-y-3">{shown.slice((cur - 1) * PER, cur * PER).map((p) => (
          <div key={p._id} className="flex flex-wrap items-center gap-4 rounded-3xl bg-white p-4">
            {cfg.thumb && <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-2xl bg-ink"><Img src={p[cfg.thumb]} alt="" sizes="100px" /></div>}
            <div className="min-w-[180px] flex-1"><p className="font-semibold">{p[cfg.titleKey]}</p><p className="text-sm text-steel">{cfg.sub.map((k) => (k === fk && cfg.filterOptions ? cfg.filterOptions.find(([v]) => v === p[k])?.[1] : p[k])).filter(Boolean).join(" - ")}</p>
              <div className="mt-1 flex flex-wrap gap-2"><Badge s={p.published ? "published" : "draft"} />{cfg.flags.includes("featured") && p.featured && <span className="badge bg-brand/15 text-brand-deep">featured</span>}{cfg.flags.includes("popular") && p.popular && <span className="badge bg-brand/15 text-brand-deep">most chosen</span>}</div></div>
            <div className="flex flex-wrap gap-2">
              <button title={p.published ? "Unpublish" : "Publish"} aria-label="Publish or unpublish" onClick={() => toggle(p, "published")} className="btn btn-light border border-line">{p.published ? <EyeOff size={15} /> : <Eye size={15} />}</button>
              {["featured", "popular"].filter((k) => cfg.flags.includes(k)).map((k) => <button key={k} title={k} aria-label={`Toggle ${k}`} onClick={() => toggle(p, k)} className="btn btn-light border border-line"><Star size={15} className={p[k] ? "fill-brand text-brand" : ""} /></button>)}
              {p.published && p.slug && cfg.publicPath && <a href={`${cfg.publicPath}/${p.slug}`} target="_blank" rel="noopener noreferrer" aria-label="View on website" className="btn btn-light border border-line"><ExternalLink size={15} /></a>}
              <Link href={`/admin/${resource}/${p._id}`} className="btn btn-dark"><Pencil size={15} />Edit</Link>
              <button onClick={() => setDel(p)} aria-label="Delete" className="btn bg-red-600 text-white"><Trash2 size={15} /></button></div>
          </div>))}</div>)}
      <Pager page={cur} pages={pages} set={setPage} />
      {del && <Confirm text={`Delete "${del[cfg.titleKey]}"? This also removes its uploaded images.`} busy={busy} onYes={remove} onNo={() => setDel(null)} />}
    </div>
  );
}
