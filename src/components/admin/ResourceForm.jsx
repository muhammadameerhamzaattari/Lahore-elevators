"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Upload, X, Save } from "lucide-react";
import { api } from "@/lib/client";
import { lines } from "@/lib/utils";
import { adminConfig } from "@/lib/adminConfig";
import Img from "@/components/Img";
async function upload(file) {
  const fd = new FormData(); fd.append("file", file);
  const r = await fetch("/api/upload", { method: "POST", body: fd });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || "Upload failed");
  return d.url;
}
const initValue = (fl, v) => (fl.type === "lines" ? (v || []).join("\n") : fl.type === "checkbox" ? v ?? fl.default ?? false : fl.type === "gallery" ? v || [] : v ?? fl.default ?? "");
// One form for projects, services, elevators, maintenance plans and website settings
export default function ResourceForm({ resource, initial, id }) {
  const cfg = adminConfig[resource], r = useRouter(), single = !!cfg.single, edit = single || !!id;
  const fields = cfg.sections.flatMap((s) => s.fields);
  const [f, setF] = useState(() => Object.fromEntries(fields.map((fl) => [fl.k, initValue(fl, initial?.[fl.k])])));
  const [busy, setBusy] = useState(false), [up, setUp] = useState(false);
  const set = (k, v) => setF((s) => ({ ...s, [k]: v }));
  const pick = async (fl, files) => {
    setUp(true);
    try {
      if (fl.type === "image") set(fl.k, await upload(files[0]));
      else { const g = [...f[fl.k]]; for (const file of Array.from(files).slice(0, 6 - g.length)) g.push(await upload(file)); set(fl.k, g); }
      toast.success("Image uploaded");
    } catch (e) { toast.error(e.message); }
    setUp(false);
  };
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    const body = Object.fromEntries(fields.map((fl) => [fl.k, fl.type === "lines" ? lines(f[fl.k]) : fl.type === "number" ? Number(f[fl.k] || 0) : fl.type === "gallery" ? f[fl.k].filter(Boolean) : f[fl.k]]));
    try {
      await api(single ? "/api/settings" : edit ? `/api/${resource}/${id}` : `/api/${resource}`, { method: edit ? "PUT" : "POST", body });
      toast.success(single ? "Settings saved" : edit ? `${cfg.singular} updated` : `${cfg.singular} added`);
      if (!single) { r.push(`/admin/${resource}`); r.refresh(); } else { r.refresh(); }
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  };
  const field = (fl) => {
    const common = { className: "field", value: f[fl.k], onChange: (e) => set(fl.k, e.target.value) };
    if (fl.type === "textarea" || fl.type === "lines") return <textarea rows={fl.rows || (fl.type === "lines" ? 4 : 3)} {...common} />;
    if (fl.type === "select") return <select {...common}><option value="">Choose...</option>{fl.options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>;
    if (fl.type === "number") return <input type="number" {...common} />;
    if (fl.type === "checkbox") return <label className="flex items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-brand" checked={!!f[fl.k]} onChange={(e) => set(fl.k, e.target.checked)} />{fl.label}</label>;
    if (fl.type === "image") return (
      <div><div className="flex flex-wrap items-center gap-4"><div className="relative h-28 w-44 overflow-hidden rounded-2xl bg-ink">{f[fl.k] ? <Img src={f[fl.k]} alt="Preview" sizes="200px" /> : <span className="grid h-full place-items-center text-xs text-white/60">No image</span>}</div>
        <label className="btn btn-dark cursor-pointer"><Upload size={15} />{up ? "Uploading..." : "Upload Image"}<input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" disabled={up} onChange={(e) => e.target.files[0] && pick(fl, e.target.files)} /></label>
        {f[fl.k] && <button type="button" className="btn btn-light border border-line" onClick={() => set(fl.k, "")}><X size={15} />Remove</button>}</div>
        <input className="field mt-3" placeholder="or paste an image link (https://...)" value={f[fl.k]} onChange={(e) => set(fl.k, e.target.value)} /></div>);
    if (fl.type === "gallery") return (
      <div><div className="grid grid-cols-3 gap-3 sm:grid-cols-6">{f[fl.k].map((g, i) => <div key={i} className="relative aspect-square overflow-hidden rounded-2xl bg-ink"><Img src={g} alt={`Gallery ${i + 1}`} sizes="120px" /><button type="button" aria-label="Remove photo" onClick={() => set(fl.k, f[fl.k].filter((_, j) => j !== i))} className="absolute right-1 top-1 grid h-6 w-6 place-items-center rounded-full bg-red-600 text-white"><X size={14} /></button></div>)}</div>
        {f[fl.k].length < 6 && <label className="btn btn-dark mt-3 cursor-pointer"><Upload size={15} />{up ? "Uploading..." : "Add Photos"}<input type="file" multiple accept="image/jpeg,image/png,image/webp" className="hidden" disabled={up} onChange={(e) => e.target.files.length && pick(fl, e.target.files)} /></label>}</div>);
    return <><input {...common} required={fl.required} list={fl.list ? `dl-${fl.k}` : undefined} />{fl.list && <datalist id={`dl-${fl.k}`}>{fl.list.map((x) => <option key={x} value={x} />)}</datalist>}</>;
  };
  return (
    <form onSubmit={submit} className="mx-auto max-w-4xl space-y-6">
      <h1 className="font-display text-3xl font-extrabold">{single ? cfg.title : edit ? `Edit ${cfg.singular}` : `Add New ${cfg.singular}`}</h1>
      {cfg.sections.map((sec) => (
        <section key={sec.title} className="space-y-4 rounded-3xl bg-white p-6"><h2 className="font-display text-xl font-bold text-brand">{sec.title}</h2>
          {sec.fields.map((fl) => <div key={fl.k}>{fl.type !== "checkbox" && <span className="lbl">{fl.label}{fl.hint && <span className="font-normal text-steel"> ({fl.hint})</span>}</span>}{field(fl)}</div>)}</section>))}
      <button disabled={busy || up} className="btn btn-brand"><Save size={16} />{busy ? "Saving..." : edit ? "Save Changes" : `Add ${cfg.singular}`}</button>
    </form>
  );
}
