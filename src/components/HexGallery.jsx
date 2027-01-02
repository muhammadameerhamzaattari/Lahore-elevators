"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import Img from "./Img";
const hex = { clipPath: "polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)" };
const ease = [0.22, 1, 0.36, 1];
// Up to 6 photos in a honeycomb of 6-cornered (hexagon) frames. Click a photo to enlarge it.
export default function HexGallery({ items }) {
  const [open, setOpen] = useState(null);
  const cols = [items.slice(0, 2), items.slice(2, 4), items.slice(4, 6)];
  return (
    <>
      <motion.div className="flex justify-center py-6" style={{ "--w": "clamp(104px,27vw,250px)" }} initial="h" whileInView="s" viewport={{ once: false, amount: 0.2 }} variants={{ h: {}, s: { transition: { staggerChildren: 0.12 } } }}>
        {cols.map((c, ci) => (
          <div key={ci} className="flex flex-col" style={{ gap: 6, marginLeft: ci ? "calc(var(--w) * -0.25 + 6px)" : 0, marginTop: ci === 1 ? "calc(var(--w) * 0.433 + 3px)" : 0 }}>
            {c.map((it) => (
              <motion.button data-m key={it.src} onClick={() => setOpen(it)} aria-label={`Enlarge photo: ${it.alt}`} whileHover={{ scale: 1.07, zIndex: 10 }} variants={{ h: { opacity: 0, scale: 0.4, rotate: -25 }, s: { opacity: 1, scale: 1, rotate: 0 } }} transition={{ duration: 0.8, ease }} className="relative bg-brand" style={{ ...hex, width: "var(--w)", height: "calc(var(--w) * 0.866)" }}>
                <span className="absolute inset-[3px] bg-ink" style={hex}><Img src={it.src} alt={it.alt} sizes="250px" /></span>
              </motion.button>
            ))}
          </div>
        ))}
      </motion.div>
      {open && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[80] grid place-items-center bg-black/90 p-4" onClick={() => setOpen(null)}>
          <button className="absolute right-5 top-5 text-white" aria-label="Close photo"><X size={30} /></button>
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-4xl"><div className="relative aspect-[3/2] overflow-hidden rounded-3xl"><Img src={open.src} alt={open.alt} sizes="100vw" /></div><p className="mt-3 text-center text-sm text-white/80">{open.alt}</p></motion.div>
        </div>
      )}
    </>
  );
}
