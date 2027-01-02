"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./Motion";
// Animated question and answer accordion
export default function Faq({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map(([q, a], i) => (
        <Reveal key={q} from={i % 2 ? "right" : "left"}>
          <div className={`rounded-3xl border bg-white transition ${open === i ? "border-brand shadow-lg" : "border-line"}`}>
            <h3><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 p-5 text-left font-display text-base font-bold sm:p-6 sm:text-lg"><span>{q}</span><motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-white"><Plus size={18} /></motion.span></button></h3>
            <AnimatePresence initial={false}>{open === i && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden"><p className="t-body px-5 pb-6 text-steel sm:px-6">{a}</p></motion.div>}</AnimatePresence>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
