"use client";
import { X } from "lucide-react";
export function Modal({ title, onClose, children, wide }) {
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-[70] grid place-items-center bg-black/60 p-4" onClick={onClose}>
      <div className={`max-h-[90vh] w-full overflow-auto rounded-[24px] bg-white p-6 ${wide ? "max-w-2xl" : "max-w-md"}`} onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between"><h3 className="font-display text-2xl">{title}</h3><button onClick={onClose} aria-label="Close"><X size={20} /></button></div>{children}
      </div>
    </div>
  );
}
export const Confirm = ({ text, onYes, onNo, busy }) => (
  <Modal title="Are you sure?" onClose={onNo}><p className="text-steel">{text}</p><div className="mt-6 flex justify-end gap-3"><button className="btn btn-light border border-line" onClick={onNo}>Cancel</button><button disabled={busy} className="btn bg-red-600 text-white" onClick={onYes}>{busy ? "Deleting..." : "Yes, Delete"}</button></div></Modal>
);
const colors = { published: "bg-green-100 text-green-800", approved: "bg-green-100 text-green-800", completed: "bg-green-100 text-green-800", draft: "bg-gray-100 text-gray-700", pending: "bg-amber-100 text-amber-800", new: "bg-brand/15 text-brand-deep", read: "bg-gray-100 text-gray-700", "in-progress": "bg-blue-100 text-blue-800", rejected: "bg-red-100 text-red-700", archived: "bg-gray-200 text-gray-600" };
export const Badge = ({ s }) => <span className={`badge ${colors[s] || colors.read}`}>{s}</span>;
export const Loading = () => <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="h-20 animate-pulse rounded-3xl bg-white" />)}</div>;
export const Empty = ({ text }) => <p className="rounded-3xl bg-white p-10 text-center text-steel">{text}</p>;
export function Pager({ page, pages, set }) {
  if (pages <= 1) return null;
  return <div className="flex items-center justify-center gap-3 pt-4"><button disabled={page <= 1} onClick={() => set(page - 1)} className="btn btn-light border border-line disabled:opacity-40">Previous</button><span className="text-sm">Page {page} of {pages}</span><button disabled={page >= pages} onClick={() => set(page + 1)} className="btn btn-light border border-line disabled:opacity-40">Next</button></div>;
}
