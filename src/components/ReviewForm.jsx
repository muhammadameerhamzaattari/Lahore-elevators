"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { Star, Send, CheckCircle2 } from "lucide-react";
import { api } from "@/lib/client";
export default function ReviewForm() {
  const [f, setF] = useState({ name: "", city: "", projectType: "", rating: 5, message: "", website: "" });
  const [busy, setBusy] = useState(false), [done, setDone] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault(); setBusy(true);
    try { await api("/api/reviews", { method: "POST", body: f }); setDone(true); toast.success("Thank you! Your review was sent."); }
    catch (err) { toast.error(err.message); }
    setBusy(false);
  };
  const c = "mt-1.5 w-full rounded-2xl border border-line bg-soft px-4 py-3.5 text-sm outline-none transition focus:border-brand focus:bg-white";
  if (done) return <div className="rounded-[28px] bg-white p-10 text-center shadow-xl"><CheckCircle2 className="mx-auto text-brand" size={44} /><h3 className="mt-4 font-display text-2xl uppercase">Thank you!</h3><p className="mt-2 text-stone">Your review was received. It will appear here after our team approves it.</p></div>;
  return (
    <form onSubmit={submit} className="space-y-4 rounded-[28px] bg-white p-6 shadow-xl sm:p-8">
      <label className="block text-sm font-medium">Your Name<input required minLength={2} maxLength={80} className={c} value={f.name} onChange={set("name")} /></label>
      <label className="block text-sm font-medium">City<input maxLength={60} placeholder="Example: Lahore" className={c} value={f.city} onChange={set("city")} /></label>
      <label className="block text-sm font-medium">Project Type<input maxLength={80} placeholder="Example: Home lift, Office lift, Hospital lift" className={c} value={f.projectType} onChange={set("projectType")} /></label>
      <div><p className="text-sm font-medium">Your Rating</p><div className="mt-2 flex gap-1" role="radiogroup" aria-label="Rating">{[1, 2, 3, 4, 5].map((i) => <button type="button" key={i} role="radio" aria-checked={f.rating === i} aria-label={`${i} stars`} onClick={() => setF({ ...f, rating: i })}><Star size={32} className={i <= f.rating ? "fill-brand text-brand" : "text-line"} /></button>)}</div></div>
      <label className="block text-sm font-medium">Your Review<textarea required minLength={10} maxLength={1000} rows={4} className={c} value={f.message} onChange={set("message")} /></label>
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" value={f.website} onChange={set("website")} />
      <button disabled={busy} className="btn btn-brand w-full"><Send size={16} />{busy ? "Sending..." : "Send Review"}</button>
    </form>
  );
}
