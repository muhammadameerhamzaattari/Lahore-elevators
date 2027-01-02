"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { ProjectCard } from "./Ui";
export default function ProjectsExplorer({ projects }) {
  const cats = ["All", ...new Set(projects.map((p) => p.category))];
  const [cat, setCat] = useState("All"), [q, setQ] = useState(""), [n, setN] = useState(6);
  const list = useMemo(() => projects.filter((p) => (cat === "All" || p.category === cat) && `${p.title} ${p.location} ${p.short}`.toLowerCase().includes(q.toLowerCase())), [projects, cat, q]);
  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">{cats.map((c) => <button key={c} onClick={() => { setCat(c); setN(6); }} className={`rounded-full px-4 py-2 text-sm font-medium transition ${cat === c ? "bg-brand text-white" : "bg-white hover:bg-ink hover:text-white"}`}>{c}</button>)}</div>
        <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2.5 lg:w-80"><Search size={16} className="text-steel" /><input value={q} onChange={(e) => { setQ(e.target.value); setN(6); }} placeholder="Search projects" aria-label="Search projects" className="w-full bg-transparent text-sm outline-none" /></label>
      </div>
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.slice(0, n).map((p) => <motion.div layout key={p.slug} initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.5 }}><ProjectCard p={p} /></motion.div>)}
        </AnimatePresence>
      </motion.div>
      {!list.length && <p className="rounded-3xl bg-white p-10 text-center text-steel">No projects found. Try another word or category.</p>}
      {list.length > n && <div className="mt-10 text-center"><button className="btn btn-dark" onClick={() => setN(n + 6)}>Load More</button></div>}
    </div>
  );
}
