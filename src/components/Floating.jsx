"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronUp } from "lucide-react";
import WhatsAppIcon from "./WhatsAppIcon";
import { useSettings } from "./SettingsProvider";
import { waLink, extLink } from "@/lib/settings";
export default function Floating() {
  const { settings } = useSettings(), href = waLink(settings), [show, setShow] = useState(false);
  useEffect(() => { const f = () => setShow(window.scrollY > 600); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  return (
    <div className="fixed bottom-5 right-4 z-30 flex flex-col items-center gap-3">
      <AnimatePresence>{show && <motion.button initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.5 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white shadow-xl transition hover:bg-brand"><ChevronUp /></motion.button>}</AnimatePresence>
      <motion.a data-m href={href} {...extLink(href)} aria-label="Chat on WhatsApp" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: "spring", bounce: 0.5 }} whileHover={{ scale: 1.12 }} className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl"><span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40" /><WhatsAppIcon size={30} className="relative" /></motion.a>
    </div>
  );
}
